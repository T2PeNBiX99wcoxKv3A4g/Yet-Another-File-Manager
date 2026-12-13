const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-NWNidrZJ.js","assets/panel-CBwC6A6q.js","assets/files-B7Tj-cMt.js","assets/scrollbars-BVA_lirt.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-BPDB-5Ar.js","assets/storage-rO_BvJNO.js","assets/share-S92u1CKq.js","assets/grouping-CRHHY_eX.js","assets/operations-Ck-4kSgj.js","assets/SettingsView-KKy2jlCb.js","assets/GalleryView-DYkQiwjo.js","assets/RecycleView-89CFHjdR.js","assets/HistoryView-CvipR2GH.js","assets/PickerWindow-BEjxgqCu.js","assets/dialog-CKLJFROV.js"])))=>i.map(i=>d[i]);
import{A as e,At as t,B as n,Bt as r,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,Ft as d,G as f,Gt as p,H as m,Ht as h,I as g,It as _,J as v,K as y,Kt as b,L as x,Lt as S,M as C,Mt as w,N as T,Nt as E,O as D,P as O,Pt as k,Q as ee,R as te,Rt as ne,S as re,St as A,T as ie,Tt as j,U as ae,Ut as M,V as oe,Vt as N,W as se,Wt as ce,X as le,Z as P,_ as ue,_t as de,at as fe,bt as pe,c as me,d as he,et as ge,f as _e,ft as F,g as ve,h as ye,ht as be,i as xe,it as Se,j as Ce,jt as we,k as Te,kt as Ee,l as De,lt as Oe,m as ke,mt as Ae,n as je,nt as Me,ot as Ne,p as Pe,q as Fe,qt as I,st as Ie,t as Le,tt as L,v as Re,vt as ze,w as Be,wt as Ve,x as He,y as Ue,yt as We,z as R,zt as Ge}from"./scrollbars-BVA_lirt.js";import{$ as Ke,$t as qe,A as z,At as Je,B as Ye,C as Xe,Ct as Ze,Dt as Qe,E as $e,Et as et,F as tt,Gt as nt,H as rt,J as B,Jt as it,M as at,Mt as ot,Ot as st,Q as ct,Qt as lt,R as ut,Rt as dt,S as ft,St as pt,T as mt,U as ht,V as gt,W as _t,Y as vt,Yt as yt,Z as bt,Zt as xt,_ as St,_n as Ct,_t as wt,a as Tt,an as V,at as Et,bt as Dt,c as Ot,ct as kt,d as At,dt as jt,en as Mt,f as Nt,fn as Pt,ft as Ft,g as It,gt as Lt,h as Rt,i as zt,j as Bt,ln as H,lt as Vt,m as Ht,mn as U,mt as Ut,o as Wt,on as Gt,ot as Kt,p as qt,pn as W,q as Jt,r as Yt,rt as Xt,s as Zt,t as Qt,tn as $t,tt as en,u as tn,un as nn,ut as rn,vt as an,w as on,wt as sn,xt as cn,zt as ln}from"./panel-CBwC6A6q.js";import{$ as un,A as dn,B as fn,E as pn,F as mn,K as hn,N as gn,P as _n,S as vn,U as yn,V as bn,W as xn,Y as Sn,Z as Cn,_ as wn,at as Tn,c as En,ct as Dn,d as On,dt as kn,f as An,h as jn,i as Mn,it as Nn,k as Pn,l as Fn,lt as In,m as Ln,nt as Rn,ot as zn,p as Bn,pt as Vn,q as Hn,rt as Un,s as Wn,st as Gn,tt as Kn,ut as qn,v as Jn,w as Yn,x as Xn,y as Zn,z as Qn}from"./files-B7Tj-cMt.js";import{A as $n,C as er,D as tr,E as nr,F as rr,I as ir,M as ar,N as or,O as sr,P as cr,S as G,T as lr,_ as ur,a as dr,b as fr,c as pr,d as mr,f as hr,g as gr,h as _r,i as vr,j as yr,k as br,l as xr,m as Sr,n as Cr,o as wr,p as K,r as Tr,s as Er,t as Dr,u as q,v as Or,w as kr,x as Ar,y as jr}from"./operations-Ck-4kSgj.js";import{B as Mr,C as Nr,D as Pr,F as Fr,G as Ir,H as Lr,I as Rr,K as zr,L as Br,N as Vr,P as Hr,R as Ur,T as Wr,U as Gr,V as Kr,Z as qr,_ as Jr,d as Yr,m as Xr,o as Zr,q as Qr,r as $r,s as ei,t as ti,u as ni,w as ri,y as ii,z as J}from"./share-S92u1CKq.js";import{a as ai,c as oi,i as si,l as ci,n as li,o as ui,r as di,s as fi,t as pi,u as mi}from"./storage-rO_BvJNO.js";import{c as hi,i as gi,l as _i,n as vi,r as yi,s as bi,t as xi}from"./grouping-CRHHY_eX.js";import{i as Si,n as Ci,r as wi,t as Ti}from"./dialog-CKLJFROV.js";var Y=Ct(U(),1),Ei=b();function Di(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function X(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Di(Ve(e.name),Ve(t.name)):Di(e.name,t.name);return i===0&&n!==`name`&&(i=Di(e.name,t.name)),r?-i:i}function Oi(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;X(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function ki(e,t){return[...e].sort((e,n)=>X(e,n,t.sort,t.sortDescending))}var Ai=new Map,ji=new Map,Mi=new Set,Z=new Set,Ni=new Map;async function Pi(e){if(H.available){if(Mi.has(e))Z.add(e);else{Mi.add(e);try{let t=ji.get(e)??0,n=await H.request(`app.ping.pending`,{type:e,since:t});ji.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Ai.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Mi.delete(e),Z.delete(e)&&Pi(e)}}}}function Fi(e,t){let n=Ai.get(e);n||(n=new Set,Ai.set(e,n));let r=e=>t(e);return n.add(r),!Ni.has(e)&&H.available&&Ni.set(e,H.on(t=>{t.type===e&&Pi(e)})),n.size===1&&Pi(e),()=>{n.delete(r),n.size>0||(Ai.delete(e),Ni.get(e)?.(),Ni.delete(e))}}var Ii={managed:0,private:0,workingSet:0,available:0};async function Li(){return H.available?await H.request(`app.memory`):Ii}async function Ri(){return H.available?await H.request(`app.memory.trim`):Ii}async function zi(){return H.available?(await H.request(`app.memory.webview`)).ok===!0:!1}async function Bi(){H.available&&await H.request(`app.openCrashDumps`)}async function Vi(){return H.available?(await H.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var Hi={registered:!1,pathMatches:!1,registeredPath:null};async function Q(){return H.available?await H.request(`app.scheme`):Hi}async function Ui(e){return H.available?await H.request(`app.scheme.set`,{enabled:e}):Hi}var Wi={supported:!1,mode:`none`,active:!1,error:null};async function Gi(){return H.available?await H.request(`app.startup`):Wi}async function Ki(e){return H.available?await H.request(`app.startup.set`,{mode:e}):Wi}async function qi(){return H.available?(await H.request(`app.tasks`)).tasks:[]}async function Ji(){H.available&&await H.request(`app.tasks.clear`)}async function Yi(e){return H.available?(await H.request(`app.tasks.cancel`,{id:e})).ok:!1}async function Xi(e,t){return H.available?(await H.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Zi(e,t=null){H.available&&e&&await H.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function Qi(){return H.available?$i((await H.request(`fs.busy`)).entries??[]):{}}function $i(e){let t={};for(let n of e)t[d(n.path)]=n.kind;return t}function ea(e,t){let n=d(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=_(n);if(r===null)return null;n=d(r)}return null}var ta=(0,Y.createContext)({places:{},useIcons:!1}),na=ta.Provider;function ra(){return(0,Y.useContext)(ta)}function ia(e,t){return e.places[d(t)]}function aa(e,t,n){return ia(e,t)?.name||n}var oa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function sa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=Ve(e),o=r(oa[Br(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var ca=Date.now(),la=new Set,ua=null,da=()=>{ca=Date.now();for(let e of la)e()};function fa(e){return la.add(e),ua===null&&(ua=window.setInterval(da,1e3)),()=>{la.delete(e),la.size===0&&ua!==null&&(window.clearInterval(ua),ua=null)}}function pa(){return ca}var $=Gt();function ma({value:e}){let t=(0,Y.useSyncExternalStore)(fa,pa);return(0,$.jsx)($.Fragment,{children:Ee(e,t)})}var ha=null,ga=null;function _a(e){ha=e}function va(e){return ha?ha(e):Promise.resolve()}function ya(e){ga=e}function ba(e,t=!1){return ga?ga(e,t):Promise.resolve(null)}async function xa(e,t){if(!H.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await H.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:a(e)}}}async function Sa(e,t=0,n=50){if(!H.available)throw Error(`Git is unavailable in the browser preview.`);return await H.request(`git.log`,{path:e,skip:t,limit:n})}async function Ca(e,t){if(!H.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await H.request(e,t)}catch(e){return{ok:!1,message:a(e)}}}async function wa(e){return await Ca(`git.fetch`,{path:e})}async function Ta(e){return await Ca(`git.pull`,{path:e})}async function Ea(e){return await Ca(`git.push`,{path:e})}async function Da(e,t,n){return await Ca(`git.commit`,{path:e,message:t,paths:n})}var Oa=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],ka=null,Aa=0,ja=new Set;function Ma(){Aa+=1;for(let e of ja)e()}function Na(e){return ja.add(e),()=>ja.delete(e)}function Pa(){return Aa}function Fa(e){ka=e,Ma()}function Ia(){return(0,Y.useSyncExternalStore)(Na,Pa,Pa),ka}function La({menu:e,directory:n,target:r,targets:i,shortcuts:a,canPaste:o=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:f,onRename:p,onDelete:m,onCopy:h,onPaste:g,onCreateFolder:_,onCreateFile:v,creationOnly:y=!1,onRefresh:b,onAddToTray:x,onAddFavorite:S,onRemoveFavorite:C,favoritePaths:w,onExtractArchive:T,onOpenAsArchive:E,onAddToStartMenu:D,allowCompression:O=!1,platform:k,onCompressTo:ee,onArchiveCreated:te,gitEntries:ne,gitRepository:re,onGitChanged:A,onGitCommit:ie}){let j=V(),ae=Ia(),M=t(n),oe=new Set((0,Y.useSyncExternalStore)(Hn,bn)?.contextMenuHidden??[]),N=k===`windows`,[se,ce]=(0,Y.useState)({verbs:[],safe:!0,loading:!1}),[le,P]=(0,Y.useState)({recommended:[],other:[],loading:!1}),[ue,de]=(0,Y.useState)(null),fe=(0,Y.useRef)(0),me=(0,Y.useRef)(0),he=e?.paths.length===1,ge=e?.background?n?[n]:[]:e?.paths??[],_e=e?.background?n||null:he&&r?.isDirectory?r.path:null;if((0,Y.useEffect)(()=>{if(!e){ce({verbs:[],safe:!0,loading:!1}),P({recommended:[],other:[],loading:!1});return}let t=++fe.current;ce({verbs:[],safe:!0,loading:N&&ge.length>0&&!M}),N&&ge.length>0&&!M&&K(ge).then(e=>{fe.current===t&&ce({...e,loading:!1})},()=>{fe.current===t&&ce({verbs:[],safe:!0,loading:!1})});let n=++me.current;!M&&he&&r&&N?(P({recommended:[],other:[],loading:!0}),hr(r.path).then(e=>{me.current===n&&P({...e,loading:!1})},()=>{me.current===n&&P({recommended:[],other:[],loading:!1})})):P({recommended:[],other:[],loading:!1})},[e,he,r?.path,r?.isDirectory,ge.length,M]),(0,Y.useEffect)(()=>{if(!e||M||!_e){de(null);return}let t=!0;return mr(_e).then(e=>{t&&de(e)},()=>{t&&de(null)}),()=>{t=!1}},[e,_e,M]),!e)return null;let F=[],ve=[],ye=()=>y||u?F:Vr(F,oe),be=new Set((w??[]).map(d)),xe=e.background?n?[n]:[]:e.paths,Se=xe.length>0&&xe.every(e=>be.has(d(e))),Ce=(e.background?[]:i??(r?[r]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&we(e.path)).map(e=>e.path),Te=()=>r?Ee(r.path,r.isDirectory):`Archive`,Ee=(e,t)=>{let n=pe(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},De=async(e,t=Te())=>{let r=await Cr(e,{directory:n,name:t,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?te?.(r.path,!0):va(r.error??j(`could_not_create_the_archive`)))},Oe=e=>hi(e.join(`
`)),ke=new Map(Object.entries(ne??{}).map(([e,t])=>[e.toLowerCase(),t])),Ae=e=>ke.get(pe(e).toLowerCase())??null,je=async(e,t)=>{let n=await xa(e,t);n.ok?A?.():va(n.error??j(`git_index_change_failed`))},Me=async e=>{let t=await e;t.ok?A?.():va(t.message??j(`git_operation_failed`))},Ne=e=>{let t=[],r=[];for(let n of e){let e=Ae(n);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(n),e!==`??`&&e[0]!==`.`&&t.push(n))}let i=[{label:j(`git_commit`),icon:(0,$.jsx)(B,{size:14}),onSelect:()=>ie?.(e)},{label:j(`git_fetch`),icon:(0,$.jsx)(B,{size:14}),separatorBefore:!0,onSelect:()=>void Me(wa(n))},{label:j(`git_pull`),icon:(0,$.jsx)(B,{size:14}),onSelect:()=>void Me(Ta(n))},{label:j(`git_push`),icon:(0,$.jsx)(B,{size:14}),onSelect:()=>void Me(Ea(n))}];return r.length>0&&i.push({label:j(`git_stage`),icon:(0,$.jsx)(B,{size:14}),separatorBefore:!0,onSelect:()=>void je(r,!1)}),t.length>0&&i.push({label:j(`git_unstage`),icon:(0,$.jsx)(B,{size:14}),separatorBefore:r.length===0,onSelect:()=>void je(t,!0)}),i},Pe=async()=>{if(!_e||ue===null)return;let e=await G(_e,!ue);e.ok?(de(e.enabled),b?.()):va(e.error??j(`could_not_change_the_case_sensitivity`))},Fe=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await vr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await vr(e,t,`${a}\\${za(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?b?.():va(o.error??j(`could_not_create_the_link`))},I=async e=>{if(!r)return;let t=await Fr(n);t&&await Fe(e,r.path,t,pe(r.path),e.endsWith(`-copy`))},Ie=async e=>{let t=ae?.paths??[];for(let r of t){let t=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(t===`hard`&&r.isDirectory)continue;let i=t===`smart-copy`||t===`smart-mirror`||t===`multi-version-smart-copy`||t===`hard-copy`||t===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=d(a)===d(n);await Fe(t,r.path,n,pe(r.path),i&&!o)}},Le=async e=>{let t=null;for(let n of e)t??=(await dr(n)).error;t?va(t):b?.()},L=async e=>{let t=e===`file`?await Hr():await Fr();if(!t)return;let r=await dr(t,n);r.ok?b?.():va(r.error??j(`could_not_create_the_shortcut`))},Re=async()=>{let t=(await xr(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Fa({paths:t})},ze=()=>{let e=ae?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:j(`cancel_selected_link`),icon:(0,$.jsx)(Bt,{size:14}),onSelect:()=>Fa(null)},...t?[{label:j(`hard_link`),icon:(0,$.jsx)(ht,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`hard`)}]:[],{label:j(`symbolic_link`),icon:(0,$.jsx)(ht,{size:14}),separatorBefore:!t,onSelect:()=>void Ie(`symbolic-file`)},...n?[...N?[{label:j(`directory_junction`),icon:(0,$.jsx)(_t,{size:14}),onSelect:()=>void Ie(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,$.jsx)(z,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>void Ie(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>void Ie(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,$.jsx)(z,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>void Ie(`symbolic-copy`)}]:[]]};if(e.background){if(_&&ve.push({label:j(`new_folder`),icon:(0,$.jsx)(an,{size:16}),shortcut:Ir(a.newFolder),onSelect:_}),v||_){let e=[];_&&(e.push({label:j(`folder`),icon:(0,$.jsx)(_t,{size:14}),onSelect:()=>_(!1)}),!M&&N&&e.push({label:j(`case_sensitive_folder`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>_(!0)})),v&&e.push(...Oa.map((e,t)=>({label:`${j(e.label)} (${e.extension})`,icon:(0,$.jsx)(ht,{size:14}),separatorBefore:t===0,onSelect:()=>v(e.extension)}))),!M&&N&&e.push({label:j(`shortcut_to_a_file`),icon:(0,$.jsx)(Ze,{size:14}),separatorBefore:!0,onSelect:()=>void L(`file`)},{label:j(`shortcut_to_a_folder`),icon:(0,$.jsx)(_t,{size:14}),onSelect:()=>void L(`folder`)}),F.push({id:`new`,label:j(`new`),icon:(0,$.jsx)(an,{size:14}),children:e,onSelect:()=>void 0})}if(M||F.push({id:`create_link`,label:j(`create_link`),icon:(0,$.jsx)(Ze,{size:14}),disabled:!ae,children:ze(),onSelect:()=>void 0}),y)return(0,$.jsx)(bi,{items:ye(),onClose:s,quick:ve,x:e.x,y:e.y});!M&&c&&F.push({id:`open_in_new_tab`,label:j(`open_in_new_tab`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>c(n,!0)}),F.push({id:`copy_as_path`,label:j(`copy_as_path`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>void Oe([n])}),x&&F.push({id:`add_to_file_tray`,label:j(`add_to_file_tray`),icon:(0,$.jsx)(Vt,{size:14}),onSelect:()=>x([n])}),!M&&(Se?C:S)&&F.push({id:`add_to_favorites`,label:j(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,$.jsx)(ct,{size:14}):(0,$.jsx)(bt,{size:14}),onSelect:()=>Se?C?.([n]):S?.([n])}),!M&&ue!==null&&F.push({id:`case_sensitive_names`,label:j(`case_sensitive_names`),icon:(0,$.jsx)(ft,{size:14}),checked:ue,onSelect:()=>void Pe()}),!M&&A&&re&&F.push({id:`git`,label:j(`git`),icon:(0,$.jsx)(B,{size:14}),separatorBefore:!0,children:Ne([]),onSelect:()=>void 0}),!M&&O&&(F.push({id:`open_in_terminal`,label:j(`open_in_terminal`),icon:(0,$.jsx)(Je,{size:14}),onSelect:()=>void gr(n)}),F.push({id:`show_in_explorer`,label:j(N?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(_t,{size:14}),separatorBefore:!0,onSelect:()=>void kr(n)})),g&&ve.push({label:j(`paste`),icon:(0,$.jsx)(Ft,{size:16}),disabled:!o,shortcut:Ir(a.paste),onSelect:()=>g(n)}),M||ve.push({label:j(`properties`),icon:(0,$.jsx)(Jt,{size:16}),shortcut:Ir(a.properties),onSelect:()=>void lr([n])})}else{if(u&&F.push({label:j(`choose`),icon:(0,$.jsx)(Xe,{size:14}),onSelect:()=>{u(r?e.paths.length>1?[...e.paths]:[r.path]:[...e.paths])}}),c&&F.push({id:`open`,label:j(`open`),icon:(0,$.jsx)(It,{size:14}),onSelect:()=>{r?.isDirectory?c(r.path):r&&(f??l)?.(r.path)}}),r?.isDirectory&&(c&&F.push({id:`open_in_new_tab`,label:j(`open_in_new_tab`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>c(r.path,!0)}),g&&F.push({id:`paste_into_folder`,label:j(`paste_into_folder`),icon:(0,$.jsx)(Ft,{size:14}),disabled:!o,onSelect:()=>g(r.path)}),M||F.push({id:`open_in_terminal`,label:j(`open_in_terminal`),icon:(0,$.jsx)(Je,{size:14}),onSelect:()=>void gr(r.path)})),!M&&he&&r&&!r.isDirectory&&E&&F.push({id:`open_as_archive`,label:j(`open_as_archive`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>E(r.path)}),!M&&A&&re&&F.push({id:`git`,label:j(`git`),icon:(0,$.jsx)(B,{size:14}),separatorBefore:!0,children:Ne(e.paths),onSelect:()=>void 0}),!M&&Ce.length>0&&T&&F.push({id:`extract_archive`,label:j(`extract_archive`),icon:(0,$.jsx)(Ht,{size:14}),separatorBefore:!0,children:[{label:j(`extract_here`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>T(Ce,`here`)},{label:j(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>T(Ce,`named`)},{label:j(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>T(Ce,`auto`)},{label:j(`extract_here_and_delete`),icon:(0,$.jsx)(Ht,{size:14}),separatorBefore:!0,onSelect:()=>T(Ce,`here-delete`)},{label:j(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>T(Ce,`named-delete`)},{label:j(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>T(Ce,`auto-delete`)},{label:j(`extract_to`),icon:(0,$.jsx)(_t,{size:14}),separatorBefore:!0,onSelect:()=>T(Ce,`choose`)}],onSelect:()=>void 0}),k===`windows`&&!M&&he&&r&&D&&F.push({id:`add_to_start_menu`,label:j(`add_to_start_menu`),icon:(0,$.jsx)(et,{size:14}),separatorBefore:!0,children:[{label:j(`add_to_user_start_menu`),icon:(0,$.jsx)(et,{size:14}),onSelect:()=>D(r.path,`user`,!1)},{label:j(`pin_to_user_start_menu`),icon:(0,$.jsx)(Lt,{size:14}),onSelect:()=>D(r.path,`user`,!0)},{label:j(`add_to_global_start_menu`),icon:(0,$.jsx)(vt,{size:14}),separatorBefore:!0,onSelect:()=>D(r.path,`machine`,!1)},{label:j(`pin_to_global_start_menu`),icon:(0,$.jsx)(Lt,{size:14}),onSelect:()=>D(r.path,`machine`,!0)}],onSelect:()=>void 0}),!M&&N&&he&&r){let e=[];if(le.loading)e.push({label:j(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of le.recommended)e.push({label:t.name,group:j(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(Ye,{size:14}),onSelect:()=>void Or(r.path,t.path).then(e=>{e||ur(r.path)})});for(let t of le.other)e.push({label:t.name,group:j(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(Ye,{size:14}),onSelect:()=>void Or(r.path,t.path).then(e=>{e||ur(r.path)})})}e.push({label:j(`choose_another_app`),icon:(0,$.jsx)(Ye,{size:14}),separatorBefore:!0,onSelect:()=>void ur(r.path)}),F.push({id:`open_with_2`,label:j(`open_with_2`),icon:(0,$.jsx)(Ye,{size:14}),children:e,onSelect:()=>void ur(r.path)})}if(!M&&k===`windows`&&e.paths.length>0&&F.push({id:`share`,label:j(`share`),icon:(0,$.jsx)(Ze,{size:14}),separatorBefore:!0,onSelect:()=>void er(e.paths).then(e=>{e.ok||va(e.error??j(`could_not_open_the_share_sheet`))})}),M||F.push({id:`compress`,label:j(`compress`),icon:(0,$.jsx)(Ht,{size:14}),separatorBefore:!0,children:[{label:j(`compress_to_zip`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>void De(e.paths)},{label:j(`compress_to`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>ee?.(e.paths,Te())}],onSelect:()=>void 0}),!M&&(e?.paths.length??0)>0){let e=[{label:j(`select_link_source`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>void Re()},...ae?[{label:j(`cancel_selected_link`),icon:(0,$.jsx)(Bt,{size:14}),onSelect:()=>Fa(null)}]:[],...he&&r?r.isDirectory?[{label:j(`symbolic_link`),icon:(0,$.jsx)(_t,{size:14}),separatorBefore:!0,onSelect:()=>void I(`symbolic-folder`)},...N?[{label:j(`directory_junction`),icon:(0,$.jsx)(_t,{size:14}),onSelect:()=>void I(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,$.jsx)(z,{size:14}),separatorBefore:!0,onSelect:()=>void I(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>void I(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>void I(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,$.jsx)(z,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>void I(`symbolic-copy`)}]:[{label:j(`symbolic_link`),icon:(0,$.jsx)(ht,{size:14}),separatorBefore:!0,onSelect:()=>void I(`symbolic-file`)},{label:j(`hard_link`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>void I(`hard`)}]:[]];F.push({id:`create_link`,label:j(`create_link`),icon:(0,$.jsx)(Ze,{size:14}),children:e,onSelect:()=>void 0})}!M&&N&&e.paths.length>0&&F.push({id:`create_shortcut`,label:j(`create_shortcut`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>void Le(e.paths)}),!M&&r?.isDirectory&&ue!==null&&F.push({id:`case_sensitive_names`,label:j(`case_sensitive_names`),icon:(0,$.jsx)(ft,{size:14}),checked:ue,onSelect:()=>void Pe()}),F.push({id:`copy_as_path`,label:j(`copy_as_path`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>void Oe(e.paths)}),x&&F.push({id:`add_to_file_tray`,label:j(`add_to_file_tray`),icon:(0,$.jsx)(Vt,{size:14}),onSelect:()=>x(e.paths)}),!M&&(Se?C:S)&&F.push({id:`add_to_favorites`,label:j(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,$.jsx)(ct,{size:14}):(0,$.jsx)(bt,{size:14}),onSelect:()=>Se?C?.(xe):S?.(xe)}),M||F.push({id:`show_in_explorer`,label:j(N?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(_t,{size:14}),separatorBefore:!0,onSelect:()=>void kr(xe[0])}),h&&ve.push({label:j(`cut`),icon:(0,$.jsx)(at,{size:16}),shortcut:Ir(a.cut),onSelect:()=>h(e.paths,!0)},{label:j(`copy`),icon:(0,$.jsx)(z,{size:16}),shortcut:Ir(a.copy),onSelect:()=>h(e.paths,!1)}),he&&r&&p&&ve.push({label:j(`rename`),icon:(0,$.jsx)(Ut,{size:16}),shortcut:Ir(a.rename),onSelect:()=>p(r.path)}),m&&ve.push({label:j(`delete`),icon:(0,$.jsx)(ot,{size:16}),danger:!0,shortcut:Ir(a.delete),onSelect:()=>m(e.paths)}),M||ve.push({label:j(`properties`),icon:(0,$.jsx)(Jt,{size:16}),shortcut:Ir(a.properties),onSelect:()=>void lr(e.paths)})}if(se.loading)F.push({id:`more_actions`,label:j(`more_actions`),icon:(0,$.jsx)(Ye,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(se.verbs.length>0){let e={items:[],children:new Map};for(let t of se.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(Ra,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void q(ge,se.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(Ra,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];F.push({id:`more_actions`,label:j(se.safe?`more_actions`:`more_actions_extensions`),icon:(0,$.jsx)(Ye,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(bi,{items:ye(),onClose:s,quick:ve,x:e.x,y:e.y})}function Ra({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(It,{size:14});case`document`:return(0,$.jsx)(tt,{size:14});case`cut`:return(0,$.jsx)(at,{size:14});case`copy`:return(0,$.jsx)(z,{size:14});case`paste`:return(0,$.jsx)(Ft,{size:14});case`trash`:return(0,$.jsx)(ot,{size:14});case`pencil`:return(0,$.jsx)(Ut,{size:14});case`gear`:return(0,$.jsx)(Jt,{size:14});case`star`:return(0,$.jsx)(et,{size:14});case`pin`:return(0,$.jsx)(Lt,{size:14});case`executable`:return(0,$.jsx)(Ye,{size:14});case`share`:return(0,$.jsx)(Ze,{size:14});case`arrow`:return(0,$.jsx)(It,{size:14});default:return(0,$.jsx)(qt,{size:14})}}function za(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var Ba=I();function Va({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,Y.useRef)(e);a.current=e;let o=(0,Y.useRef)(t);o.current=t;let s=t!==void 0;(0,Y.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var Ha=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Ua=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Wa=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Ga=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Ka=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function qa({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=V(),a=(0,Y.useRef)(null),[o,s]=(0,Y.useState)(e),[c,l]=(0,Y.useState)(t),[u,d]=(0,Y.useState)(`zip`),[f,p]=(0,Y.useState)(`5`),[h,g]=(0,Y.useState)(`default`),[_,v]=(0,Y.useState)(`none`),[y,b]=(0,Y.useState)(``),[x,S]=(0,Y.useState)(`0`),[C,w]=(0,Y.useState)(!1);Va({onCancel:n,initialFocus:a}),(0,Y.useEffect)(()=>{a.current?.select()},[]);let T=Ha.find(e=>e.value===u)??Ha[0],E=u===`zip`||u===`zipx`,D=_!==`none`,O=E||u===`7z`,k=u===`zip`||u===`7z`,ee=async()=>{if(C||!c.trim()||!o||D&&y.length===0)return;w(!0);let e=r({directory:o,name:c.trim(),format:u,level:T.level?Number(f):0,method:E?h:null,encryption:O?_:`none`,password:D?y:void 0,splitSize:k?Number(x):0});n(),await e};return(0,Ba.createPortal)((0,$.jsx)(wi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,$.jsxs)(Ja,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(Ya,{children:i(`compress_to`)}),(0,$.jsxs)(Xa,{children:[(0,$.jsx)(Za,{children:i(`archive_name`)}),(0,$.jsx)(Qa,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,$.jsx)($a,{children:T.extension})]}),(0,$.jsxs)(Xa,{children:[(0,$.jsx)(Za,{children:i(`format`)}),(0,$.jsx)(m,{onChange:e=>d(e),options:Ha.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,$.jsxs)(Xa,{children:[(0,$.jsx)(Za,{children:i(`method`)}),(0,$.jsx)(m,{disabled:!E,onChange:g,options:Ua.map(e=>({...e,label:i(e.label)})),value:E?h:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(Xa,{children:[(0,$.jsx)(Za,{children:i(`encryption`)}),(0,$.jsx)(m,{disabled:!O,onChange:e=>{v(e),e===`none`&&b(``)},options:Wa.map(e=>({...e,label:i(e.label)})),value:O?_:`none`,width:236,zIndex:3700})]}),D&&(0,$.jsxs)(Xa,{children:[(0,$.jsx)(Za,{children:i(`password`)}),(0,$.jsx)(Qa,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,$.jsxs)(Xa,{children:[(0,$.jsx)(Za,{children:i(`split_volumes`)}),(0,$.jsx)(m,{disabled:!k,onChange:S,options:Ga.map(e=>({...e,label:i(e.label)})),value:k?x:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(Xa,{children:[(0,$.jsx)(Za,{children:i(`compression_level`)}),(0,$.jsx)(m,{disabled:!T.level,onChange:p,options:Ka.map(e=>({...e,label:i(e.label)})),value:T.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(Xa,{$stack:!0,children:[(0,$.jsx)(Za,{children:i(`destination`)}),(0,$.jsxs)(eo,{children:[(0,$.jsx)(to,{title:o,children:o}),(0,$.jsx)(ro,{disabled:C,onClick:()=>void Fr(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(io,{disabled:C||!c.trim()||D&&y.length===0,onClick:()=>void ee(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var Ja=W(Ci)`
    width: min(490px, 100%);
    padding: 18px;
`,Ya=W(Si)`
    margin: 0 0 18px;
`,Xa=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Za=W.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Qa=W(y)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,$a=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,eo=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,to=W.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,no=W(Ti)`
    margin-top: 20px;
`,ro=W(L)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,io=W(ee)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function ao({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=V(),c=(0,Y.useRef)(null);if(Va({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?le:L;return(0,Ba.createPortal)((0,$.jsx)(wi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,$.jsxs)(oo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Si,{children:t}),(0,$.jsx)(so,{children:n}),(0,$.jsxs)(Ti,{children:[(0,$.jsx)(L,{onClick:o,type:`button`,children:s(`cancel`)}),(0,$.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var oo=W(Ci)`
    width: min(420px, 100%);
`,so=W.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function co({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=V(),[c,l]=(0,Y.useState)(t),[u,d]=(0,Y.useState)(i??r?.[0]?.value),f=(0,Y.useRef)(null);Va({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,Y.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,Ba.createPortal)((0,$.jsx)(wi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(lo,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(uo,{as:`h3`,children:e}),(0,$.jsx)(fo,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,$.jsx)(po,{children:r.map(e=>(0,$.jsx)(mo,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,$.jsxs)(ho,{children:[(0,$.jsx)(P,{onClick:a,type:`button`,children:s(`cancel`)}),(0,$.jsx)(go,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var lo=W(Ci)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,uo=W(Si)`
    margin-bottom: 14px;
    font-size: 13px;
`,fo=W(se)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,po=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,mo=W.button`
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
`,ho=W(Ti)`
    margin-top: 18px;
`,go=W(ee)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function _o({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=V(),o=(0,Y.useRef)(null);return Va({onCancel:r,initialFocus:o}),(0,Ba.createPortal)((0,$.jsx)(wi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,$.jsxs)(yo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Si,{children:a(`the_program_is_running`)}),(0,$.jsx)(bo,{children:t}),(0,$.jsx)(xo,{children:e.map(e=>(0,$.jsx)(vo,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(Ti,{children:[(0,$.jsx)(L,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,$.jsx)(le,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function vo({program:e,title:t}){let n=Un(e.path,!1,!0);return(0,$.jsxs)(So,{title:e.path,children:[(0,$.jsx)(Co,{children:n?(0,$.jsx)(wo,{alt:``,src:n}):(0,$.jsx)(To,{})}),(0,$.jsxs)(Eo,{children:[(0,$.jsx)(Do,{children:e.name}),(0,$.jsx)(Oo,{children:t})]})]})}var yo=W(Ci)`
    width: min(520px, 100%);
`,bo=W.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,xo=W.div`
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
`,So=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Co=W.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,wo=W.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,To=W.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Eo=W.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Do=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Oo=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,ko=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Ao=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),jo=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Mo=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),No=new Set([...jo,...Mo]),Po=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Fo({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=V(),[l,u]=(0,Y.useState)(!1),[d,f]=(0,Y.useState)(!1),[p,m]=(0,Y.useState)(!1),[h,g]=(0,Y.useState)(0),[_,y]=(0,Y.useState)(0),[b,x]=(0,Y.useState)(null),[S,C]=(0,Y.useState)(!1),[w,T]=(0,Y.useState)(!1),E=(0,Y.useRef)(null),D=(0,Y.useRef)(null),O=(0,Y.useRef)(null),k=(0,Y.useRef)(null),[ee,te]=(0,Y.useState)(()=>{let e=si(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),ne=r?e?.path??null:null,re=Rn(ne),A=e?Io(e.name):``,ie=!!e&&!e.isDirectory&&ko.has(A),j=!!e&&!e.isDirectory&&Ao.has(A),ae=!!e&&!e.isDirectory&&No.has(A),M=!!e&&!e.isDirectory&&Po.has(A),oe=!!e&&!e.isDirectory&&A===`pdf`,N=Gn(ie?re:null,512,e?.modified??0),se=ae&&jo.has(A),ce=Gn(ae&&!se?re:null,1024,e?.modified??0),le=Tn(se?re:null,e?.modified??0,A),P=Tn(ie||j?re:null,e?.modified??0,A),ue=zn(oe?re:null,e?.modified??0),de=Un(!ie&&!j&&!ae&&!M&&!oe?re:null,e?.isDirectory??!1);if((0,Y.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),y(0),T(!1)},[ne]),(0,Y.useEffect)(()=>{if(!re||!M){x(null),C(!1);return}let e=!0;return C(!0),x(null),vn(re).then(t=>{e&&(x(t),C(!1))},()=>{e&&(x({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),C(!1))}),()=>{e=!1}},[re,M]),!e&&!s)return null;let fe=e=>{O.current={x:e.clientX,width:D.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},pe=e=>{let t=O.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},me=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},he=e=>{k.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},ge=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);te(n),ui(`yafm.preview.media.height`,n)},_e=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(Ro,{$open:r,children:[r&&(0,$.jsx)(zo,{onPointerDown:fe,onPointerMove:pe,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(Bo,{$open:r,ref:D,style:{width:r?t:0},children:(0,$.jsxs)(Vo,{children:[(0,$.jsx)(_t,{size:56}),(0,$.jsx)(`span`,{children:s})]})})]});let F=()=>{let e=E.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,$.jsxs)(Ro,{$open:r,children:[r&&(0,$.jsx)(zo,{onPointerDown:fe,onPointerMove:pe,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Bo,{$open:r,ref:D,style:{width:r?t:0},children:[(0,$.jsx)(Ho,{style:{height:ee},children:ie&&P&&!l?(0,$.jsxs)(Go,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,$.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:F,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),y(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>y(e.currentTarget.currentTime),playsInline:!0,poster:N??void 0,preload:`metadata`,ref:E,src:P}),(0,$.jsx)(Ko,{$visible:!d,onClick:F,title:c(`play`),type:`button`,children:(0,$.jsx)(wt,{size:28})}),(0,$.jsxs)(qo,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(Jo,{children:[(0,$.jsx)(`span`,{children:Lo(_)}),(0,$.jsx)(`span`,{children:Lo(h)})]}),(0,$.jsx)(Fe,{$fill:v(_,0,h||0),"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=E.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,y(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):j&&P?(0,$.jsx)(`audio`,{controls:!0,src:P}):ae&&(le??ce)?(0,$.jsx)(Uo,{children:(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:le??ce})}):oe&&ue&&!w?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>T(!0),src:ue}):oe?(0,$.jsx)(ht,{size:64}):M?(0,$.jsx)(Yo,{children:S||!b?(0,$.jsx)(Zo,{children:c(`loading`)}):b.error?(0,$.jsx)(Zo,{children:b.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Xo,{children:b.text}),b.truncated&&(0,$.jsx)(Zo,{children:c(`showing_the_first_256_kb`)})]})}):ie&&N?(0,$.jsx)(`img`,{alt:``,src:N}):de?(0,$.jsx)(`img`,{alt:``,src:de}):e.isDirectory?(0,$.jsx)(_t,{size:64}):(0,$.jsx)(ht,{size:64})}),(0,$.jsx)(Wo,{onDoubleClick:()=>{te(210),ui(`yafm.preview.media.height`,210)},onPointerDown:he,onPointerMove:ge,onPointerUp:_e,title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Qo,{children:[(0,$.jsx)($o,{title:e.path,children:e.name}),o&&(0,$.jsx)(es,{children:o}),(0,$.jsx)(ts,{children:e.fields.map(e=>(0,$.jsxs)(ns,{children:[(0,$.jsx)(rs,{children:e.label}),(0,$.jsx)(is,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(ma,{value:e.time})})]},e.label))})]})]})]})}function Io(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Lo(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Ro=W.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,zo=W.div`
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
`,Bo=W.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${zt}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Vo=W.div`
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
`,Ho=W.div`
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
`,Uo=W.div`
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
`,Wo=W.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Go=W.div`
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
        margin-left: 3px;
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
`,Xo=W.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Zo=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Qo=W.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,$o=W.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,es=W.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,ts=W.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,ns=W.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,rs=W.span`
    color: var(--text-muted);
`,is=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function as({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Nn(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&ri[e.icon]?(0,$.jsx)($.Fragment,{children:ri[e.icon](t)}):(0,$.jsx)(_t,{size:t})}var os=`yafm.colors.saved`,ss=`yafm.colors.history`,cs=24,ls=16,us=0,ds=new Set;function fs(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function ps(e,t){let n=di(e),r=new Set,i=[];for(let e of n??[]){let n=fs(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function ms(){return ps(os,cs)}function hs(){return ps(ss,ls)}function gs(){us+=1;for(let e of ds)e()}function _s(e){let t=fs(e);if(!t)return;let n=[t,...hs().filter(e=>e!==t)].slice(0,ls);ai(ss,n),gs()}function vs(e){let t=fs(e);if(!t)return;let n=[t,...ms().filter(e=>e!==t)].slice(0,cs);ai(os,n),gs()}function ys(e){let t=fs(e);t&&(ai(os,ms().filter(e=>e!==t)),gs())}function bs(e){return ds.add(e),()=>{ds.delete(e)}}function xs(){let e=(0,Y.useSyncExternalStore)(bs,()=>us);return(0,Y.useMemo)(()=>({saved:ms(),history:hs()}),[e])}function Ss(e){let t=fs(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Cs({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function ws({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function Ts({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Es({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=V(),s=(0,Y.useRef)(null),c=(0,Y.useRef)(null),l=(0,Y.useRef)(null),u=(0,Y.useRef)(!1),d=(0,Y.useRef)(!1),[f,p]=(0,Y.useState)(!1),[m,h]=(0,Y.useState)(null),g=Ss(e)??{r:0,g:0,b:0},[_,y]=(0,Y.useState)(()=>ws(g)),[b,x]=(0,Y.useState)(e),{saved:S,history:C}=xs(),w=Cs(Ts(_)),T=Ts(_),[E,D]=(0,Y.useState)(()=>({r:String(Math.round(T.r)),g:String(Math.round(T.g)),b:String(Math.round(T.b))})),O=(0,Y.useRef)(w);O.current=w;let k=(0,Y.useCallback)(()=>{p(!1),d.current&&=(_s(O.current),!1)},[]),ee=e=>{y(e);let n=Cs(Ts(e));x(n),d.current=!0,t(n)},te=(e,t)=>{D(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(ws({...T,[e]:n}))},ne=e=>D(t=>({...t,[e]:String(Math.round(T[e]))}));(0,Y.useEffect)(()=>{if(f)return;let t=Ss(e);t&&(y(ws(t)),x(e))},[e,f]),(0,Y.useEffect)(()=>{D({r:String(Math.round(T.r)),g:String(Math.round(T.g)),b:String(Math.round(T.b))})},[w]),(0,Y.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,Y.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let re=()=>{if(n)return;if(f){k();return}let t=Ss(e);t&&(y(ws(t)),x(e)),p(!0)},A=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},ie=e=>{let n=Ss(e);n&&(y(ws(n)),x(e),O.current=e,d.current=!1,t(e),_s(e),p(!1))},j=fs(e)??w;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ds,{$variant:a,"aria-label":i??r,disabled:n,onClick:re,ref:s,title:r,type:`button`,children:(0,$.jsx)(Os,{$color:j})}),f&&m&&(0,Ba.createPortal)((0,$.jsxs)(ks,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(As,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,A(e)},onPointerMove:e=>{u.current&&A(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)(js,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:j}})}),(0,$.jsx)(Ms,{$fill:v(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(Ns,{children:[(0,$.jsx)(Ps,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>x(w),onChange:e=>{let n=e.target.value;x(n);let r=fs(n),i=r?Ss(r):null;i&&(y(ws(i)),d.current=!0,t(r))},spellCheck:!1,value:b}),(0,$.jsx)(zs,{onClick:()=>vs(w),title:o(`save_color`),type:`button`,children:(0,$.jsx)(an,{size:11})})]}),(0,$.jsx)(Fs,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(Is,{children:[(0,$.jsx)(Ls,{children:e.toUpperCase()}),(0,$.jsx)(Rs,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ne(e),onChange:t=>te(e,t.target.value),value:E[e]})]},e))}),S.length>0&&(0,$.jsxs)(Bs,{children:[(0,$.jsx)(Vs,{children:o(`saved_colors`)}),(0,$.jsx)(Hs,{children:S.map(e=>(0,$.jsxs)(Us,{children:[(0,$.jsx)(Ws,{$color:e,onClick:()=>ie(e),title:e,type:`button`}),(0,$.jsx)(Gs,{onClick:t=>{t.stopPropagation(),ys(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(Bt,{size:8})})]},e))})]}),C.length>0&&(0,$.jsxs)(Bs,{children:[(0,$.jsx)(Vs,{children:o(`color_history`)}),(0,$.jsx)(Hs,{children:C.map(e=>(0,$.jsx)(Ws,{$color:e,onClick:()=>ie(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Ds=W.button`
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
`,Os=W.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,ks=W.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Yt}
    ${tn}
`,As=W.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,js=W.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Ms=W(Fe)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,Ns=W.div`
    display: flex;
    gap: 5px;
`,Ps=W(y)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Fs=W.div`
    display: flex;
    gap: 5px;
`,Is=W.label`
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
`,Ls=W.span`
    color: var(--text-muted);
    font-size: 9px;
`,Rs=W.input`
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
`,zs=W.button`    display: grid;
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
`,Bs=W.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Vs=W.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Hs=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Us=W.div`
    position: relative;
`,Ws=W.button`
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
`,Gs=W.button`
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

    ${Us}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Ks=`#64748b`;function qs(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Js({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=V(),[c,l]=(0,Y.useState)(``),[u,d]=(0,Y.useState)(`#2dd4bf`),f=(0,Y.useRef)(null);Oe(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,Ba.createPortal)((0,$.jsxs)(Ys,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(Xs,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(Zs,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(Bt,{size:11})})]}),(0,$.jsxs)(Qs,{children:[p.length===0&&(0,$.jsx)(tc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)($s,{children:[(0,$.jsx)(Es,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)(ec,{$color:t,$ink:qs(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)(Xe,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(nc,{children:[(0,$.jsx)(Es,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)(rc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(ic,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Ys=W.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${tn}
`,Xs=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Zs=W.button`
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
`,Qs=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,$s=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,ec=W.button`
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
`,tc=W.span`
    font-size: 11px;
    color: var(--text-muted);
`,nc=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,rc=W(y)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,ic=W.button`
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
`;function ac({path:e,name:t,isDirectory:n,size:r=18}){let i=Un(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(_t,{size:r}):(0,$.jsx)(Rr,{name:Br(t),size:r})}var oc=`application/x-yafm-paths`,sc=[oc,`text/uri-list`];function cc(e){return e?.types.some(e=>sc.includes(e.toLowerCase()))??!1}function lc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(oc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(dc).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var uc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function dc(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return uc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function fc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function pc(e,t,n=!0){e.dataTransfer.setData(oc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(fc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function mc({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:i,currentDirectory:a,onPosition:o,onAdd:s,onRemove:c,onClear:l,onClose:u,onCopyToClipboard:d,onTransfer:f}){let p=V(),[m,h]=(0,Y.useState)(()=>new Set),[g,_]=(0,Y.useState)(!1),v=(0,Y.useRef)(null),y=(0,Y.useMemo)(()=>e.filter(e=>m.has(e.path)),[e,m]),b=(0,Y.useMemo)(()=>t.filter(e=>m.has(e.path)),[t,m]),x=(0,Y.useRef)(null);if((0,Y.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=x.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&cc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=lc(t);n.length!==0&&(t.preventDefault(),s(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,s]),!r)return null;let C=new Set([...e,...t].map(e=>e.path)),w=C.size>0&&[...C].every(e=>m.has(e)),T=C.size,E=e=>{h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{h(w?new Set:C)},O=e=>{v.current={x:e.clientX,y:e.clientY,left:i.x,top:i.y},e.currentTarget.setPointerCapture(e.pointerId),_(!0)},k=e=>{let t=v.current;t&&o({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},ee=e=>{v.current&&(v.current=null,_(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=y.map(e=>e.path);e.length!==0&&(c(e),h(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=y.map(e=>e.path);e.length!==0&&d(e)},re=()=>{let e=new Map;for(let t of y)e.set(t.path,!0);for(let t of b)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&f(t,a,!0),r.length>0&&f(r,a,!1),h(new Set)},A=(e,t)=>{let n=m.has(e.path);return(0,$.jsxs)(Tc,{$checked:n,draggable:!0,onClick:()=>E(e.path),onDragStart:r=>{pc(r,n&&m.size>0?[...new Set([...y,...b].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,$.jsx)(Ec,{$checked:n,onClick:t=>{t.stopPropagation(),E(e.path)},type:`button`,children:n&&(0,$.jsx)(Xe,{size:8})}),(0,$.jsx)(ac,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,$.jsxs)(Dc,{children:[(0,$.jsx)(Oc,{children:e.name}),(0,$.jsx)(kc,{children:S(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},ie=e=>{cc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(hc,{$dragging:g,"data-tray":`true`,ref:x,style:{left:i.x,top:i.y},onDragEnter:ie,onDragOver:ie,onDrop:e=>{let{paths:t}=lc(e);t.length>0&&(e.preventDefault(),s(t))},children:[(0,$.jsxs)(gc,{onPointerDown:O,onPointerMove:k,onPointerUp:ee,children:[(0,$.jsxs)(_c,{children:[(0,$.jsx)(Vt,{size:12}),p(`tray`),(0,$.jsx)(Me,{filled:!0,padding:`0 5px`,tone:`count`,children:T})]}),(0,$.jsxs)(vc,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(yc,{onClick:D,title:p(w?`select_none`:`select_all`),type:`button`,children:p(w?`none`:`all`)}),(0,$.jsx)(yc,{onClick:l,title:p(`remove_everything_from_the_tray`),type:`button`,children:p(`clear`)}),(0,$.jsx)(bc,{onClick:u,title:p(`hide_the_tray`),type:`button`,children:(0,$.jsx)(Bt,{size:10})})]})]}),(0,$.jsxs)(xc,{children:[(0,$.jsxs)(Cc,{children:[p(`in_this_app`),(0,$.jsx)(Me,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,$.jsx)(Sc,{children:p(`drag_files_or_folders_here`)}),e.map(e=>A(e,!0)),t.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Cc,{$clipboard:!0,children:[p(`clipboard`),(0,$.jsx)(Me,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,$.jsx)(wc,{children:p(`cut`)})]}),t.map(e=>A(e,n))]})]}),(0,$.jsxs)(Ac,{children:[(0,$.jsx)(jc,{$plain:!0,disabled:y.length===0,onClick:ne,title:p(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:p(`to_clipboard`)}),(0,$.jsx)(jc,{disabled:m.size===0||!a,onClick:re,type:`button`,children:p(`move_here`)}),(0,$.jsx)(jc,{$danger:!0,disabled:y.length===0,onClick:te,type:`button`,children:p(`remove`)})]})]})}var hc=W.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Yt}
    ${tn}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,gc=W.div`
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
`,_c=W.span`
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
`,vc=W.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,yc=W.button`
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
`,bc=W.button`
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
`,xc=W.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Sc=W.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Cc=W.div`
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
`,wc=W.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Tc=W.div`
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
`,Ec=W.button`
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
`,Dc=W.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Oc=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kc=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ac=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,jc=W.button`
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
`,Mc=200,Nc=3e3,Pc=new Set,Fc={},Ic=`yafm.columnWidths`,Lc=64,Rc=720,zc=160;function Bc({listing:t,loading:i,error:a,find:c=oi,view:l,showImages:u,imageStripHeight:d=190,onImageStripHeight:f,onSort:p,onSetTags:m,onOpen:g,onOpenFile:_,onSelectEntry:v,onOpenExternally:y,showCheckboxes:b=!0,openOnSingleClick:x=!1,shortcuts:S=Kr(),enableShortcuts:w=!0,refreshToken:E=0,onRefresh:O,onRename:k,onClipboardChanged:ee,cutPaths:te=Pc,onTransfer:A,onAddToTray:ie,platform:ae,onAddFavorite:M,onRemoveFavorite:oe,favoritePaths:N,onExtractArchive:se,onOpenAsArchive:ce,onAddToStartMenu:le,onPaste:P,confirmDelete:de=!1,previewVideoAudio:fe=!1,previewVideoAutoplay:me=!1,showDetails:he=!0,onPreviewInfo:ge,onActivate:_e,groupOf:F,onGridScroll:ve,gridFooter:ye,allowBackgroundMenu:be=!0,readOnly:xe=!1,onSelectionChange:Se,onSelectionCountChange:we,selectionMenuRequest:Te,selectionMenuId:Ee,singleSelect:De=!1,pendingRename:Oe=null,pendingRenameToken:ke=0,selectMatchesToken:Ae=0,selectRequest:je=null,onLoadMore:Me,onLoadRest:Ne,onEnsureComplete:Pe,busyPaths:Fe=Fc}){let I=V(),Ie=ra(),Le=(0,Y.useRef)(null),L=(0,Y.useRef)(null),ze=(0,Y.useRef)(null),Be=(0,Y.useRef)(0),Ve=(0,Y.useRef)(null),We=(0,Y.useRef)(null),R=(0,Y.useRef)(0),Ge=(0,Y.useRef)(null),[Ke,qe]=(0,Y.useState)({top:0,height:640}),z=(0,Y.useRef)(null),Je=(0,Y.useRef)(!1),Ye=(0,Y.useRef)(!1),Ze=(0,Y.useRef)(null),Qe=(0,Y.useRef)(null),[$e,et]=(0,Y.useState)(null),tt=Ue(d,f),[nt,rt]=(0,Y.useState)(Mc),[B,it]=(0,Y.useState)(()=>new Set),[at,ot]=(0,Y.useState)(()=>di(Ic)??{}),st=(0,Y.useRef)(B),ct=(0,Y.useRef)([]);st.current=B,(0,Y.useEffect)(()=>Se?.([...B]),[B,Se]),(0,Y.useEffect)(()=>we?.(B.size),[B,we]),(0,Y.useEffect)(()=>{let e=Te;if(!e||e.token===dt.current)return;dt.current=e.token;let t=[...st.current].filter(e=>!ea(Fe,e));t.length!==0&&(ut({x:e.x,y:e.y,paths:t,background:!1}),pr().then(Dt,()=>Dt(!1)))},[Fe,Te]);let[lt,ut]=(0,Y.useState)(null),dt=(0,Y.useRef)(0),[ft,pt]=(0,Y.useState)(null),[mt,ht]=(0,Y.useState)(null),[gt,_t]=(0,Y.useState)(null),[vt,yt]=(0,Y.useState)(null),bt=(0,Y.useRef)(vt);bt.current=vt;let xt=(0,Y.useRef)(0),St=(0,Y.useRef)(_e);St.current=_e;let[Ct,wt]=(0,Y.useState)(()=>{let e=si(`yafm.preview.width`,320);return e>=220?e:320}),Tt=(0,Y.useCallback)(e=>{wt(e),ui(`yafm.preview.width`,e)},[]),[Et,Dt]=(0,Y.useState)(!1),Ot=(0,Y.useCallback)((e,t)=>{let n=[...st.current];n.length!==0&&(ut({x:e,y:t,paths:n,background:!1}),pr().then(Dt,()=>Dt(!1)))},[]);(0,Y.useEffect)(()=>{if(Ee)return gi(Ee,B.size>0?Ot:null),()=>gi(Ee,null)},[Ee,B,Ot]),(0,Y.useEffect)(()=>{it(new Set),yt(null),ut(null),z.current=null},[t?.path]),(0,Y.useEffect)(()=>{it(new Set),yt(null),z.current=null},[E]);let kt=c.query.length>0,At=(0,Y.useMemo)(()=>Re.filter(e=>l.columns?.includes(e.id)),[l.columns]),jt=l.columns?.includes(`linkTarget`)??!1,Mt=(0,Y.useCallback)(e=>Math.min(Rc,Math.max(Lc,at[e.id]??e.width)),[at]),Nt=(0,Y.useMemo)(()=>`minmax(160px, 1fr) ${At.map(e=>`${Mt(e)}px`).join(` `)}`.trim(),[At,Mt]),Pt=(0,Y.useRef)(null),Ft=(0,Y.useRef)(null),It=()=>Math.floor(Ft.current?.getBoundingClientRect().width??zc),Lt=e=>{let t=At[0];t&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:t.id,start:Mt(t)},startX:e.clientX,nameStart:It()})},Rt=(e,t)=>{let n=At[t],r=At[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:n.id,start:Mt(n)},right:{id:r.id,start:Mt(r)},startX:e.clientX,nameStart:0})},zt=e=>ot(t=>{let n={...t};return delete n[e],ai(Ic,n),n});(0,Y.useEffect)(()=>{let e=e=>{let t=Pt.current;if(!t)return;let n=e.clientX-t.startX;ot(e=>{if(!t.right){let r=Math.max(0,t.nameStart-zc),i=Math.min(Math.min(Rc,t.left.start+r),Math.max(Lc,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Rc,Math.max(Lc,t.left.start+n)),a=Math.min(Math.min(Rc,r-Lc),Math.max(Math.max(Lc,r-Rc),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Pt.current&&(Pt.current=null,ot(e=>(ai(Ic,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,Y.useEffect)(()=>{let e=()=>ot(()=>(ai(Ic,{}),{}));return window.addEventListener(ue,e),()=>window.removeEventListener(ue,e)},[]);let Bt=(0,Y.useMemo)(()=>({query:c?.query??``,matchCase:c?.matchCase??!1,regex:c?.regex??!1}),[c?.query,c?.matchCase,c?.regex]),H=c?.mode??`dim`,Vt=(0,Y.useDeferredValue)(Bt),Ht=(0,Y.useRef)(null),U=(0,Y.useMemo)(()=>{if(!t)return[];let e=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=t.repositories?new Set(t.repositories):null,r=[t.path,t.signature,t.ordered??!1,t.tags,t.git,t.repositories,l.sort===`size`||l.sort===`items`?t.folderSizes:null,l.sort===`size`||l.sort===`items`?t.counts:null,kt,Vt,H,Ie,l.sort,l.sortDescending,I,te],i=r=>{let i=r.isDirectory?ia(Ie,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:kt?mi(a,Vt):null,tags:t.tags[r.name]??[],git:e?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:te.has(r.fullPath)}},a=Ht.current,o=a!==null&&r.length===a.shape.length&&r.every((e,t)=>e===a.shape[t]),s=a!==null&&o&&a.entries.length<=t.entries.length&&(a.entries.length===0||a.entries[0]===t.entries[0]&&a.entries[a.entries.length-1]===t.entries[a.entries.length-1]),c=t.ordered&&(l.sort===`modified`||l.sort===`created`),u=qc(l,t,I),d;if(s&&a!==null){let e=[];for(let n=a.entries.length;n<t.entries.length;n++){let r=i(t.entries[n]);kt&&H!==`dim`&&r.ranges===null||e.push(r)}d=c?e.length===0?a.rows:[...a.rows,...e]:e.length>4e3?Jc([...a.rows,...e],l,t,I):Yc(a.rows,e,u)}else{let e=t.entries.map(i).filter(e=>!kt||H===`dim`||e.ranges!==null);d=c?e:Jc(e,l,t,I)}return Ht.current={shape:r,entries:t.entries,rows:d},d},[t?.entries,t?.tags,t?.path,t?.signature,t?.ordered,t?.git,l.sort===`size`||l.sort===`items`?t?.folderSizes:null,l.sort===`size`||l.sort===`items`?t?.counts:null,kt,Vt,H,Ie,l.sort,l.sortDescending,I,te]);ct.current=U,(0,Y.useEffect)(()=>{Ae!==0&&it(new Set(ct.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Ae]);let Ut=Math.max(40,l.iconSize+20),Wt=(Me!==void 0||Ne!==void 0)&&!kt?Math.max(U.length,t?.total??0):U.length,Gt=Math.min(Math.max(0,Math.floor(Ke.top/Ut)-4),Wt),Kt=Math.min(Wt,Gt+Math.ceil(Ke.height/Ut)+10),qt=Math.min(Kt,U.length),W=(0,Y.useMemo)(()=>U.slice(Math.min(Gt,U.length),qt),[U,Gt,qt]),Jt=Math.max(0,Kt-Math.max(Gt,U.length));(0,Y.useEffect)(()=>{U.length===0||Wt<=U.length||(Gt>=U.length?Ne?Ne():Me?.():Kt>=U.length&&Me?.())},[Me,Ne,U.length,Wt,Gt,Kt]),(0,Y.useEffect)(()=>{let e=We.current;if(!e||l.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),qe({top:0,height:e.clientHeight});let t=()=>qe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[l.mode]),(0,Y.useEffect)(()=>{qe(e=>({...e,top:0})),We.current&&We.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,Y.useEffect)(()=>{if(c.currentPath){if(l.mode===`list`){let e=U.findIndex(e=>e.entry.fullPath===c.currentPath),t=We.current;if(e<0||!t)return;let n=e*Ut;(n<t.scrollTop||n+Ut>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Le.current?.scrollIntoView({block:`nearest`})}},[c.currentPath,l.mode,U,Ut]);let[Yt,Xt]=(0,Y.useState)({section:0,line:0}),[Zt,Qt]=(0,Y.useState)({columns:0,header:44,gap:10,margin:22}),$t=(0,Y.useRef)(null),en=l.mode===`grid`,tn=(0,Y.useMemo)(()=>{if(!en)return[];if(!F)return yi(U,xi,e=>e.entry);let e=[];for(let t of U){let n=F(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[U,en,F]);(0,Y.useLayoutEffect)(()=>{let e=Ze.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Zt.margin;Qt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,nn]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let e=Ze.current;if(!e||l.mode!==`grid`)return;let t=new ResizeObserver(()=>nn(e=>e+1));return t.observe(e),()=>t.disconnect()},[l.mode]);let rn=(0,Y.useMemo)(()=>{let e=l.gridSize,t=Math.max(1,Zt.columns),{header:n,gap:r,margin:i}=Zt,a=0;return{items:tn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===tn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[tn,Zt,l.gridSize]),an=(0,Y.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=rn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Yt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Yt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[rn,Yt]),on=(0,Y.useRef)(null);(0,Y.useLayoutEffect)(()=>{let e=Ze.current,t=$t.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=sl(rn,Math.max(0,r-e.clientHeight/2));Xt(e=>e.section===i.section&&e.line===i.line?e:i)},[rn.columns,rn.tile,rn.header,rn.gap,rn.margin]),(0,Y.useLayoutEffect)(()=>{let e=on.current,t=Ze.current,n=$t.current;if(on.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Yt]);let sn=(0,Y.useRef)(0),cn=(0,Y.useCallback)(e=>{sn.current===0&&(sn.current=requestAnimationFrame(()=>{sn.current=0;let t=$t.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=an;if(r<a-2||r+i*1.5>a+o){let e=sl(rn,Math.max(0,r-i));Xt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Me?.()}))},[rn,an,Me]);(0,Y.useEffect)(()=>()=>{R.current!==0&&cancelAnimationFrame(R.current),sn.current!==0&&cancelAnimationFrame(sn.current)},[]);let ln=(0,Y.useCallback)(e=>{for(let t=0;t<rn.items.length;t++){let n=rn.items[t].section.items.findIndex(t=>r(t.entry.fullPath,e));if(n<0)continue;let i=Math.floor(n/rn.columns),a=rn.items[t].start+(i>0?rn.header+i*(rn.tile+rn.gap):0);return on.current={top:a},Xt({section:t,line:i}),!0}return!1},[rn]),un=(0,Y.useCallback)(e=>{let t=e.filter(e=>U.some(t=>r(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],i=U.findIndex(e=>r(e.entry.fullPath,n));return it(new Set(t)),z.current=n,l.mode===`list`&&We.current&&i>=0?We.current.scrollTo({top:Math.max(0,i*Ut-We.current.clientHeight/2),behavior:`instant`}):ln(n),!0},[U,Ut,l.mode,ln]);(0,Y.useEffect)(()=>{let e=L.current;e&&e.length!==0&&un(e)&&(L.current=null)},[un]);let dn=(0,Y.useRef)(0);(0,Y.useEffect)(()=>{je&&r(je.directory,t?.path??``)&&je.token!==dn.current&&un(je.paths)&&(dn.current=je.token)},[je,t?.path,un]),(0,Y.useEffect)(()=>{on.current=null,Xt({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,Y.useEffect)(()=>{Yt.section<tn.length||(on.current=null,Xt({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`}))},[tn.length,Yt.section]),(0,Y.useEffect)(()=>{c.currentPath&&l.mode===`grid`&&ln(c.currentPath)},[c.currentPath,ln,l.mode]);let fn=(0,Y.useMemo)(()=>u?U.filter(e=>!e.entry.isDirectory&&_i(e.entry.name)):[],[U,u]),pn=fn.length,mn=(0,Y.useMemo)(()=>fn.map(e=>e.entry.fullPath),[fn]),hn=(0,Y.useMemo)(()=>fn.slice(0,nt),[fn,nt]),gn=(0,Y.useMemo)(()=>u?yi(hn,vi,e=>e.entry):[],[hn,u]),_n=(0,Y.useMemo)(()=>gn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[gn]),vn=mn.filter(e=>B.has(e)).length,yn=mn.length>0&&vn===mn.length,bn=vn>0&&!yn;(0,Y.useEffect)(()=>{rt(Mc),ze.current=null,window.clearTimeout(Be.current)},[t?.path]),(0,Y.useEffect)(()=>{u&&l.mode===`list`||(Je.current=!1)},[u,l.mode]);let xn=(0,Y.useMemo)(()=>U.map(e=>e.entry.fullPath),[U]),Sn=(0,Y.useMemo)(()=>en?tn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):xn,[xn,en,tn]),Cn=U.length>0&&B.size>=U.length,wn=B.size>0&&!Cn,Tn=!Pe||kt||(t?.entries.length??0)>=(t?.total??0),En=e=>{if(De)return;if(!Tn){ze.current=e,Pe?.(),window.clearTimeout(Be.current),Be.current=window.setTimeout(()=>{ze.current&&(ze.current=null,it(new Set(ct.current.map(e=>e.entry.fullPath))))},Nc);return}let t=e===`rows`?xn:mn;window.clearTimeout(Be.current),ze.current=null,it(new Set(t)),z.current=t[0]??null};(0,Y.useEffect)(()=>{let e=ze.current;if(!e||!Tn)return;window.clearTimeout(Be.current),ze.current=null;let t=e===`rows`?U.map(e=>e.entry.fullPath):mn;it(new Set(t)),z.current=t[0]??null},[mn,U,Tn]);let Dn=()=>{De||(Cn?Pn():En(`rows`))},On=(0,Y.useCallback)((e,t)=>{De||e.length===0||(it(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(z.current=e[0]??null))},[De]),kn=t?.path??``,An=(0,Y.useCallback)((e,t)=>{if(De){z.current=t,it(new Set([t]));return}let n=e.ctrlKey||e.metaKey;it(r=>{if(e.shiftKey&&z.current!==null){let e=xn.indexOf(z.current),i=xn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(xn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),z.current=t,e}return z.current=t,new Set([t])})},[xn,De]),jn=(0,Y.useCallback)((e,t)=>{Ye.current=!1,An(e,t)},[An]),Mn=(0,Y.useCallback)((e,t)=>{Ye.current=!0,An(e,t)},[An]),Nn=(0,Y.useCallback)(e=>{De?(z.current=e,it(new Set([e]))):(z.current=e,it(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[De]),Pn=(0,Y.useCallback)(()=>{z.current=null,Ye.current=!1,ze.current=null,window.clearTimeout(Be.current),it(new Set)},[]);(0,Y.useEffect)(()=>{if(ke===0||!Oe||xt.current===ke||!t?.entries.some(e=>e.fullPath===Oe))return;xt.current=ke,z.current=Oe,it(new Set([Oe])),yt({path:Oe,value:pe(Oe)});let e=U.findIndex(e=>e.entry.fullPath===Oe),n=We.current;if(!(e<0||!n)){if(l.mode===`list`){let t=e*Ut;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Oe)}"]`)?.scrollIntoView({block:`nearest`})})}},[We,t,Oe,ke,Ut,U,l.mode]),(0,Y.useEffect)(()=>{if(!vt)return;let e=U.findIndex(e=>e.entry.fullPath===vt.path),t=We.current;if(!(e<0||!t)){if(l.mode===`list`){let n=e*Ut;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(vt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[We,vt,Ut,U,l.mode]);let Fn=(0,Y.useCallback)(()=>ut(null),[]),In=(0,Y.useCallback)((e,t)=>{ea(Fe,e.fullPath)||(e.isDirectory?g(e.fullPath,qr(t)):_?.(e.fullPath,qr(t)))},[Fe,g,_]),Ln=(0,Y.useCallback)((e,t,n)=>{ea(Fe,e.fullPath)||et({entry:e,x:t,y:n})},[Fe]),Rn=(0,Y.useRef)(null),zn=(0,Y.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=B.has(n)?[...B]:[n];r.some(e=>ea(Fe,e))?e.preventDefault():pc(e,r)},[Fe,B]),Bn=(0,Y.useCallback)(e=>{if(!cc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Rn.current=t?.dataset.directory===`true`?t.dataset.path??kn:kn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[kn]),Vn=(0,Y.useCallback)(e=>{if(xe)return;let{paths:t,move:n}=lc(e),r=Rn.current??kn;Rn.current=null,t.length!==0&&A&&(e.preventDefault(),A(t,r,!e.ctrlKey&&n))},[kn,A,xe]),Hn=(0,Y.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),xe||ea(Fe,t??kn)||!t&&!be||t&&ea(Fe,t))return;let n=st.current;t&&!n.has(t)&&it(new Set([t])),t&&(z.current=t);let r=t?n.has(t)?[...n]:[t]:[];ut({x:e.clientX,y:e.clientY,paths:r,background:!t}),pr().then(Dt,()=>Dt(!1))},[be,Fe,kn]),Un=(0,Y.useCallback)(()=>O?.(),[O]),Wn=(e,t)=>{z.current=e,it(new Set([e])),t&&yt({path:e,value:pe(e)}),Un()},Gn=ft&&(0,$.jsx)(qa,{initialDirectory:kn,initialName:ft.name,onCancel:()=>pt(null),onCompress:async e=>{let t=await Cr(ft.paths,e);return t.cancelled?!0:!t.ok||!t.path?(va(t.error??I(`could_not_create_the_archive`)),!1):(Wn(t.path,!1),!0)}}),Kn=mt&&(0,$.jsx)(co,{confirmLabel:I(`git_commit`),initial:``,onCancel:()=>ht(null),onConfirm:e=>{let t=mt;ht(null),Da(kn,e,t).then(e=>{e.ok?Un():va(e.message??I(`git_operation_failed`))})},title:I(`git_commit_message`)}),qn=async(e,t=!1)=>{let n=e.filter(e=>!ea(Fe,e));if(n.length===0)return;let r=t;if(e.some(h)){let t=[];for(let n of e)if(!h(n))t.push(n);else{if(ct.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){va(I(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await $r(n))}catch(e){va(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Tr(n,r)&&(Dt(!0),ee?.())},Jn=async e=>{if(!e||ea(Fe,e))return;let t=await jr(e);t.cancelled||(t.ok?(L.current=t.created,Un(),P?.()):va(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},Yn=async(e,t=!1)=>{if(!kn)return;let n=e===null?await _r(kn,t):await Sr(kn,e);!n.ok||n.path===null?va(n.error??I(`could_not_create_the_item`)):(z.current=n.path,it(new Set([n.path])),yt({path:n.path,value:pe(n.path)}),Un())},Xn=e=>{ea(Fe,e.fullPath)||(it(new Set([e.fullPath])),z.current=e.fullPath,yt({path:e.fullPath,value:e.name}))},Zn=(0,Y.useCallback)(e=>yt(t=>t&&{...t,value:e}),[]),Qn=(0,Y.useCallback)(()=>yt(null),[]),$n=(0,Y.useCallback)(async()=>{let e=bt.current;if(yt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=ct.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||ea(Fe,e.path))return;let r=await Ar(e.path,t);r.ok?(Pn(),r.path&&k?.(e.path,r.path),Un(),window.setTimeout(()=>Un(),250)):va(r.error??I(`could_not_rename_the_entry`))},[Fe,Pn,k,Un,I]),er=async(e,t=!1)=>{let n=e.filter(e=>!ea(Fe,e));if(n.length===0||(t||de)&&!await nr(n,t))return;let r=t,i=await wr(n,r);if(!i.ok&&i.needsPermanent){if(!await nr(n,!0))return;r=!0,i=await wr(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await rr(n,r,i.running??[],!1))return;i=await wr(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await rr(n,r,i.running??[],!0);else if(i.ok)Pn(),Un();else{if(i.cancelled){Un();return}va(i.error??I(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},nr=(0,Y.useCallback)((e,t)=>new Promise(n=>_t({paths:e,permanent:t,resolve:n})),[]),rr=(0,Y.useCallback)((e,t,n,r)=>new Promise(i=>_t({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),ir=(0,Y.useCallback)(e=>{_t(t=>(t?.resolve(e),null))},[]),ar=(0,Y.useCallback)(()=>Ye.current&&Qe.current!==null,[]),or=(0,Y.useCallback)(()=>ar()?_n:Sn,[ar,_n,Sn]),sr=(0,Y.useCallback)(e=>{let t=ar(),n=t?Qe.current:l.mode===`grid`?Ze.current:We.current;if(!n||!t&&l.mode===`list`&&(e===`left`||e===`right`))return;let r=or();if(r.length===0)return;let i=z.current&&r.includes(z.current)?z.current:B.size===1?[...B][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,s=i?r.indexOf(i):-1,c=e===`left`?-1:1,u;u=o?e===`left`||e===`right`?r[((s<0?c>0?-1:0:s)+c+r.length)%r.length]:Hc(a,o.getBoundingClientRect(),e)?.dataset.path??(s>=0?r[s+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(it(new Set([u])),z.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[or,B,ar,l.mode]);(0,Y.useEffect)(()=>{if(!w||lt)return;let e=e=>{if(Gr(e.target))return;St.current?.();let t=Mr(e),n=[...B],r=n.length===1?U.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),sr(t.slice(5));else if(t===`home`||t===`end`){let n=or();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];it(new Set([r])),z.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(S,`copy`,t)&&i(()=>{n.length>0&&qn(n)}),!xe&&J(S,`duplicate`,t)&&i(()=>{n.length!==0&&kn&&tr(n,kn,!1).then(e=>{e.ok&&(e.created.length>0&&it(new Set(e.created)),Un())})}),J(S,`cut`,t)&&i(()=>{n.length>0&&qn(n,!0)}),!xe&&J(S,`paste`,t)&&i(()=>void Jn(kn)),!xe&&J(S,`delete`,t)&&i(()=>{n.length>0&&er(n)}),!xe&&J(S,`deletePermanently`,t)&&i(()=>{n.length>0&&er(n,!0)}),J(S,`selectAll`,t)&&i(()=>{En(Je.current&&u&&mn.length>0?`previews`:`rows`)}),J(S,`invertSelection`,t)&&i(()=>{it(new Set(xn.filter(e=>!B.has(e)))),z.current=xn[0]??null}),!xe&&J(S,`rename`,t)&&r&&i(()=>void Xn(r)),J(S,`open`,t)&&r&&!ea(Fe,r.fullPath)&&i(()=>{r.isDirectory?g(r.fullPath):_?.(r.fullPath)}),!xe&&J(S,`newFolder`,t)&&i(()=>void Yn(null)),!xe&&J(S,`terminal`,t)&&i(()=>void gr(kn)),!xe&&J(S,`properties`,t)&&i(()=>void lr(n.length>0?n:kn?[kn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[xn,Fe,qn,Yn,kn,w,lt,g,_,or,Jn,mn,xe,er,Xn,U,B,S,u,sr]);let cr=gt?.running?(0,$.jsx)(_o,{confirmLabel:gt.permanent?I(`delete`):I(`move`),message:gt.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:ll(gt.programs),target:gt.paths.length===1?I(`this_item`):I(`count_items`,{count:gt.paths.length})}):I(`programs_are_using_target_continue`,{programs:ll(gt.programs),target:gt.paths.length===1?I(`this_item`):I(`count_items`,{count:gt.paths.length})}),onCancel:()=>ir(!1),onConfirm:gt.blocked?void 0:()=>ir(!0),programs:gt.programs??[]}):gt?(0,$.jsx)(ao,{confirmLabel:gt.permanent?I(`delete`):I(`move`),danger:gt.permanent,message:gt.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:gt.paths.length===1?I(`this_item`):I(`count_items`,{count:gt.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:gt.paths.length===1?I(`this_item`):I(`count_items`,{count:gt.paths.length})}),onCancel:()=>ir(!1),onConfirm:()=>ir(!0),open:!0,title:gt.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,G=(0,Y.useMemo)(()=>{if(!t||B.size===0)return null;let e=xn.find(e=>B.has(e));return e?U.find(t=>t.entry.fullPath===e)?.entry??null:null},[xn,t,U,B]),ur=(0,Y.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:pe(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:t.parent??`—`},{label:I(`path`),value:t.path},{label:I(`size`),value:j(e)},{label:I(`items`),value:ne(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[t,I]),dr=(0,Y.useMemo)(()=>{if(!G||!t)return null;let e=G.isDirectory?t.folderSizes[G.name]:void 0,n=t.tags[G.name]??[],r=G.name.lastIndexOf(`.`),i=r>0&&r<G.name.length-1?G.name.slice(r+1).toUpperCase():`—`;return{name:G.name,path:G.fullPath,isDirectory:G.isDirectory,size:G.size,modified:G.modified,created:G.created,fields:[{label:I(`type`),value:sa(G.name,G.isDirectory,G.linkTarget,I)},...G.isDirectory&&t.repositories?.includes(G.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...G.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:G.isDirectory?`—`:i},{label:I(`location`),value:t.path},{label:I(`full_path`),value:G.fullPath},{label:I(`size`),value:G.isDirectory?e===void 0?`—`:j(e):j(G.size)},...G.isDirectory?[{label:I(`items`),value:`${t.counts[G.name]??`—`}`}]:[],{label:I(`modified`),value:s(G.modified),time:G.modified},{label:I(`created`),value:s(G.created),time:G.created},{label:I(`link_status`),value:G.linkTarget==null?G.linkCount>1?I(`hard_link`):`—`:G.linkValid?`ok`:I(`broken`)},...G.linkTarget?[{label:I(`target`),value:G.linkTarget}]:[],...G.linkCount>1?[{label:I(`links`),value:String(G.linkCount)}]:[],{label:I(`attributes`),value:[G.isHidden?I(`hidden`):``,G.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[t,G,I]),fr=lt?.paths.length===1?lt.paths[0]:null,mr=fr?U.find(e=>e.entry.fullPath===fr)?.entry:void 0,hr=mr?{path:mr.fullPath,isDirectory:mr.isDirectory}:null,vr=(0,Y.useMemo)(()=>{let e=new Map(U.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(lt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[lt,U]),yr=dr??ur,br=(0,Y.useRef)(ge);br.current=ge,(0,Y.useEffect)(()=>{br.current?.(yr)},[ge,yr]);let xr=he&&yr&&(0,$.jsx)(Fo,{info:yr,onWidth:Tt,selectionNote:B.size>1?ne(I,B.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:fe,videoAutoplay:me,width:Ct});return a&&!t?(0,$.jsx)(ru,{children:(0,$.jsx)(au,{children:a})}):!t&&!i?(0,$.jsx)(ru,{children:(0,$.jsx)(iu,{children:I(`nothing_selected`)})}):l.mode===`grid`?(0,$.jsxs)(El,{onPointerDown:_e,children:[(0,$.jsxs)(Dl,{children:[(0,$.jsxs)(re,{ref:Ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Pn()},onContextMenu:e=>Hn(e),onDragOver:Bn,onDragStart:zn,onDrop:Vn,onScroll:e=>{let t=e.currentTarget;ve?.(t),cn(t)},children:[b&&U.length>0&&(0,$.jsxs)(o,{children:[(0,$.jsx)(D,{$checked:!De&&Cn,$partial:!De&&wn,"aria-label":I(Cn?`select_none`:`select_all`),disabled:De,onClick:e=>{e.stopPropagation(),Dn()},title:I(Cn?`select_none`:`select_all`),type:`button`,children:Cn?(0,$.jsx)(Xe,{size:10}):wn?(0,$.jsx)(He,{}):null}),(0,$.jsx)(`span`,{children:I(Cn?`select_none`:`select_all`)})]}),i&&!t?(0,$.jsx)(n,{$size:l.gridSize,children:(0,$.jsx)(ml,{size:l.gridSize})}):(0,$.jsxs)(`div`,{ref:$t,children:[(0,$.jsx)(jl,{"aria-hidden":`true`,style:{height:an.top}}),(0,$.jsx)(gl,{busyPaths:Fe,counts:t?.counts,currentPath:kt?c.currentPath:null,groups:an.parts,gridSize:l.gridSize,innerRef:Le,onContextMenu:Hn,onOpen:g,onOpenFile:_,onRenameCancel:Qn,onRenameChange:Zn,onRenameCommit:$n,onSelect:jn,onToggle:Nn,onTogglePaths:De?void 0:On,openOnSingleClick:x,renaming:vt,searching:kt,selected:B,showCheckboxes:b,showTarget:jt}),(0,$.jsx)(jl,{"aria-hidden":`true`,style:{height:Math.max(0,an.total-an.top-an.height)}})]}),!i&&t&&U.length===0&&(0,$.jsx)(nu,{children:(0,$.jsx)(iu,{children:a??(kt&&c.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})}),ye]}),lt&&(0,$.jsx)(La,{canPaste:Et,directory:kn,platform:ae,allowCompression:!0,menu:lt,onAddToTray:ie,onAddFavorite:M,onRemoveFavorite:oe,favoritePaths:N,onExtractArchive:se,onOpenAsArchive:ce,onAddToStartMenu:le,onArchiveCreated:Wn,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:Un,onGitCommit:ht,onClose:Fn,onCompressTo:(e,t)=>pt({paths:e,name:t}),onCopy:qn,onCreateFile:e=>void Yn(e),onCreateFolder:e=>void Yn(null,e),onDelete:er,onOpen:g,onOpenFile:_,onPaste:Jn,onRefresh:Un,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Xn(t)},shortcuts:S,target:hr,targets:vr}),Gn,Kn,cr]}),xr]}):(0,$.jsxs)(El,{onPointerDown:_e,children:[(0,$.jsxs)(Dl,{children:[(0,$.jsxs)(Ol,{"data-scrollbar":`none`,onScroll:e=>{We.current&&We.current.scrollLeft!==e.currentTarget.scrollLeft&&(We.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ve,style:{gridTemplateColumns:Nt},children:[(0,$.jsxs)(xl,{ref:Ft,children:[b&&(0,$.jsx)(D,{$checked:!De&&Cn,$partial:!De&&wn,"aria-label":I(Cn?`select_none`:`select_all`),disabled:De,onClick:e=>{e.stopPropagation(),Dn()},title:I(Cn?`select_none`:`select_all`),type:`button`,children:Cn?(0,$.jsx)(Xe,{size:10}):wn?(0,$.jsx)(He,{}):null}),(0,$.jsxs)(kl,{onClick:()=>p(`name`),type:`button`,children:[I(`name`),Vc(l,`name`)]}),(0,$.jsx)(Cl,{"aria-label":I(`resize_column`),onDoubleClick:()=>At[0]&&zt(At[0].id),onPointerDown:Lt,role:`separator`})]}),At.map((e,t)=>(0,$.jsxs)(Sl,{children:[(0,$.jsxs)(kl,{onClick:()=>p(e.id),type:`button`,children:[I(e.label),Vc(l,e.id)]}),t<At.length-1&&(0,$.jsx)(Cl,{"aria-label":I(`resize_column`),onDoubleClick:()=>zt(e.id),onPointerDown:e=>Rt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(Al,{onClick:e=>{e.target===e.currentTarget&&Pn()},onContextMenu:e=>Hn(e),onDragOver:Bn,onDragStart:zn,onDrop:Vn,onScroll:e=>{let t=e.currentTarget;Ve.current&&Ve.current.scrollLeft!==t.scrollLeft&&(Ve.current.scrollLeft=t.scrollLeft),Ge.current=t,R.current===0&&(R.current=requestAnimationFrame(()=>{R.current=0;let e=Ge.current;e&&qe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:We,children:[i&&!t?(0,$.jsx)(fl,{template:Nt,columns:At.length}):(0,$.jsxs)($.Fragment,{children:[Gt>0&&(0,$.jsx)(`div`,{style:{height:Gt*Ut}}),W.map(e=>{let n=e.entry.fullPath;return(0,$.jsx)(vl,{busy:ea(Fe,n),current:kt&&n===c.currentPath,dim:kt&&e.ranges===null,height:Ut,iconSize:l.iconSize,innerRef:Le,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:Hn,onOpen:In,onRenameCancel:Qn,onRenameChange:Zn,onRenameCommit:$n,onSelect:jn,onTagEdit:Ln,onToggle:Nn,openOnSingleClick:x,renaming:vt?.path===n?{value:vt.value}:null,row:e,selected:B.has(n),showCheckboxes:b,showTarget:jt,template:Nt,visible:At},n)}),Jt>0&&Array.from({length:Jt},(e,t)=>(0,$.jsx)(pl,{height:Ut},`pending-${t}`)),Kt<Wt&&(0,$.jsx)(`div`,{style:{height:(Wt-Kt)*Ut}})]}),!i&&t&&U.length===0&&(0,$.jsx)(ru,{children:(0,$.jsx)(iu,{children:a??(kt&&c.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})})]}),u&&fn.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(e,{onDoubleClick:tt.reset,onPointerDown:tt.onPointerDown,onPointerMove:tt.onPointerMove,onPointerUp:tt.onPointerUp,title:I(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Ce,{onPointerEnter:()=>{Je.current=!0},onPointerLeave:()=>{Je.current=!1},style:{height:tt.height},children:[(0,$.jsxs)(T,{children:[b&&!De&&mn.length>0&&(0,$.jsx)(D,{$checked:yn,$partial:bn,"aria-label":I(yn?`select_none`:`select_all`),disabled:De,onClick:e=>{e.stopPropagation(),yn?(ze.current=null,On(mn,!1)):En(`previews`)},title:I(yn?`select_none`:`select_all`),type:`button`,children:yn?(0,$.jsx)(Xe,{size:10}):bn?(0,$.jsx)(He,{}):null}),I(`preview`),(0,$.jsx)(C,{children:pn>nt?`${hn.length} / ${pn}`:pn})]}),(0,$.jsx)(re,{ref:Qe,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Pn()},onContextMenu:e=>Hn(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||rt(e=>e<pn?Math.min(pn,e+Mc):e)},children:(0,$.jsx)(gl,{busyPaths:Fe,counts:t?.counts,currentPath:kt?c.currentPath:null,groups:gn,gridSize:l.gridSize,onContextMenu:Hn,onOpen:g,onOpenFile:_,onSelect:Mn,onToggle:Nn,onTogglePaths:De?void 0:On,openOnSingleClick:x,searching:kt,selected:B,showCheckboxes:b,showTarget:jt})})]})]}),$e&&t&&(0,$.jsx)(Js,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>m?.($e.entry.name,e,t),onClose:()=>et(null),tags:t.tags[$e.entry.name]??[],x:$e.x,y:$e.y}),lt&&(0,$.jsx)(La,{canPaste:Et,directory:kn,platform:ae,allowCompression:!0,menu:lt,onAddToTray:ie,onAddFavorite:M,onRemoveFavorite:oe,favoritePaths:N,onExtractArchive:se,onOpenAsArchive:ce,onAddToStartMenu:le,onArchiveCreated:Wn,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:Un,onGitCommit:ht,onClose:Fn,onCompressTo:(e,t)=>pt({paths:e,name:t}),onCopy:qn,onCreateFile:e=>void Yn(e),onCreateFolder:e=>void Yn(null,e),onDelete:er,onOpen:g,onOpenExternally:y,onOpenFile:_,onSelectEntry:v,onPaste:Jn,onRefresh:Un,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Xn(t)},shortcuts:S,target:hr,targets:vr}),Gn,Kn,cr]}),xr]})}function Vc(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Hc(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Uc=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Wc(e,t,n,r){switch(t.sort){case`type`:return sa(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Gc(e,t){return e(t===`move`?`moving`:`deleting`)}function Kc(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function qc(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Wc(r.entry,e,t,n),o=Wc(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Uc.compare(String(a),String(o));return e.sortDescending?-s:s}}function Jc(e,t,n,r){let i=new Map(e.map(e=>[e,Wc(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Uc.compare(String(r),String(a));return t.sortDescending?-o:o})}function Yc(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}function Xc(e,t,n,r,i){switch(e){case`type`:return sa(t.name,t.isDirectory,t.linkTarget,i);case`size`:return ul(t,n);case`modified`:return s(t.modified);case`created`:return s(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Zc(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Qc(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Zc(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function $c(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function el(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function tl(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Zc(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${el(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${el(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function nl(e,t){return`${e(`git_changes_inside`)}\n${tl(e,t)}`}function rl({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(tu,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var il=new WeakMap,al=new Map;function ol(e){let t=al.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=il.get(n.target);il.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),al.set(e,t)),t}function sl(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function cl(e,t,n){let r=ol(n);return il.set(e,t),r.observe(e),()=>{il.delete(e),r.unobserve(e)}}function ll(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function ul(e,t){if(!e.isDirectory)return j(e.size);let n=t[e.name];return n===void 0?`—`:j(n)}function dl({entry:e,size:t=18}){let n=V(),r=(0,Y.useRef)(null),[i,a]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return cl(e,()=>a(!0),`250px`)}},[i]);let o=Un(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Nn(s);return(0,$.jsxs)(yl,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)(Rr,{name:e.iconSource.slice(5),size:t}):c?(0,$.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,$.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,$.jsx)(_t,{size:t}):(0,$.jsx)(Rr,{name:Br(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(bl,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(Et,{size:Math.max(8,Math.round(t*.52))})})]})}function fl({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(Ml,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(Il,{children:[(0,$.jsx)(Pl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Pl,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)(Pl,{style:{width:t%2==0?44:92}},t))]},r))})}function pl({height:e}){return(0,$.jsxs)(Nl,{style:{height:e},children:[(0,$.jsx)(Pl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Pl,{style:{width:`34%`}})]})}function ml({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,$.jsxs)(O,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(x,{children:(0,$.jsx)(Pl,{style:{height:e,width:e}})}),(0,$.jsx)(u,{children:(0,$.jsx)(Pl,{style:{height:9,width:`${t}%`}})})]},n))})}var hl=(0,Y.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onRenameChange:f,onRenameCommit:p,onRenameCancel:m,onSelect:h,onToggle:_,onContextMenu:v,onOpen:y,onOpenFile:b}){let S=V(),C=ra(),w=!e.entry.isDirectory&&_i(e.entry.name),T=(0,Y.useRef)(null),[E,D]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{if(!w||E)return;let e=T.current;if(e){if(!(`IntersectionObserver`in window))D(!0);else return cl(e,()=>D(!0),`400px`)}},[w,E]);let k=Gn(w&&E?e.entry.fullPath:null,192,e.entry.modified),[ee,ne]=(0,Y.useState)(!1),re=w&&k!==null&&!ee,A=e.entry.fullPath,ie=n=>{t||(e.entry.isDirectory?y(A,qr(n)):b?.(A,qr(n)))};return(0,$.jsxs)(O,{$busy:t!==null,$current:n,$dim:r,$image:re,$selected:c,onClick:e=>{h(e,A),u&&ie(e)},onContextMenu:e=>v(e,A),onDoubleClick:e=>{u||ie(e)},ref:e=>{T.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!d&&!t,children:[l&&(0,$.jsx)(wl,{$checked:c,onClick:e=>{e.stopPropagation(),_(A)},onDoubleClick:e=>e.stopPropagation(),title:S(c?`deselect`:`select`),type:`button`,children:c&&(0,$.jsx)(Xe,{size:10})}),(0,$.jsxs)(x,{children:[re?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ne(!0),src:k}):(0,$.jsx)(g,{children:e.place&&C.useIcons?(0,$.jsx)(as,{place:e.place,size:i}):(0,$.jsx)(dl,{entry:e.entry,size:i})}),e.git&&(0,$.jsx)(Ul,{code:e.git,mark:!0,title:e.entry.isDirectory?nl(S,e.git):tl(S,e.git)}),e.repository&&(0,$.jsx)(zl,{title:S(`git_repository`),children:(0,$.jsx)(B,{size:9})})]}),(0,$.jsxs)(Tl,{children:[d?(0,$.jsx)(_l,{onCancel:()=>m?.(),onChange:e=>f?.(e),onCommit:()=>p?.(),value:d.value}):(0,$.jsx)(R,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)(rl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Se,{tone:`amber`,title:S(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Et,{size:9}),S(`encrypted`)]}),t&&(0,$.jsxs)(Se,{gap:4,tone:`danger`,title:Kc(S,t),children:[(0,$.jsx)(Rl,{}),Gc(S,t)]}),e.cut&&(0,$.jsxs)(ql,{tone:`accent`,title:S(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(at,{size:9}),S(`cut`)]}),(0,$.jsx)(te,{children:e.entry.isDirectory?a===void 0?sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S):S(`type_count_items`,{type:sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S),count:a}):S(`type_size`,{type:sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S),size:j(e.entry.size)})}),o&&e.entry.linkTarget&&(0,$.jsxs)(Yl,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(Xt,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function gl({busyPaths:e,groups:t,gridSize:r,counts:a,showTarget:o,searching:s,currentPath:l,innerRef:u,selected:d,showCheckboxes:f,openOnSingleClick:p,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=V();return(0,$.jsx)($.Fragment,{children:t.map(t=>{let T=t.items.map(e=>e.entry.fullPath),E=T.filter(e=>d.has(e)).length,O=T.length>0&&E===T.length,k=E>0&&!O,ee=t.total!==void 0&&t.items.length<t.total;return(0,$.jsxs)(c,{children:[t.headerShown!==!1&&(0,$.jsxs)(Be,{children:[f&&_&&!ee&&T.length>0&&(0,$.jsx)(D,{$checked:O,$partial:k,"aria-label":w(O?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(T,!O)},title:w(O?`select_none`:`select_all`),type:`button`,children:O?(0,$.jsx)(Xe,{size:10}):k?(0,$.jsx)(He,{}):null}),w(t.label),(0,$.jsx)(i,{children:t.total??t.items.length}),(0,$.jsx)(ie,{})]}),(0,$.jsx)(n,{$size:r,children:t.items.map(t=>(0,$.jsx)(hl,{busy:ea(e,t.entry.fullPath),current:s&&t.entry.fullPath===l,dim:s&&t.ranges===null,iconSize:oe(r),innerRef:u,itemCount:a?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:p,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:m?.path===t.entry.fullPath?m:null,row:t,selected:d.has(t.entry.fullPath),showCheckboxes:f,showTarget:o},t.entry.fullPath))})]},t.id)})})}function _l({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(Jl,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var vl=(0,Y.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=V(),E=ra(),D=e.entry.fullPath;return(0,$.jsxs)(Fl,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,D),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,D),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":D,draggable:!g&&!t,children:[(0,$.jsxs)(Il,{children:[a&&(0,$.jsx)(Te,{$checked:i,onClick:e=>{e.stopPropagation(),v(D)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,$.jsx)(Xe,{size:10})}),e.place&&E.useIcons?(0,$.jsx)(yl,{children:(0,$.jsx)(as,{place:e.place,size:c})}):(0,$.jsx)(dl,{entry:e.entry,size:c}),g?(0,$.jsx)(_l,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,$.jsx)(Ll,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)(rl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Se,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Et,{size:9}),T(`encrypted`)]}),t&&(0,$.jsxs)(Se,{gap:4,tone:`danger`,title:Kc(T,t),children:[(0,$.jsx)(Rl,{}),Gc(T,t)]}),e.git&&(0,$.jsx)(Ul,{code:e.git,title:e.entry.isDirectory?nl(T,e.git):tl(T,e.git)}),e.repository&&(0,$.jsxs)(Se,{tone:`violet`,title:T(`git_repository`),children:[(0,$.jsx)(B,{size:9}),T(`git`)]}),e.cut&&(0,$.jsxs)(ql,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(at,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,$.jsxs)(Yl,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(Xt,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,$.jsx)(Xl,{children:t.id===`tags`?(0,$.jsx)(Zl,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,$.jsx)(Ql,{$color:t,$ink:qs(t),children:e},e)}):(0,$.jsx)($l,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(eu,{children:T(`broken`)}):t.id===`modified`?(0,$.jsx)(ma,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(ma,{value:e.entry.created}):Xc(t.id,e.entry,f,p,T)},t.id))]})}),yl=W.span`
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
`,bl=W.span`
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
`,xl=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Sl=W.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Cl=W.span`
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
`,wl=W(Te)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Tl=W(u)`
    user-select: none;
`,El=W.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Dl=W.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Ol=W.div`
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
`,kl=W.button`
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
`,Al=W.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,jl=W.div`
    flex: none;
`,Ml=W.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Nl=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Pl=W.span`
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
`,Fl=W.div`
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
`,Il=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Ll=W.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Rl(){return(0,$.jsx)(fe,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var zl=W.span`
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
`;function Bl(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Vl(e){return`color-mix(in srgb, ${Bl(e)} 62%, var(--text-primary))`}function Hl(e,t){return`color-mix(in srgb, ${Bl(e)} ${t}%, transparent)`}function Ul({code:e,title:t,mark:n=!1}){let r=n?Kl:Gl;return(0,$.jsx)(Wl,{$mark:n,title:t,children:Qc(e).map(t=>(0,$.jsx)(r,{$tone:$c(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Wl=W.span`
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
`,Gl=W.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Hl(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Hl(e,12)};
    color: ${({$tone:e})=>Vl(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Kl=W.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Hl(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Hl(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Vl(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,ql=W(Se)`
    opacity: 0.85;
`,Jl=W.input`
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
`,Yl=W.span`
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
`,Xl=W.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zl=W.button`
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
`,Ql=W.span`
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
`,$l=W.span`
    color: var(--text-muted);
    font-size: 11px;
`,eu=W.span`
    color: #fca5a5;
`,tu=W.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,nu=W.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,ru=W.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,iu=W.p`
    font-size: 13px;
    color: var(--text-muted);
`,au=W.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,ou=50,su=160;function cu({git:e}){let t=V(),n=(0,Y.useRef)(null),r=(0,Y.useRef)(null),i=(0,Y.useRef)(0),a=(0,Y.useRef)(!1),[o,s]=(0,Y.useState)(!1),[c,l]=(0,Y.useState)(null),[u,d]=(0,Y.useState)([]),[f,p]=(0,Y.useState)(!1),[m,h]=(0,Y.useState)(!1),[g,_]=(0,Y.useState)(null),v=lu(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),b=(0,Y.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await Sa(e,n,ou);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),x=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,b(e.root,0,!0))},S=(0,Y.useCallback)(()=>s(!1),[]),C=(0,Y.useCallback)(()=>{f&&!a.current&&b(e.root,u.length,!1)},[u.length,e.root,f,b]);Oe(n,S,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,Y.useEffect)(()=>{s(!1)},[e.root]),(0,Y.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&C()},[o,u.length,f,m,C]);let w=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(gu,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?S():x(),ref:n,title:[y,w,e.changed>0?ne(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)(B,{size:11}),(0,$.jsx)(_u,{children:y}),v===`synced`&&(0,$.jsx)(yu,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)(Xe,{size:9})}),v===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(yu,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(yu,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,$.jsx)(vu,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(bu,{children:e.changed})]}),o&&c&&(0,Ba.createPortal)((0,$.jsxs)(xu,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Su,{children:[(0,$.jsxs)(ye,{children:[(0,$.jsx)(B,{size:12}),t(`git`)]}),(0,$.jsx)(_e,{"aria-label":t(`close`),onClick:S,title:t(`close`),type:`button`,children:(0,$.jsx)(Bt,{size:10})})]}),(0,$.jsx)(Cu,{title:e.root,children:e.root}),(0,$.jsxs)(wu,{children:[(0,$.jsxs)(Tu,{title:y,children:[(0,$.jsx)(B,{size:10}),y]}),e.upstream&&(0,$.jsxs)(Eu,{children:[`→ `,e.upstream]}),(0,$.jsxs)(Du,{$state:v,children:[v===`synced`&&(0,$.jsx)(Xe,{size:9}),w]})]}),e.changed>0&&(0,$.jsxs)(Ou,{children:[(0,$.jsx)(ku,{}),ne(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)(Au,{children:[t(`commits`),u.length>0&&(0,$.jsxs)(ju,{children:[u.length,f?`+`:``]})]}),(0,$.jsxs)(Mu,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-su&&C()},ref:r,children:[u.length===0&&!g&&(0,$.jsx)(Hu,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,$.jsx)(du,{commit:e},e.hash)),m&&u.length>0&&(0,$.jsx)(Gu,{children:t(`git_loading_commits`)}),g&&(0,$.jsxs)(Uu,{children:[(0,$.jsx)(`span`,{children:g}),(0,$.jsx)(Wu,{onClick:()=>void b(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function lu(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function uu(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function du({commit:e}){let t=uu(e),n=t.slice(0,2);return(0,$.jsxs)(Nu,{children:[(0,$.jsxs)(Pu,{children:[(0,$.jsx)(Fu,{title:e.hash,children:e.short}),(0,$.jsx)(Iu,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(Lu,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(Ru,{children:`·`}),(0,$.jsx)(ma,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(zu,{children:[n.map(e=>(0,$.jsx)(Bu,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(Vu,{children:[`+`,t.length-n.length]})]})]})]})}function fu(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function pu(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var mu=`#58c982`,hu=`#e7b341`,gu=W.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?pu(mu,50):pu(hu,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?pu(mu,10):pu(hu,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>fu(e===`synced`?mu:hu)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?pu(mu,70):pu(hu,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,_u=W.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vu=W.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${fu(hu)};
`,yu=W.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>fu(e===`synced`?mu:hu)};
`,bu=W.span`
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
`,xu=W(ke)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Su=W(Pe)`
    gap: 10px;
    padding: 10px 12px;
`,Cu=W.div`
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
`,wu=W.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Tu=W.span`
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
`,Eu=W.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Du=W.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?pu(mu,50):pu(hu,55)};
    background: ${({$state:e})=>e===`synced`?pu(mu,10):pu(hu,12)};
    color: ${({$state:e})=>fu(e===`synced`?mu:hu)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Ou=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,ku=W.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Au=W.div`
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
`,ju=W.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Mu=W(he)`
    flex: 1;
    padding: 0 6px;
`,Nu=W.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Pu=W.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Fu=W.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Iu=W.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Lu=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Ru=W.span`
    opacity: 0.6;
`,zu=W.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Bu=W.span`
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
`,Vu=W.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Hu=W.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Uu=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Wu=W.button`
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
`,Gu=W.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Ku=1500,qu=40;function Ju(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function Yu(){let e=V(),t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(!1),[o,s]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{let e=!0,t=()=>On().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Ku);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,Y.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,Y.useCallback)(()=>a(!1),[]);return Oe(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)($u,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)(ed,{$busy:f.length>0,children:(0,$.jsx)(Qe,{size:11})}),(0,$.jsx)(td,{children:h>9?`9+`:h})]}),i&&o&&(0,Ba.createPortal)((0,$.jsxs)(nd,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)(rd,{children:[(0,$.jsxs)(ye,{children:[(0,$.jsx)(Qe,{size:12}),e(`background_tasks`)]}),(0,$.jsx)(id,{children:h}),(0,$.jsx)(_e,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,$.jsx)(Bt,{size:10})})]}),(0,$.jsxs)(he,{$gap:`8px`,$padding:`10px`,children:[(0,$.jsx)(Xu,{busy:!0,glyph:(0,$.jsx)(ld,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,$.jsx)(Xu,{glyph:(0,$.jsx)(_t,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,$.jsx)(Xu,{glyph:(0,$.jsx)(_t,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,$.jsx)(Xu,{glyph:(0,$.jsx)(Qe,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,$.jsx)(Xu,{glyph:(0,$.jsx)(mt,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,$.jsx)(md,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function Xu({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,$.jsxs)(ad,{$tone:r,children:[(0,$.jsxs)(od,{$tone:r,children:[(0,$.jsx)(sd,{$tone:r,children:n}),e,(0,$.jsx)(cd,{$tone:r,children:t.length})]}),t.slice(0,qu).map(e=>(0,$.jsx)(Zu,{busy:i,path:e},e)),t.length>qu&&(0,$.jsxs)(pd,{children:[`+`,t.length-qu]})]})}function Zu({path:e,busy:t=!1}){let{name:n,parent:r}=Ju(e);return(0,$.jsxs)(ud,{$busy:t,title:e,children:[(0,$.jsx)(dd,{children:n}),r&&(0,$.jsx)(fd,{children:r})]})}var Qu=nn`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,$u=W.button`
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
`,ed=W.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,td=W.span`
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
`,nd=W(ke)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,rd=W(Pe)`
    gap: 9px;
    padding: 10px 12px;
    background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.10), rgba(var(--accent-rgb), 0.04));
`,id=W.span`
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
`,ad=W.section`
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
`,od=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px 5px;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-tertiary)`};
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,sd=W.span`
    display: grid;
    place-items: center;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-muted)`};

    svg {
        flex-shrink: 0;
    }
`,cd=W.span`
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
`,ld=W.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${Qu} 1.35s ease-in-out infinite;
`,ud=W.div`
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
`,dd=W.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fd=W.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pd=W.span`
    padding: 3px 5px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,md=W.p`
    padding: 14px 6px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,hd={},gd=!1,_d=new Set;function vd(e){hd=e;for(let e of _d)e()}async function yd(){let e=await Zr(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};vd(t)}function bd(){gd||(gd=!0,yd().catch(()=>void 0),H.on(e=>{e.type===`share.peers`&&yd().catch(()=>void 0)}))}function xd(e){return bd(),_d.add(e),()=>{_d.delete(e)}}var Sd=()=>hd;function Cd(){return(0,Y.useSyncExternalStore)(xd,Sd)}var wd={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Td=`yafm://`,Ed={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Dd(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Od(e){return`${Td}${e===`home`?`overview`:e}`}function kd(e){return Dd(e)?Ed[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Ad(e){let t=e.trim();if(t.length===0)return null;if(!Dd(t))return t;let n=Ed[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Od(n):null}function jd({location:e,size:n=13}){switch(kd(e)){case`home`:return(0,$.jsx)(Ke,{size:n});case`settings`:return(0,$.jsx)(Jt,{size:n});case`recycle`:return(0,$.jsx)(ot,{size:n});case`gallery`:return(0,$.jsx)(_t,{size:n});default:return t(e)?(0,$.jsx)(Ht,{size:n}):(0,$.jsx)(_t,{size:n})}}function Md(e){return pe(e)}function Nd(){let e=V(),t=Cd();return n=>{let r=kd(n);return r?e(wd[r]):p(n,t)??Md(n)}}function Pd({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):w(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Tn(i),o=n?.startsWith(`builtin:`)?me(n,t):r??a,s=r===null?i===null?n!==null&&De(n):E(i):E(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=e?.backgroundBlur??mn().backgroundBlur,l=e?.backgroundSaturation??mn().backgroundSaturation,u=e?.backgroundBrightness??mn().backgroundBrightness;return(0,$.jsx)(xe,{blur:c,brightness:u,saturation:l,url:o,video:s})}function Fd({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=V(),s=(0,Y.useRef)(null),[c,l]=(0,Y.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Va({onCancel:i,initialFocus:s}),(0,Y.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,Ba.createPortal)((0,$.jsx)(wi,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(zd,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Si,{children:o(`protected_folder`)}),(0,$.jsx)(Bd,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(Vd,{children:t.map(e=>(0,$.jsxs)(Hd,{children:[(0,$.jsx)(Ud,{children:e.path}),(0,$.jsx)(Wd,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(Gd,{children:Id(o,u,r??!1)}),(0,$.jsx)(Kd,{children:Ld(o,u)}),(0,$.jsx)(qd,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(Ti,{children:[(0,$.jsx)(L,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)(Jd,{disabled:c>0,onClick:a,type:`button`,children:c>0?Rd(o,u,c):Rd(o,u,0)})]})]})}),document.body)}function Id(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Ld(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Rd(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var zd=W(Ci)`
    width: min(560px, 100%);
`,Bd=W.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Vd=W.div`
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
`,Hd=W.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Ud=W.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Wd=W.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Gd=W.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Kd=W.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,qd=W.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Jd=W(le)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function Yd(){let e=V(),[t,n]=(0,Y.useState)(null),r=(0,Y.useRef)(null),i=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(_a(e=>new Promise(t=>{r.current=t,n(e)})),()=>_a(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Va({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,Ba.createPortal)((0,$.jsx)(wi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(Xd,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Si,{children:e(`notice`)}),(0,$.jsx)(Zd,{children:t}),(0,$.jsx)(Ti,{children:(0,$.jsx)(L,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Xd=W(Ci)`
    width: min(440px, 100%);
`,Zd=W.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Qd({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=V(),a=(0,Y.useRef)(null),o=(0,Y.useRef)(null),[s,c]=(0,Y.useState)(null);return(0,Y.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,Y.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,Y.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,Ba.createPortal)((0,$.jsxs)($d,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(ri).map(n=>(0,$.jsx)(ef,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:ri[n](16)},n)),(0,$.jsx)(ef,{onClick:async()=>{let e=await Hr(be);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(an,{size:13})}),r&&(0,$.jsx)(ef,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(Bt,{size:12})})]}),document.body)]})}var $d=W.div`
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
    ${Zt}
    transform-origin: top left;
`,ef=W.button`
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
`,tf=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function nf({request:e}){let t=V(),n=(0,Y.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,Y.useState)(`general`),[s,c]=(0,Y.useState)(e.items[0]),[l,u]=(0,Y.useState)(s.name),[d,f]=(0,Y.useState)(mf(s,`ReadOnly`)),[p,m]=(0,Y.useState)(mf(s,`Hidden`)),[h,g]=(0,Y.useState)(mf(s,`Archive`)),[_,v]=(0,Y.useState)(s.unixModeValue??0),[y,b]=(0,Y.useState)(!1),[x,S]=(0,Y.useState)(null),[C,w]=(0,Y.useState)(null),[T,E]=(0,Y.useState)(!1),D=(0,Y.useRef)(!1),[O,k]=(0,Y.useState)(null),[ee,te]=(0,Y.useState)(0),[ne,re]=(0,Y.useState)(``),[A,ie]=(0,Y.useState)([]),[ae,M]=(0,Y.useState)({}),[oe,N]=(0,Y.useState)(!1),[se,ce]=(0,Y.useState)(!1),[le,P]=(0,Y.useState)(!1),ue=(0,Y.useRef)(!1),de=r&&!s.error,fe=r&&!s.directory&&!s.error,me=de&&l.trim()!==s.name,he=de&&i&&(d!==mf(s,`ReadOnly`)||p!==mf(s,`Hidden`)||!s.directory&&h!==mf(s,`Archive`)),ge=de&&!i&&_!==(s.unixModeValue??0),_e=de&&!i&&(ge||oe&&s.directory),F=O!==null&&!lf(A,O.tags),ve=O!==null&&ee!==O.rating,ye=O!==null&&ne!==(O.comment??``),be=O!==null&&!uf(ae,O.colors),xe=F||ve||ye||be,Se=me||he||_e||xe,Ce=e=>{c(e),u(e.name),f(mf(e,`ReadOnly`)),m(mf(e,`Hidden`)),g(mf(e,`Archive`)),v(e.unixModeValue??0)},we=async()=>{if(!Se||y)return!0;b(!0),S(null);try{let e=s.path;if(me){let n=await Ar(e,l.trim());if(!n.ok)return S(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(he||_e){let n=await $n({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?h:void 0,unixMode:i?void 0:_,recursive:!i&&s.directory?oe:void 0});if(!n.ok)return S(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Ce(n.info),e=n.info.path)}if(xe){if(!await rr({path:e,tags:F?A:void 0,rating:ve?ee:void 0,comment:ye?ne:void 0,colors:be?ae:void 0}))return S(t(`could_not_change_the_properties`)),!1;k({tags:[...A],rating:ee,comment:ne.length>0?ne:null,editable:!0,allTags:(O?.allTags??[]).map(e=>({...e,color:ae[e.name]??e.color})),colors:{...ae}})}if(me&&!he&&!ge){let t=await cr(e);t&&Ce(t)}return!0}finally{b(!1)}},Te=()=>yr(),Ee=async()=>{await we()&&Te()};(0,Y.useEffect)(()=>{a===`hashes`&&!D.current&&fe&&(D.current=!0,E(!0),or(s.path).then(e=>w(e),()=>w({items:[]})).finally(()=>E(!1)))},[a,fe,s.path]),(0,Y.useEffect)(()=>{a===`details`&&!ue.current&&r&&(ue.current=!0,ar(s.path).then(e=>{e&&(k(e),te(e.rating),re(e.comment??``),ie(e.tags),M(e.colors))},()=>void 0))},[a,r,s.path]);let De=async()=>{let e=await cr(s.path);e&&Ce(e)},Oe=async e=>{if(P(!1),!de)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=pe(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await hn(n,r,i)?(c(e=>({...e,iconSource:i})),un()):S(t(`could_not_change_the_properties`))};return Va({onCancel:yr,initialFocus:n}),(0,Ba.createPortal)((0,$.jsx)(wi,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&Te()},children:(0,$.jsxs)(gf,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(_f,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(yf,{disabled:!de,onClick:()=>P(e=>!e),title:de?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(pf,{info:s})}),le&&(0,$.jsx)(Qd,{allowDefault:!0,onClose:()=>P(!1),onPick:e=>void Oe(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,$.jsxs)(bf,{children:[(0,$.jsx)(Sf,{"aria-label":t(`name`),disabled:!de,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ee()},spellCheck:!1,value:l}),(0,$.jsx)(Cf,{children:sa(s.name,s.directory,s.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(yf,{children:(0,$.jsx)(_t,{size:30})}),(0,$.jsxs)(bf,{children:[(0,$.jsx)(xf,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(Cf,{children:t(`selection`)})]})]})}),(0,$.jsx)(wf,{}),r&&(0,$.jsxs)(Tf,{role:`tablist`,children:[(0,$.jsx)(Ef,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(Ef,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),fe&&(0,$.jsx)(Ef,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(Ef,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(Df,{children:[r?s.error?(0,$.jsx)(vp,{children:s.error}):a===`general`?(0,$.jsx)(rf,{info:s,readOnly:d,hidden:p,archive:h,windows:i,editable:de,onRefresh:()=>void De(),onReadOnly:f,onHidden:m,onArchive:g}):a===`details`?(0,$.jsx)(af,{info:s,editable:de&&O!==null,allTags:O?.allTags??[],tags:A,colors:ae,rating:ee,comment:ne,onTags:ie,onColors:M,onRating:te,onComment:re}):a===`hashes`?(0,$.jsx)(of,{hashes:C,hashing:T}):(0,$.jsx)(sf,{info:s,mode:_,recursive:oe,advanced:se,onAdvanced:ce,onRecursive:N,onChange:v}):(0,$.jsx)(mp,{children:e.items.map(e=>(0,$.jsxs)(hp,{children:[(0,$.jsx)(gp,{title:e.path,children:e.name}),(0,$.jsx)(_p,{children:e.error?e.error:e.directory?t(`folder`):j(e.size)})]},e.path))}),x&&(0,$.jsx)(vp,{children:x})]}),(0,$.jsx)(wf,{}),(0,$.jsxs)(yp,{children:[i&&(0,$.jsx)(xp,{onClick:()=>void nr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(bp,{}),(0,$.jsx)(Sp,{disabled:y,onClick:()=>void Ee(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(Sp,{disabled:y,onClick:Te,type:`button`,children:t(`cancel`)}),(0,$.jsx)(Sp,{disabled:y||!Se,onClick:()=>void we(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function rf({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=V(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return(0,$.jsxs)(kf,{children:[(0,$.jsxs)(Af,{children:[(0,$.jsx)(jf,{children:u(`general`)}),(0,$.jsx)(Mf,{onClick:o,title:u(`refresh`),type:`button`,children:(0,$.jsx)(Dt,{size:12})})]}),(0,$.jsxs)(Of,{children:[(0,$.jsx)(df,{label:u(`type`),value:sa(e.name,e.directory,e.linkTarget,u)}),(0,$.jsx)(df,{label:u(`location`),value:d,wrap:!0}),(0,$.jsx)(df,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:j(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,$.jsx)(df,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,$.jsx)(df,{label:u(`size_on_disk`),value:j(e.sizeOnDisk)}),e.fileSystem&&(0,$.jsx)(df,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,$.jsx)(df,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,$.jsx)(df,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,$.jsx)(df,{label:u(`attributes`),value:(0,$.jsxs)(rp,{children:[(0,$.jsx)(ff,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),(0,$.jsx)(ff,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&(0,$.jsx)(ff,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):(0,$.jsx)(df,{label:u(`attributes`),value:e.attributes.map(e=>hf(u,e)).join(`, `)||`—`}),(0,$.jsx)(df,{label:u(`created`),value:(0,$.jsx)(cf,{value:e.created})}),(0,$.jsx)(df,{label:u(`modified`),value:(0,$.jsx)(cf,{value:e.modified})}),(0,$.jsx)(df,{label:u(`accessed`),value:(0,$.jsx)(cf,{value:e.accessed})})]}),e.volumeTotal>0&&(0,$.jsxs)(Pf,{children:[(0,$.jsxs)(Ff,{children:[(0,$.jsx)(`span`,{children:u(`free_space`)}),(0,$.jsxs)(`span`,{children:[j(e.volumeFree),` / `,j(e.volumeTotal)]})]}),(0,$.jsx)(Ne,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:N(p),track:`var(--bg-input)`}),(0,$.jsxs)(If,{children:[Math.round((1-p)*100),`%`]})]})]})}function af({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=V(),[f,p]=(0,Y.useState)(``),[m,h]=(0,Y.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(kf,{children:[(0,$.jsx)(Af,{children:(0,$.jsx)(jf,{children:d(`details`)})}),(0,$.jsxs)(Of,{children:[(0,$.jsx)(df,{label:d(`type`),value:sa(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(df,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(df,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(df,{label:d(`permissions`),value:(0,$.jsx)(ap,{children:e.unixMode})})]}),(0,$.jsxs)(Lf,{children:[(0,$.jsx)(Rf,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(Bf,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)(Vf,{children:[(0,$.jsx)(Es,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(Hf,{$color:n,$ink:qs(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)(Xe,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(zf,{children:[(0,$.jsx)(Es,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(Uf,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(Wf,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(an,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(Lf,{children:[(0,$.jsx)(Rf,{children:d(`rating`)}),(0,$.jsx)(Gf,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(Kf,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(et,{size:16})},e))})]}),(0,$.jsxs)(Lf,{children:[(0,$.jsx)(Rf,{children:d(`comment`)}),(0,$.jsx)(qf,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function of({hashes:e,hashing:t}){let n=V(),[r,i]=(0,Y.useState)(``);if(t||!e)return(0,$.jsxs)(op,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(vp,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(Of,{children:a.map(e=>(0,$.jsx)(df,{label:e.name,value:(0,$.jsxs)(sp,{children:[(0,$.jsx)(cp,{children:e.value}),(0,$.jsx)(lp,{onClick:()=>void hi(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(z,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(up,{children:[(0,$.jsx)(dp,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)(fp,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(pp,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function sf({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=V(),c=(0,Y.useMemo)(()=>tf.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>tf.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=tf.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(kf,{children:[(0,$.jsx)(Af,{children:(0,$.jsx)(jf,{children:s(`permissions`)})}),(0,$.jsxs)(Of,{children:[(0,$.jsx)(df,{label:s(`permissions`),value:(0,$.jsx)(ap,{children:c})}),e.owner&&(0,$.jsx)(df,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(df,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(Lf,{children:[(0,$.jsx)(Rf,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Jf,{children:[(0,$.jsx)(Yf,{children:s(e)}),(0,$.jsx)(Xf,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(Lf,{children:[(0,$.jsxs)(Zf,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(Qf,{children:[(0,$.jsx)(ep,{}),(0,$.jsx)(ep,{children:s(`read`)}),(0,$.jsx)(ep,{children:s(`write`)}),(0,$.jsx)(ep,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)($f,{children:[(0,$.jsx)(ep,{children:s(e)}),tf.filter(t=>t.group===e).map(e=>(0,$.jsx)(ep,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(Lf,{children:(0,$.jsx)(ff,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function cf({value:e}){let t=(0,Y.useSyncExternalStore)(fa,pa),n=s(e),r=Ee(e,t);return(0,$.jsxs)(`span`,{children:[n,r!==n&&(0,$.jsxs)(Nf,{children:[` · `,r]})]})}function lf(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function uf(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function df({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(tp,{children:e}),(0,$.jsx)(np,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function ff({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(ip,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function pf({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Nn(n),i=Un(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)(Rr,{name:t.slice(5),size:30}):r?(0,$.jsx)(vf,{alt:``,src:r}):i?(0,$.jsx)(vf,{alt:``,src:i}):e.directory?(0,$.jsx)(_t,{size:30}):(0,$.jsx)(ht,{size:30})}function mf(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function hf(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var gf=W(Ci)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,_f=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,vf=W.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,yf=W.button`    display: grid;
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
`,bf=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,xf=W.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sf=W(y)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,Cf=W.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wf=W.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Tf=W.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Ef=W.button`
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
`,Df=W.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Of=W.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,kf=W.div`
    display: flex;
    flex-direction: column;
`,Af=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,jf=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Mf=W.button`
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
`,Nf=W.span`
    color: var(--text-muted);
`,Pf=W.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Ff=W.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,If=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Lf=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Rf=W.div`
    color: var(--text-muted);
    font-size: 11px;
`,zf=W.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Bf=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Vf=W.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Hf=W.button`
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
`,Uf=W(y)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,Wf=W(ge)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,Gf=W.div`
    display: flex;
    gap: 2px;
`,Kf=W.button`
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
`,qf=W.textarea`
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
`,Jf=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Yf=W.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Xf=W.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Zf=W.button`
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
`,Qf=W.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,$f=W.div`
    display: contents;
`,ep=W.div`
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
`,tp=W.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,np=W.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,rp=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,ip=W.label`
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
`,ap=W.span`
    font-family: var(--font-mono);
`,op=W.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,sp=W.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,cp=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,lp=W.button`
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
`,up=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,dp=W.span`
    color: var(--text-muted);
    font-size: 11px;
`,fp=W(y)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,pp=W.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,mp=W.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,hp=W.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,gp=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_p=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,vp=W.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,yp=W(Ti)`
    align-items: center;
    padding: 10px 14px;
`,bp=W.div`
    flex: 1;
`,xp=W.button`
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
`,Sp=W(L)`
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
`,Cp=`yafm.conflicts.last`;function wp(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Tp({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let c=V(),l=(r?wp(di(Cp)):null)??wp(n),[u,d]=(0,Y.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&l===`overwrite`?`skip`:l,name:e.suggestedName}]))),f=(0,Y.useRef)(null),p=(e,t)=>d(n=>({...n,[e]:{...n[e],...t}})),m=t=>d(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),h=e.every(e=>{let t=u[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Va({onCancel:()=>i(null),initialFocus:f}),(0,Ba.createPortal)((0,$.jsx)(wi,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,$.jsxs)(Dp,{"aria-label":c(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(Op,{children:[(0,$.jsx)(kp,{children:a??c(`copy_conflicts`)}),(0,$.jsx)(Ap,{children:o??(0,$.jsxs)($.Fragment,{children:[c(t?`move_1_item`:`copy_1_item`),` · `,c(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)(Ip,{children:[(0,$.jsx)(Lp,{children:c(`apply_to_all`)}),(0,$.jsx)(Kp,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:c(`overwrite`)}),(0,$.jsx)(Kp,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:c(`rename`)}),(0,$.jsx)(Kp,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:c(`skip`)})]}),(0,$.jsx)(jp,{children:e.map(e=>{let t=u[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,l=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)(Mp,{children:[(0,$.jsxs)(Np,{children:[(0,$.jsxs)(Pp,{title:e.source,children:[(0,$.jsx)(Ep,{directory:e.directory,path:e.source}),(0,$.jsx)(Rp,{children:e.name})]}),(0,$.jsx)(Fp,{children:`→`}),(0,$.jsxs)(Pp,{title:e.destination,children:[(0,$.jsx)(Ep,{directory:e.directory,path:e.destination}),(0,$.jsx)(Rp,{children:e.name})]}),e.samePath?(0,$.jsx)(Bp,{children:c(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(zp,{$older:!1,$newer:!1}):(0,$.jsx)(zp,{$older:i,$newer:a,children:c(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(Vp,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(Hp,{children:c(`source`)}),(0,$.jsx)(Hp,{children:c(`destination`)}),(0,$.jsxs)(Up,{children:[c(`modified`),n&&(0,$.jsxs)($.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,$.jsx)(Wp,{$new:a,children:s(e.sourceModified)}),(0,$.jsx)(Wp,{$new:i,children:e.targetModified>0?s(e.targetModified):`—`}),(0,$.jsxs)(Up,{children:[c(`created`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,$.jsx)(Wp,{$new:o,children:s(e.sourceCreated)}),(0,$.jsx)(Wp,{$new:l,children:e.targetCreated>0?s(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Up,{children:c(`size`)}),(0,$.jsx)(Wp,{$new:e.sourceSize>e.targetSize,children:j(e.sourceSize)}),(0,$.jsx)(Wp,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?j(e.targetSize):`—`})]})]}),(0,$.jsxs)(Gp,{children:[(0,$.jsx)(Kp,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:c(`overwrite`)}),(0,$.jsx)(Kp,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:c(`rename`)}),(0,$.jsx)(Kp,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:c(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(qp,{children:[(0,$.jsx)(Jp,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)(Yp,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:c(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)(Bp,{children:c(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(Xp,{children:[(0,$.jsx)(Zp,{}),(0,$.jsx)(Qp,{onClick:()=>i(null),type:`button`,children:c(`cancel`)}),(0,$.jsx)($p,{disabled:!h,onClick:()=>{if(!h)return;let t=new Set,n=e.map(e=>{let n=u[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];ai(Cp,e)}i(n)},ref:f,type:`button`,children:c(`ok`)})]})]})}),document.body)}function Ep({path:e,directory:t}){let n=Un(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(_t,{size:22}):(0,$.jsx)(ht,{size:22})}var Dp=W(Ci)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Op=W.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,kp=W.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Ap=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,jp=W.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Mp=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Np=W.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Pp=W.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Fp=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Ip=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Lp=W.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Rp=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zp=W.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Bp=W.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Vp=W.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Hp=W.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Up=W.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Wp=W.span`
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
`,Gp=W.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Kp=W.button`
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
`,qp=W.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,Jp=W(y)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,Yp=W(ge)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Xp=W(Ti)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Zp=W.div`
    flex: 1;
`,Qp=W(L)`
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
`,$p=W(Qp)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function em(){let e=V(),[t,n]=(0,Y.useState)(null);(0,Y.useEffect)(()=>Fi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&H.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(ao,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function tm(){let e=V(),[t,n]=(0,Y.useState)(null),[r,i]=(0,Y.useState)(``),a=(0,Y.useRef)(null),o=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(ya((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>ya(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(Va({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,Ba.createPortal)((0,$.jsx)(wi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,$.jsxs)(nm,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Si,{children:e(`archive_password`)}),(0,$.jsx)(rm,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(im,{title:t.archive,children:t.archive}),(0,$.jsx)(am,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,$.jsxs)(om,{children:[(0,$.jsx)(L,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,$.jsx)(ee,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var nm=W(Ci)`
    width: min(430px, 100%);
`,rm=W.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,im=W.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,am=W(se)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,om=W(Ti)`
    margin-top: 16px;
`;function sm({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=V(),v=(0,Y.useRef)(null),y=c??_(`search_this_folder`);(0,Y.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)(cm,{children:[(0,$.jsx)(cn,{}),(0,$.jsx)(lm,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(um,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(dm,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)(Xe,{size:12})}),(0,$.jsx)(dm,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(on,{size:12})}),(0,$.jsx)(dm,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(on,{size:12})})]}),(0,$.jsx)(fm,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)(fm,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(pm,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(rt,{size:12}):(0,$.jsx)(gt,{size:12})}),(0,$.jsx)(dm,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(Bt,{size:12})})]})}var cm=W.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Yt}
    color: var(--text-muted);
    ${At}
`,lm=W.input`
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
`,um=W.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,dm=W.button`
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
`,fm=W.button`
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
`,pm=W(fm)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function mm({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=V(),s=ra(),[c,l]=(0,Y.useState)(!1),[u,d]=(0,Y.useState)(``),[f,p]=(0,Y.useState)([]),[m,h]=(0,Y.useState)(0),[g,_]=(0,Y.useState)(null),[v,y]=(0,Y.useState)(null),b=Cd(),x=(0,Y.useRef)(null),S=(0,Y.useRef)(null),C=(0,Y.useRef)(0),w=M(e),T=w?b[`${w.deviceId}/${w.shareId}`]??null:null;(0,Y.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,Y.useEffect)(()=>{r&&r!==C.current&&(C.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,Y.useEffect)(()=>{c&&x.current?.select()},[c]),(0,Y.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let E=()=>{d(e.replace(/\\/g,`/`)),l(!0)},D=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,Y.useEffect)(()=>{if(!c){p([]);return}let e=vm(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{An(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let O=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,Y.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=S.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,$.jsxs)(wm,{onPointerDown:e=>e.stopPropagation(),ref:S,children:[(0,$.jsxs)(Om,{children:[(0,$.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?O(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):D(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:x,spellCheck:!1,value:u}),(0,$.jsx)(ae,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(Bt,{size:12})}),(0,$.jsx)(ae,{$apply:!0,onClick:D,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)(Xe,{size:14})})]}),f.length>0&&g&&(0,Ba.createPortal)((0,$.jsx)(Tm,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,$.jsxs)(Em,{$active:t===m,onClick:t=>O(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,$.jsx)(ac,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(Dm,{children:e.name})]},e.path))}),document.body)]});let k=t?[{label:t,path:e,icon:n}]:hm(e,T)??_m(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ym,{onClick:E,title:o(`click_to_type_a_path`),children:k.map((t,n)=>(0,$.jsxs)(bm,{$last:n===k.length-1,children:[n>0&&(0,$.jsx)(Sm,{children:(0,$.jsx)(on,{size:9})}),(0,$.jsxs)(Cm,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(xm,{children:(0,$.jsx)(as,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(xm,{children:t.icon}),t.label]})]},t.path))}),v&&(0,$.jsx)(bi,{items:[{label:o(`open`),icon:(0,$.jsx)(It,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(z,{size:14}),separatorBefore:!0,onSelect:()=>void hi(v.path)},...Dd(v.path)?[{label:o(`open_with`),icon:(0,$.jsx)(Ye,{size:14}),onSelect:()=>void ur(v.path)},{label:o(`properties`),icon:(0,$.jsx)(Jt,{size:14}),onSelect:()=>void lr([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function hm(e,t){let n=M(e);if(!n)return null;let r=ce(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(pt,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function gm(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function _m(e,t){let n=gm(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>r(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&n.splice(0,i+1,{label:a.name,path:n[i].path,place:a}),n}function vm(e){if(Dd(e)||h(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var ym=W.div`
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
`,bm=W.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,xm=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Sm=W.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Cm=W.button`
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
`,wm=W.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Tm=W.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Yt}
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
`,Em=W.button`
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
`,Dm=W.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Om=W(f)`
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
`;function km({places:e,drives:t,recent:n,recentLimit:i,currentPath:a,activeKind:o,homePath:s=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,onNavigate:p,onOpenView:m}){let[h,g]=(0,Y.useState)([]),_=V(),[v,y]=(0,Y.useState)(null),b=ra();(0,Y.useEffect)(()=>{fn().then(e=>{y(e),g(Wr(e,s).filter(e=>e.pinned))},()=>{y(null),g([])})},[c,s]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=h.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return H.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>H.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[h,s]);let x=o===`files`;return(0,$.jsxs)(Lm,{ref:f,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(Rm,{children:[!u.includes(`home`)&&(0,$.jsxs)(Um,{$active:o===`home`,"data-sidebar-active":o===`home`?`true`:void 0,onClick:e=>m(`home`,qr(e)),title:_(`overview`),type:`button`,children:[(0,$.jsx)(kt,{}),(0,$.jsx)(Gm,{children:_(`overview`)})]}),!u.includes(`recycle`)&&(0,$.jsxs)(Um,{$active:o===`recycle`,"data-sidebar-active":o===`recycle`?`true`:void 0,onClick:e=>m(`recycle`,qr(e)),title:_(`recycle_bin`),type:`button`,children:[(0,$.jsx)(ot,{}),(0,$.jsx)(Gm,{children:_(`recycle_bin`)})]}),!u.includes(`gallery`)&&(0,$.jsxs)(Um,{$active:o===`gallery`,"data-sidebar-active":o===`gallery`?`true`:void 0,onClick:e=>m(`gallery`,qr(e)),title:_(`gallery`),type:`button`,children:[(0,$.jsx)(en,{}),(0,$.jsx)(Gm,{children:_(`gallery`)})]}),!u.includes(`history`)&&(0,$.jsxs)(Um,{$active:o===`history`,"data-sidebar-active":o===`history`?`true`:void 0,onClick:e=>m(`history`,qr(e)),title:_(`history`),type:`button`,children:[(0,$.jsx)(mt,{}),(0,$.jsx)(Gm,{children:_(`history`)})]})]}),h.filter(e=>!d.includes(e.kind)).map(o=>(0,$.jsxs)(Bm,{children:[(0,$.jsxs)(Um,{as:`div`,$active:!1,children:[(0,$.jsx)(Wm,{children:(0,$.jsx)(Nr,{panel:o,size:16})}),(0,$.jsx)(Gm,{children:_(o.title)})]}),(0,$.jsx)(Vm,{children:(0,$.jsxs)(Hm,{"data-scrollbar":`none`,children:[o.kind===`quick`&&Pr(o,e,v).map(e=>(0,$.jsxs)(Um,{$active:x&&r(a,e.path),"data-sidebar-active":x&&r(a,e.path)?`true`:void 0,onClick:t=>p(e.path,qr(t)),title:e.path,type:`button`,children:[(0,$.jsx)(as,{place:e}),(0,$.jsx)(Gm,{children:e.name})]},e.path)),o.kind===`recent`&&n.slice(0,i).map(e=>{let t=ia(b,e.path);return(0,$.jsxs)(Um,{$active:x&&r(a,e.path),onClick:t=>e.isDirectory?p(e.path,qr(t)):void Xn(e.path),title:e.path,type:`button`,children:[t&&b.useIcons?(0,$.jsx)(as,{place:t}):(0,$.jsx)(ac,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Gm,{children:t?.name||e.name})]},e.path)}),o.kind===`frequent`&&(0,$.jsx)(Mm,{historyVersion:l,onNavigate:p}),o.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,$.jsxs)(Um,{$active:x&&r(a,e.name),onClick:t=>p(e.name,qr(t)),title:e.name,type:`button`,children:[(0,$.jsx)(ut,{}),(0,$.jsxs)(Gm,{children:[A(e),(0,$.jsxs)(Km,{children:[j(e.freeSpace),` free`]}),(0,$.jsx)(qm,{duration:130,ratio:t,tone:N(t)})]})]},e.name)}),o.kind===`favorites`&&(0,$.jsx)(Pm,{favorites:v?.favorites??[],onNavigate:p}),o.kind===`share`&&(0,$.jsx)(Nm,{onNavigate:p}),o.kind===`folder`&&(0,$.jsx)(Fm,{onNavigate:p,path:o.path||s})]})})]},o.id)),!u.includes(`settings`)&&(0,$.jsx)(zm,{children:(0,$.jsxs)(Um,{$active:o===`settings`,"data-sidebar-active":o===`settings`?`true`:void 0,onClick:e=>m(`settings`,qr(e)),title:_(`settings`),type:`button`,children:[(0,$.jsx)(Jt,{}),(0,$.jsx)(Gm,{children:_(`settings`)})]})})]})}var Am=10,jm=40;function Mm({historyVersion:e=0,onNavigate:t}){let n=V(),[r,i]=(0,Y.useState)(null),a=ra();return(0,Y.useEffect)(()=>{jn().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=ia(a,e.path);return(0,$.jsxs)(Um,{$active:!1,onClick:n=>t(e.path,qr(n)),title:ne(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,$.jsx)(as,{place:r}):(0,$.jsx)(ac,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(Gm,{children:r?.name||e.name})]},e.path)})}function Nm({onNavigate:e}){let t=V(),[n,r]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{Zr().then(r,()=>r([]))},[]),(0,Y.useEffect)(()=>H.on(e=>{e.type===`share.peers`&&Zr().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,$.jsx)(Um,{as:`div`,$active:!1,children:(0,$.jsx)(Gm,{children:t(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:i.map(({peer:t,share:n})=>(0,$.jsxs)(Um,{$active:!1,onClick:r=>e(ce(t.id,n.id),qr(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,$.jsx)(pt,{size:16}),(0,$.jsxs)(Gm,{children:[n.name,(0,$.jsx)(Km,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Pm({favorites:e,onNavigate:t}){let n=V(),r=ra();return e.length===0?(0,$.jsx)(Um,{as:`div`,$active:!1,children:(0,$.jsx)(Gm,{children:n(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let n=ia(r,e.path);return(0,$.jsxs)(Um,{$active:!1,onClick:n=>e.isDirectory?t(e.path,qr(n)):void Xn(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,$.jsx)(as,{place:n}):(0,$.jsx)(ac,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Gm,{children:n?.name||e.name})]},e.path)})})}function Fm({path:e,onNavigate:t}){let[n,i]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{e&&(i(null),An(e,!1).then(i,()=>i(null)))},[e]),(0,Y.useEffect)(()=>{if(e&&H.available)return Fi(`fs.changed`,t=>{typeof t?.path==`string`&&r(t.path,e)&&An(e,!1).then(i,()=>void 0)})},[e]);let a=n?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,Am),s=a.filter(e=>!e.isDirectory).slice(0,jm);return(0,$.jsxs)($.Fragment,{children:[o.map(e=>(0,$.jsx)(Im,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,$.jsx)(Im,{entry:e,onNavigate:t},e.fullPath))]})}function Im({entry:e,onNavigate:t}){let n=ra(),r=ia(n,e.fullPath);return(0,$.jsxs)(Um,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,qr(n)):void Xn(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,$.jsx)(as,{place:r}):(0,$.jsx)(ac,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(Gm,{children:r?.name||e.name})]})}var Lm=W.aside`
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

    &:not(:hover):not(:focus-within) ${()=>Km},
    &:not(:hover):not(:focus-within) ${()=>qm} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Rm=W.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,zm=W(Rm)`
    margin-top: auto;
`,Bm=W.div`
    display: flex;
    flex-direction: column;
`,Vm=W.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Lm}:hover ${Bm}:hover > &,
    ${Lm}:focus-within ${Bm}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Hm=W.div`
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
`,Um=W.button`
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
`,Wm=W.span`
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
`,Gm=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Km=W.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,qm=W(Ne)`
    margin-top: 1px;
`;function Jm({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=V(),o=Nd(),s=(0,Y.useRef)(null),c=r;return Oe(s,()=>c(!1),{enabled:n}),(0,$.jsxs)(Ym,{ref:s,children:[(0,$.jsx)(ve,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)($e,{size:15})}),n&&(0,$.jsxs)(ke,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(Pe,{children:[(0,$.jsxs)(ye,{children:[(0,$.jsx)($e,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(_e,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(Bt,{size:10})})]}),e.length===0?(0,$.jsx)(eh,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(he,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=kd(n);return(0,$.jsxs)(Xm,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)(jd,{location:n}),(0,$.jsxs)(Zm,{children:[(0,$.jsx)(Qm,{children:o(n)}),(0,$.jsx)($m,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Ym=W.div`
    position: relative;
    display: flex;
`,Xm=W.button`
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
`,Zm=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Qm=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$m=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,eh=W.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function th({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=V(),l=(0,Y.useRef)(null),u=s;return Oe(l,()=>u(!1),{enabled:o}),(0,$.jsxs)(rh,{ref:l,children:[(0,$.jsx)(ve,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,$.jsx)(st,{size:15})}),o&&(0,$.jsxs)(ke,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,$.jsxs)(Pe,{children:[(0,$.jsxs)(ye,{children:[(0,$.jsx)(st,{size:12}),c(`all_tabs`)]}),(0,$.jsx)(_e,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,$.jsx)(Bt,{size:10})})]}),(0,$.jsxs)(he,{children:[(0,$.jsx)(ih,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,$.jsxs)(ah,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,$.jsx)(oh,{children:(0,$.jsx)(nh,{tab:e})}),(0,$.jsxs)(sh,{children:[(0,$.jsxs)(ch,{children:[e.pinned&&(0,$.jsx)(lh,{children:(0,$.jsx)(Lt,{size:9})}),e.title]}),(0,$.jsxs)(dh,{children:[n&&(0,$.jsxs)(fh,{children:[(0,$.jsx)(ph,{$color:n.color}),n.name]}),(0,$.jsx)(uh,{children:e.path})]})]})]},e.id)}),(0,$.jsx)(ih,{children:c(`saved_groups`)}),n.length===0?(0,$.jsx)(hh,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,$.jsxs)(ah,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,$.jsx)(oh,{children:(0,$.jsx)(mh,{$color:e.color})}),(0,$.jsxs)(sh,{children:[(0,$.jsx)(ch,{children:e.name}),(0,$.jsx)(uh,{children:ne(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,$.jsxs)(gh,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,$.jsx)(mt,{size:14}),c(`history`)]})]})]})}function nh({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(Ke,{size:13});case`settings`:return(0,$.jsx)(Jt,{size:13});case`recycle`:return(0,$.jsx)(ot,{size:13});case`gallery`:return(0,$.jsx)(en,{size:13});case`history`:return(0,$.jsx)(mt,{size:13});default:return e.archive?(0,$.jsx)(Ht,{size:13}):(0,$.jsx)(_t,{size:13})}}var rh=W.div`
    position: relative;
    display: flex;
`,ih=W.span`
    padding: 9px 12px 5px;
    ${Ie}
    font-size: 9px;
`,ah=W.button`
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
`,oh=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,sh=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,ch=W.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lh=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,uh=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dh=W.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,fh=W.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,ph=W.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,mh=W.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,hh=W.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,gh=W.button`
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
`,_h=W.span`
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
`;function vh({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=V(),s=(0,Y.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return Oe(s,()=>i(!1),{enabled:r}),(0,$.jsxs)(bh,{ref:s,children:[(0,$.jsxs)(xh,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?ne(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,$.jsx)(Qe,{size:13}),l>0&&(0,$.jsx)(_h,{children:l>9?`9+`:l})]}),r&&(0,$.jsxs)(ke,{$maxHeight:`396px`,$width:`348px`,children:[(0,$.jsxs)(Sh,{children:[(0,$.jsxs)(ye,{children:[(0,$.jsx)(Qe,{size:12}),o(`status_center`)]}),(0,$.jsxs)(Ch,{children:[(0,$.jsx)(wh,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,$.jsx)(_e,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,$.jsx)(Bt,{size:10})})]})]}),e.length===0?(0,$.jsx)(Th,{children:o(`no_operations_yet`)}):(0,$.jsx)(he,{$padding:`4px`,children:e.map(e=>(0,$.jsx)(yh,{onCancel:n,task:e},e.id))})]})]})}function yh({task:e,onCancel:t}){let n=V(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,$.jsxs)(Eh,{children:[(0,$.jsxs)(Dh,{children:[(0,$.jsx)(Oh,{$state:e.state,children:e.state===`done`?(0,$.jsx)(Xe,{size:10}):e.state===`failed`?(0,$.jsx)(Bt,{size:10}):(0,$.jsx)(fe,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,$.jsx)(kh,{title:e.label,children:e.label}),s&&(0,$.jsx)(Ah,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,$.jsxs)(Ah,{children:[j(e.bytesDone),` / `,j(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(Ah,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,$.jsx)(jh,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,$.jsx)(Bt,{size:9})})]}),o&&(0,$.jsx)(Mh,{children:(0,$.jsx)(Nh,{$percent:a,$indeterminate:r===0})}),e.error&&(0,$.jsx)(Ph,{children:e.error})]})}var bh=W.div`
    position: relative;
    display: flex;
`,xh=W(ve)`
    position: relative;
`,Sh=W(Pe)`
    gap: 10px;
`,Ch=W.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,wh=W.button`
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
`,Th=W.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Eh=W.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Wt}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Dh=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Oh=W.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,kh=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ah=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,jh=W.button`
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
`,Mh=W.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Nh=W.div`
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
`,Ph=W.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Fh(){if(!H.available)return[];try{return(await _n.readBlock(`/history`)).rows.map(e=>{let t=Lh(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await H.request(`fs.history.list`)).entries}}async function Ih(e){return H.available?(await H.request(`fs.history.undoTo`,{id:e})).ok:!1}function Lh(e){return typeof e==`string`?e:``}function Rh({open:e,onOpenChange:t,shortcut:n=``}){let r=V(),[i,a]=(0,Y.useState)([]),[o,s]=(0,Y.useState)(!1),c=(0,Y.useRef)(null),u=t,d=()=>void Fh().then(a,()=>a([]));(0,Y.useEffect)(()=>{if(!e)return;d();let t=window.setInterval(d,1e3);return()=>window.clearInterval(t)},[e]),Oe(c,()=>u(!1),{enabled:e});let f=async e=>{s(!0);try{await Ih(e),d()}finally{s(!1)}};return(0,$.jsxs)(Vh,{ref:c,children:[(0,$.jsx)(ve,{$active:e,"data-shortcut":n||void 0,onClick:()=>u(!e),title:r(`history`),type:`button`,children:(0,$.jsx)(mt,{size:14})}),e&&(0,$.jsxs)(ke,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(Pe,{children:[(0,$.jsxs)(ye,{children:[(0,$.jsx)(mt,{size:12}),r(`history`)]}),(0,$.jsx)(_e,{onClick:()=>u(!1),title:r(`close`),type:`button`,children:(0,$.jsx)(Bt,{size:10})})]}),i.length===0?(0,$.jsx)(Yh,{children:r(`no_operations_yet`)}):(0,$.jsx)(he,{children:i.map(e=>(0,$.jsxs)(Hh,{children:[(0,$.jsxs)(Uh,{children:[(0,$.jsxs)(Wh,{children:[(0,$.jsx)(Bh,{label:e.label}),zh(r,e.label)]}),(0,$.jsx)(Gh,{children:l(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(Kh,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(qh,{children:(0,$.jsx)(Jh,{disabled:!e.applied||!e.restorable||o,onClick:()=>void f(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function zh(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Bh({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(ot,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(z,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(Ut,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(Ht,{size:13}):e.startsWith(`new`)?(0,$.jsx)(an,{size:13}):(0,$.jsx)(It,{size:13})}var Vh=W.div`
    position: relative;
    display: flex;
`,Hh=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,Uh=W.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,Wh=W.span`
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
`,Gh=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Kh=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,qh=W.div`
    display: flex;
    justify-content: flex-end;
`,Jh=W(ge)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,Yh=W.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Xh=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(Xh||{}),Zh=[0,1],Qh=[1,0],$h=[2,3],eg=[3,2],tg={L:Zh,M:Qh,Q:$h,H:eg},ng=/^\d*$/,rg=/^[A-Z0-9 $%*+./:-]*$/,ig=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,ag=1,og=40,sg=3,cg=3,lg=40,ug=10,dg=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],fg=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],pg=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<ag||e>og)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,Xh.Timing),this.setFunctionModule(e,6,e%2==0,Xh.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,hg(r,e));this.setFunctionModule(8,7,hg(r,6)),this.setFunctionModule(8,8,hg(r,7)),this.setFunctionModule(7,8,hg(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,hg(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,hg(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,hg(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=hg(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,Xh.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,Xh.Alignment)}setFunctionModule(e,t,n,r=Xh.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Ag(t,n))throw RangeError(`Invalid argument`);let r=fg[n[0]][t],i=dg[n[0]][t],a=Math.floor(kg(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=jg(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Mg(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(kg(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=hg(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=sg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*lg),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*lg}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=sg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*lg),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*lg}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=cg)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*ug,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function mg(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function hg(e,t){return!!(e>>>t&1)}var gg=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},_g=[1,10,12,14],vg=[2,9,11,13],yg=[4,8,16,16];function bg(e,t){return e[Math.floor((t+7)/17)+1]}function xg(e){let t=[];for(let n of e)mg(n,8,t);return new gg(yg,e.length,t)}function Sg(e){if(!Tg(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);mg(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new gg(_g,e.length,t)}function Cg(e){if(!Eg(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=ig.indexOf(e.charAt(n))*45;r+=ig.indexOf(e.charAt(n+1)),mg(r,11,t)}return n<e.length&&mg(ig.indexOf(e.charAt(n)),6,t),new gg(vg,e.length,t)}function wg(e){return e===``?[]:Tg(e)?[Sg(e)]:Eg(e)?[Cg(e)]:[xg(Og(e))]}function Tg(e){return ng.test(e)}function Eg(e){return rg.test(e)}function Dg(e,t){let n=0;for(let r of e){let e=bg(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Og(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function kg(e){if(e<ag||e>og)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Ag(e,t){return Math.floor(kg(e)/8)-dg[t[0]][e]*fg[t[0]][e]}function jg(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Ng(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Ng(n,2)}return t}function Mg(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Ng(t,e))}return n}function Ng(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Pg(e,t,n=1,r=40,i=-1,a=!0){if(!(ag<=n&&n<=r&&r<=og)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Ag(o,t)*8,i=Dg(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[Qh,$h,eg])a&&s<=Ag(o,e)*8&&(t=e);let c=[];for(let t of e){mg(t.mode[0],4,c),mg(t.numChars,bg(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Ag(o,t)*8;mg(0,Math.min(4,l-c.length),c),mg(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)mg(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new pg(o,t,u,i)}function Fg(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?wg(e):Array.isArray(e)?[xg(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Pg(c,tg[n],i,a,o,r),u=Ig({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Ig(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=Xh.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Lg(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Rg(e,t={}){let n=Fg(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Lg(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Lg(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function zg({currentFolder:e,open:t,onOpenChange:n,shortcut:i=``}){let a=V(),[o,s]=(0,Y.useState)(null),[c,l]=(0,Y.useState)(!1),u=(0,Y.useRef)(null),d=n;(0,Y.useEffect)(()=>{if(!t)return;let e=()=>void ei().then(s,()=>void 0);e();let n=window.setInterval(e,2500);return()=>window.clearInterval(n)},[t]),Oe(u,()=>d(!1),{enabled:t}),(0,Y.useEffect)(()=>{let e=()=>void ei().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>r(t.path,e))??!1;return(0,$.jsxs)(Bg,{ref:u,children:[(0,$.jsxs)(Vg,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,$.jsx)(pt,{size:15}),o&&o.shares.length>0&&(0,$.jsx)(_h,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,$.jsxs)(ke,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,$.jsxs)(Pe,{children:[(0,$.jsxs)(ye,{children:[(0,$.jsx)(Ze,{size:12}),a(`share`)]}),(0,$.jsx)(_e,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(Bt,{size:10})})]}),(0,$.jsxs)(he,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,$.jsxs)(Hg,{children:[(0,$.jsx)(qt,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,$.jsx)(qg,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,$.jsx)(Jg,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,$.jsxs)(Yg,{children:[(0,$.jsxs)(Xg,{children:[(0,$.jsx)(Zg,{title:e.path,children:e.name}),(0,$.jsx)($g,{disabled:c,onClick:()=>void f(()=>Xr(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,$.jsx)(Bt,{size:10})})]}),(0,$.jsx)(Qg,{title:e.path,children:e.path}),(0,$.jsxs)(e_,{children:[(0,$.jsxs)(t_,{$active:e.mode===`client`,onClick:()=>void f(()=>ii(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(qt,{size:11}),a(`app`)]}),(0,$.jsxs)(t_,{$active:e.mode===`web`,onClick:()=>void f(()=>ii(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(vt,{size:11}),a(`web`)]})]})]},e.id)),(0,$.jsxs)(n_,{disabled:c||e.length===0||p,onClick:()=>void f(()=>ti(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,$.jsx)(an,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,$.jsxs)(r_,{children:[(0,$.jsxs)(i_,{children:[(0,$.jsx)(vt,{size:12}),a(`browser_access`)]}),(0,$.jsxs)(Wg,{children:[(0,$.jsx)(Gg,{children:o.urls.map(e=>(0,$.jsx)(a_,{onClick:()=>void nt(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,$.jsx)(Ug,{value:o.preferredUrl})]}),(0,$.jsx)(qg,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var Bg=W.div`
    position: relative;
    display: flex;
`,Vg=W(ve)`
    position: relative;
`,Hg=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${Qt}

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
`;function Ug({value:e}){let t=V(),n=(0,Y.useMemo)(()=>Rg(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(Kg,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var Wg=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Gg=W.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Kg=W.div`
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
`,qg=W.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,Jg=W.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Yg=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${Qt}
`,Xg=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Zg=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qg=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$g=W.button`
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
`,e_=W.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,t_=W.button`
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
`,n_=W.button`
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
`,r_=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,i_=W.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,a_=W.button`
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
`,o_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),s_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),c_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),l_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),u_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),d_=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function f_({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:D,groups:O=[],selectedTabs:k,onToggleGroup:ee,onTabContextMenu:te,onGroupContextMenu:ne,onTabSelect:re,onReorderGroup:A,onReorderToEnd:ie,onReorderGroupToEnd:j,savedGroups:ae=[],onRestoreSavedGroup:M,onOpenHistory:oe}){let N=V(),se=lt(),ce=Mt(),[le,P]=(0,Y.useState)({left:!1,right:!1}),[ue,de]=(0,Y.useState)(null),[fe,pe]=(0,Y.useState)(null),[me,he]=(0,Y.useState)(null),[ge,_e]=(0,Y.useState)(null),[F,ve]=(0,Y.useState)(`before`),[ye,be]=(0,Y.useState)(null),[xe,Se]=(0,Y.useState)(null),Ce=(0,Y.useRef)(null),we=(0,Y.useRef)(null),Te=(0,Y.useRef)(null),Ee=e.find(e=>e.id===t)?.kind,De=Ee===`files`||Ee===`recycle`||Ee===`gallery`,Oe=(0,Y.useCallback)(()=>{let e=we.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;P(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,Y.useEffect)(()=>{Oe();let e=we.current;if(!e)return;let t=new ResizeObserver(Oe);return t.observe(e),()=>t.disconnect()},[Oe,e.length]),(0,Y.useEffect)(()=>()=>{Ce.current&&window.clearTimeout(Ce.current.timer)},[]),(0,Y.useEffect)(()=>{Te.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let ke=e=>we.current?.scrollBy({left:e,behavior:`smooth`}),Ae=()=>{Ce.current&&window.clearTimeout(Ce.current.timer),Ce.current=null,_e(null)},Me=(0,Y.useRef)(void 0),Ne=()=>{window.clearTimeout(Me.current),Me.current=void 0,he(null)},Pe=()=>{ye||(window.clearTimeout(Me.current),Me.current=window.setTimeout(()=>he(null),160))},Fe=()=>{window.clearTimeout(Me.current),Me.current=void 0},I=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();he({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,Y.useEffect)(()=>()=>window.clearTimeout(Me.current),[]),(0,Y.useEffect)(()=>{me&&!O.find(e=>e.id===me.id)?.collapsed&&he(null)},[O,me]);let Ie=e=>e.groupId?O.find(t=>t.id===e.groupId):void 0,Le=[],L=new Map;for(let n of e){let e=Ie(n);if(!e){Le.push({kind:`tab`,tab:n});continue}let r=L.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},L.set(e.id,r),Le.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Re=e=>(0,$.jsxs)(k_,{$active:e.id===t,$dragging:ue===e.id,$dropTarget:ge===e.id,$dropAfter:F===`after`,$pinned:!!e.pinned,$selected:k?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!cc(t.dataTransfer)||!p_(e)||(t.preventDefault(),Ce.current?.id===e.id))return;Ae(),_e(e.id);let n=window.setTimeout(()=>{i(e.id),Ce.current=null},500);Ce.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Ce.current?.id===e.id||ge===e.id)&&Ae()},onDragEnd:()=>{de(null),Ae()},onDragOver:t=>{if(fe||ue){if(e.id!==ue&&e.groupId!==fe){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(ge!==e.id||F!==r)&&(_e(e.id),ve(r))}t.preventDefault()}else cc(t.dataTransfer)&&p_(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>de(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(fe)A?.(fe,e.id,r),pe(null);else if(ue)s(ue,e.id,r,e.groupId??null);else if(p_(e)&&cc(t.dataTransfer)){let{paths:n,move:r}=lc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}de(null),Ae()},onClick:t=>{re?re(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),te?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Te:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(m_,{tab:e}),!e.pinned&&(0,$.jsx)(A_,{children:e.title}),!e.pinned&&e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(j_,{children:`|`}),(0,$.jsx)(h_,{place:e.partner.place}),(0,$.jsx)(A_,{children:e.partner.title})]}),!e.pinned&&(0,$.jsx)(M_,{"data-shortcut":Ir(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:N(`close_tab`),children:(0,$.jsx)(c_,{})})]},e.id),ze={onDragOver:e=>{(ue||fe)&&e.preventDefault()},onDrop:e=>{(ue||fe)&&(e.preventDefault(),fe?(j?.(fe),pe(null)):ue&&(ie?.(ue),de(null),Ae()))}};return(0,$.jsxs)(g_,{children:[(0,$.jsx)(__,{children:(0,$.jsx)(qt,{size:19})}),(0,$.jsxs)(v_,{children:[le.left&&(0,$.jsx)(O_,{onClick:()=>ke(-180),title:N(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(o_,{})}),(0,$.jsx)(y_,{"data-scrollbar":`none`,onScroll:Oe,onWheel:e=>{let t=we.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:we,children:Le.map(t=>t.kind===`group`?(0,$.jsxs)(b_,{$color:t.group.color,children:[(0,$.jsxs)(x_,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ne(),ee?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ne(),ne?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>pe(null),onDragOver:e=>{(fe&&fe!==t.group.id||ue)&&e.preventDefault()},onDragStart:e=>{pe(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(fe){if(fe===t.group.id)return;n.preventDefault(),o&&A?.(fe,o.id,a),pe(null)}else ue&&!r.some(e=>e.id===ue)&&(n.preventDefault(),o&&s(ue,o.id,a,t.group.id),de(null))},onPointerEnter:e=>I(t.group,e.currentTarget),onPointerLeave:Pe,title:t.group.collapsed?N(`expand_group`):N(`collapse_group`),type:`button`,children:[(0,$.jsx)(S_,{style:{background:t.group.color}}),(0,$.jsx)(C_,{children:t.group.name}),(0,$.jsx)(w_,{children:t.group.count}),(0,$.jsx)(T_,{$collapsed:t.group.collapsed,children:(0,$.jsx)(s_,{})})]}),t.tabs.map(Re)]},`group-${t.group.id}`):Re(t.tab))}),le.right&&(0,$.jsx)(O_,{onClick:()=>ke(180),title:N(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(s_,{})}),(0,$.jsx)(P_,{"data-shortcut":Ir(E.newTab),onClick:o,title:N(`new_tab`),type:`button`,children:(0,$.jsx)(an,{size:13})}),(0,$.jsx)(N_,{...ze})]}),me&&(()=>{let t=O.find(e=>e.id===me.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,Ba.createPortal)((0,$.jsx)(E_,{onPointerEnter:Fe,onPointerLeave:Pe,style:{left:me.left,top:me.top},children:n.map(e=>(0,$.jsxs)(D_,{$drop:xe?.id===e.id?xe.after?`after`:`before`:null,$dragging:ye===e.id,draggable:!0,onClick:()=>{Ne(),i(e.id)},onDragEnd:()=>{be(null),Se(null)},onDragOver:t=>{if(!ye||ye===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(xe?.id!==e.id||xe.after!==r)&&Se({id:e.id,after:r}),Fe()},onDragStart:t=>{be(e.id),t.dataTransfer.effectAllowed=`move`,Fe()},onDrop:n=>{if(!ye||ye===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(ye,e.id,n.clientY>r.top+r.height/2,t.id),be(null),Se(null),Fe()},type:`button`,children:[(0,$.jsx)(m_,{tab:e}),(0,$.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,$.jsx)(F_,{...ce,...ze}),(0,$.jsxs)(I_,{children:[(0,$.jsx)(R_,{$active:b,"data-shortcut":Ir(E.splitView),disabled:!x,onClick:S,title:N(b?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(sn,{size:15})}),(0,$.jsx)(R_,{$active:C,"data-shortcut":Ir(E.detailsPanel),disabled:!w,onClick:T,title:N(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(jt,{size:15})}),(0,$.jsxs)(L_,{$active:v,"data-shortcut":Ir(E.fileTray),onClick:y,title:N(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)(Vt,{size:14}),_>0&&(0,$.jsx)(_h,{children:_>9?`9+`:_})]}),(0,$.jsx)(th,{tabs:e,groups:O,savedGroups:ae,onSelect:e=>i(e),onRestoreGroup:e=>M?.(e),onOpenHistory:e=>oe?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,$.jsx)(Jm,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Ir(E.closedTabsPanel)}),(0,$.jsx)(Rh,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Ir(E.historyPanel)}),(0,$.jsx)(zg,{currentFolder:D,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Ir(E.sharePanel)}),(0,$.jsx)(vh,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Ir(E.statusCenter)}),(0,$.jsx)(je,{...l,disabled:!De,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Ir(E.viewMenu)}),(0,$.jsx)(z_,{onClick:se.minimize,title:N(`minimize`),type:`button`,children:(0,$.jsx)(l_,{})}),(0,$.jsx)(z_,{onClick:se.toggleMaximize,title:se.maximized?N(`restore`):N(`maximize`),type:`button`,children:se.maximized?(0,$.jsx)(d_,{}):(0,$.jsx)(u_,{})}),(0,$.jsx)(B_,{onClick:se.close,title:N(`close`),type:`button`,children:(0,$.jsx)(c_,{})})]})]})}function p_(e){return e.kind===`files`&&(!t(e.path)||k(e.path))}function m_({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(Ke,{size:13});case`settings`:return(0,$.jsx)(Jt,{size:13});case`recycle`:return(0,$.jsx)(ot,{size:13});default:return e.archive?(0,$.jsx)(Ht,{size:13}):(0,$.jsx)(h_,{place:e.place})}}function h_({place:e}){return e?(0,$.jsx)(as,{place:e,size:13}):(0,$.jsx)(_t,{size:13})}var g_=W.header`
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
`,__=W.span`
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
`,v_=W.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,y_=W.div`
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
`,b_=W.div`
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
`,x_=W.button`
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
`,S_=W.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,C_=W.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,w_=W.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,T_=W.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,E_=W.div`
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
    ${Zt}
`,D_=W.button`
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
`,O_=W.button`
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
`,k_=W.button`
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
`,A_=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,j_=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,M_=W.span`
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
`,N_=W.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,P_=W.button`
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
`,F_=W.div`
    flex: 1;
    min-width: 28px;
`,I_=W.div`
    display: flex;
    flex-shrink: 0;
`,L_=W.button`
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
`,R_=W.button`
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
`,z_=W.button`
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
`,B_=W(z_)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function V_(){let[e,t]=(0,Y.useState)(null),n=(0,Y.useRef)(null),r=(0,Y.useRef)(void 0);return(0,Y.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,Ba.createPortal)((0,$.jsx)(H_,{tooltip:e}),document.body):null}function H_({tooltip:e}){let t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,Y.useState)(()=>e.bottom+6);return(0,Y.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(U_,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(W_,{children:e.text}),e.shortcut&&(0,$.jsx)(G_,{children:e.shortcut})]})}var U_=W.div`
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
    ${Wt}
`,W_=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,G_=W.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,K_=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function q_(e){return`"${e.replaceAll(`"`,``)}"`}function J_(e){let t=document.documentElement.style;for(let n of K_){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${q_(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Y_(){return H.available?(await H.request(`app.fonts`)).fonts??[]:[]}var X_=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],Z_=`yafm.recycle.columns`,Q_=`yafm.recycle.preview`,$_=`yafm.recycle.mode`,ev=`yafm.recycle.gridSize`,tv=`yafm.recycle.iconSize`;function nv(){let e=di(Z_),t=X_.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function rv(e){ai(Z_,e)}function iv(){return di(Q_)??!0}function av(e){ai(Q_,e)}function ov(){return di($_)===`grid`?`grid`:`list`}function sv(e){ai($_,e)}function cv(){return si(ev,148)}function lv(e){ui(ev,e)}function uv(){return si(tv,18)}function dv(e){ui(tv,e)}function fv({deviceName:e,code:t,onAccept:n,onReject:r}){let i=V(),a=(0,Y.useRef)(null);return Va({onCancel:r,onConfirm:n,initialFocus:a}),(0,Ba.createPortal)((0,$.jsx)(wi,{$zIndex:4500,children:(0,$.jsxs)(pv,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(mv,{children:[(0,$.jsx)(pt,{size:15}),i(`pair_for_sharing`)]}),(0,$.jsx)(hv,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,$.jsx)(gv,{children:t}),(0,$.jsx)(_v,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(vv,{children:[(0,$.jsx)(P,{onClick:r,type:`button`,children:i(`reject`)}),(0,$.jsx)(yv,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var pv=W(Ci)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,mv=W(Si)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,hv=W.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,gv=W.div`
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
`,_v=W.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,vv=W(Ti)`
    margin-top: 4px;
`,yv=W(ee)`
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
`,bv=new Map;function xv(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Sv(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Cv(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=xv(e,t);if(r.length===0)return;let i=bv.get(n);i||(i=new Map,bv.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function wv(e){bv.delete(e)}function Tv(e,t){let n=bv.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Sv(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Ev=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function Dv(e){return e?e instanceof HTMLInputElement?!Ev.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function Ov(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(Dv(t))return t;return null}function kv(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function Av(e){e.focus(),document.execCommand(`delete`)}function jv(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function Mv(){let e=V(),[t,n]=(0,Y.useState)(null);if((0,Y.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=Ov(e.target)??Ov(document.activeElement),r=t?kv(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,$.jsx)(at,{size:14}),disabled:!t.cuttable,onSelect:()=>{hi(t.text),r&&Av(r)}},{label:e(`copy`),icon:(0,$.jsx)(z,{size:14}),disabled:!i,onSelect:()=>void hi(t.text)},{label:e(`paste`),icon:(0,$.jsx)(Ft,{size:14}),onSelect:()=>void Vi().then(e=>{r&&e&&jv(r,e)})}]:[{label:e(`copy`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>void hi(t.text)}];return(0,$.jsx)(bi,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var Nv=W.button`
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
`,Pv=W.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Fv=`modulepreload`,Iv=function(e){return`/`+e},Lv={},Rv=function(e){return e.pathname.endsWith(`.css`)},zv=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Bv=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Iv(t,n);let r=s(t),i=Rv(r);return zv(Lv,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Fv,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Vv=(0,Y.lazy)(()=>Bv(()=>import(`./OverviewView-NWNidrZJ.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),Hv=(0,Y.lazy)(()=>Bv(()=>import(`./SettingsView-KKy2jlCb.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),Uv=(0,Y.lazy)(()=>Bv(()=>import(`./GalleryView-DYkQiwjo.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),Wv=(0,Y.lazy)(()=>Bv(()=>import(`./RecycleView-89CFHjdR.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,8,6,5]))),Gv=(0,Y.lazy)(()=>Bv(()=>import(`./HistoryView-CvipR2GH.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),Kv=0,qv=new Set;function Jv(e){qv.add(e),H.send({type:`app.navigate.done`,payload:{path:e}})}var Yv=20,Xv=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],Zv=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function Qv(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var $v=4e3,ey=2e4,ty=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function ny(e){return e.history[e.index]??Od(`home`)}function ry(e){return kd(ny(e))??`files`}function iy(e){let t=ny(e);return kd(t)?``:e.listing?.path||t}function ay(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||ry(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function oy(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function sy(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Mn().iconSize,gridSize:e.view?.gridSize||t.gridSize||Mn().gridSize,sort:e.view?.sort??Mn().sort,sortDescending:e.view?.sortDescending??Mn().sortDescending,columns:t.columns??Mn().columns??[]}}function cy(e=Od(`home`)){return Kv+=1,{id:`tab-${Kv}`,listing:null,loading:!kd(e),error:null,history:[e],index:0,fresh:!0,view:null}}function ly(e){let t=pe(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function uy(e){return t(e)?In(e):void 0}function dy(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return ne(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:j(n)})}function fy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function py(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function my(){let e=V(),[n,i]=(0,Y.useState)(()=>[cy()]),[o,s]=(0,Y.useState)(()=>n[0].id),[c,l]=(0,Y.useState)(()=>new Set([n[0].id])),u=(0,Y.useRef)(n[0].id),[f,g]=(0,Y.useState)([]),[v,y]=(0,Y.useState)([]),[b,x]=(0,Y.useState)(null),[S,C]=(0,Y.useState)(null),[w,T]=(0,Y.useState)(null),[E,D]=(0,Y.useState)(()=>{let e=si(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[O,ee]=(0,Y.useState)([]),[te,re]=(0,Y.useState)([]),[A,ie]=(0,Y.useState)(null),[j,ae]=(0,Y.useState)(null),[M,oe]=(0,Y.useState)(null),N=qe(),se=ir(),[ce,le]=(0,Y.useState)(null);(0,Y.useEffect)(()=>(br(e=>le(e)),()=>br(null)),[]),(0,Y.useEffect)(()=>{if(!ce)return;let t=null,n=!0;return Xi(ce.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:Zi(e)},()=>void 0),()=>{n=!1,Zi(t)}},[ce]);let[P,ue]=(0,Y.useState)(fi),[fe,me]=(0,Y.useState)(0),[he,ge]=(0,Y.useState)(0),[_e,ve]=(0,Y.useState)(0),[ye,be]=(0,Y.useState)(null),xe=(0,Y.useRef)(0),[Se,Ce]=(0,Y.useState)(fi),[Te,Ee]=(0,Y.useState)(0),[De,Oe]=(0,Y.useState)(0),[ke,je]=(0,Y.useState)(0),[Me,Ne]=(0,Y.useState)(0),Pe=(0,Y.useRef)(Me);Pe.current=Me;let[Fe,I]=(0,Y.useState)([]),[Ie,Le]=(0,Y.useState)(10),[L,Re]=(0,Y.useState)(null),Be=yt(Ae(L?.themeMode)),Ve=(0,Y.useMemo)(()=>(L?.favorites??[]).map(e=>d(e.path)),[L?.favorites]),[He,Ue]=(0,Y.useState)(0),[R,Ke]=(0,Y.useState)(()=>Kr()),[Je,Ye]=(0,Y.useState)(0),[Xe,Ze]=(0,Y.useState)(0),[Qe,$e]=(0,Y.useState)(0),[et,tt]=(0,Y.useState)(!0),[nt,rt]=(0,Y.useState)(()=>{let e=si(`yafm.preview.width`,320);return e>=220?e:320}),[B,it]=(0,Y.useState)(null),[at,st]=(0,Y.useState)(null),[ct,lt]=(0,Y.useState)({kind:null,info:null}),[ut,ft]=(0,Y.useState)(`primary`),[pt,ht]=(0,Y.useState)(null),[gt,_t]=(0,Y.useState)(null),[bt,Ct]=(0,Y.useState)(null),[wt,Tt]=(0,Y.useState)(null),[Dt,Ot]=(0,Y.useState)(null),[At,jt]=(0,Y.useState)({primary:0,secondary:0}),[Mt,Nt]=(0,Y.useState)({primary:null,secondary:null}),[Pt,Ft]=(0,Y.useState)(null),[zt,U]=(0,Y.useState)([]),[Wt,Gt]=(0,Y.useState)({}),[qt,W]=(0,Y.useState)(!1),[Yt,Xt]=(0,Y.useState)(null),Zt=(0,Y.useRef)(null),[Qt,$t]=(0,Y.useState)(null),[tn,nn]=(0,Y.useState)(null),sn=(0,Y.useRef)([]),hn=(0,Y.useRef)([]),[_n,vn]=(0,Y.useState)([]),[bn,Tn]=(0,Y.useState)([]),[On,jn]=(0,Y.useState)(!1),[Nn,Rn]=(0,Y.useState)(nv),[zn,Hn]=(0,Y.useState)(iv),[Un,Gn]=(0,Y.useState)(ov),[Qn,$n]=(0,Y.useState)(cv),[er,nr]=(0,Y.useState)(uv),rr=(0,Y.useCallback)(e=>{Rn(e),rv(e)},[]),ar=(0,Y.useCallback)(e=>{Hn(e),av(e)},[]),or=(0,Y.useCallback)(e=>{e.mode&&(Gn(e.mode),sv(e.mode)),e.gridSize!==void 0&&($n(e.gridSize),lv(e.gridSize)),e.iconSize!==void 0&&(nr(e.iconSize),dv(e.iconSize))},[]),cr=(0,Y.useMemo)(()=>On?new Set(bn.map(e=>e.path)):new Set,[bn,On]),[G,lr]=(0,Y.useState)(!1),[ur,dr]=(0,Y.useState)([]),[pr,mr]=(0,Y.useState)(null),hr=(0,Y.useRef)(0),[gr,vr]=(0,Y.useState)(()=>{let e=di(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?oy({x:e.x,y:e.y}):oy({x:Math.max(20,window.innerWidth-340),y:110})}),yr=(0,Y.useCallback)(()=>{vr(e=>oy(e)),lr(!0)},[]),K=n.find(e=>e.id===o)??n[0],q=ry(K),Or=ny(K),kr=iy(K),Ar=q===`files`?K.listing?.parent??_(kr):null,Nr=K.splitWith?n.find(e=>e.id===K.splitWith):void 0,Pr=q===`files`&&Nr!==void 0,Rr=Nr?iy(Nr):``,Br=Nr?Nr.listing?.parent??_(Rr):null,Vr=Pr&&Nr&&ut===`secondary`?Nr:K,Hr=L?.defaultView??Mn(),Ur=sy(Vr,Hr);(0,Y.useEffect)(()=>{F(L?.accentColor,L?.secondaryColor,Be)},[L?.accentColor,L?.secondaryColor,Be]),(0,Y.useEffect)(()=>{J_(L?.fonts)},[L?.fonts]),(0,Y.useEffect)(()=>{ze(L?.timeFormat,L?.timeFormatPattern),de(L?.relativeTime,L?.relativeTimeWindowMinutes)},[L?.timeFormat,L?.timeFormatPattern,L?.relativeTime,L?.relativeTimeWindowMinutes]),(0,Y.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!L?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[L?.backgroundSource]),(0,Y.useEffect)(()=>(Vn(e=>new Promise(t=>{mr({id:++hr.current,prompt:e,resolve:t})})),()=>Vn(null)),[]),(0,Y.useEffect)(()=>{ft(`primary`)},[o]),(0,Y.useEffect)(()=>{Ce(fi),Oe(0),je(0)},[q]),(0,Y.useEffect)(()=>{Oe(0)},[Se.query,Se.matchCase,Se.regex]),(0,Y.useEffect)(()=>{Oe(e=>ke===0?0:Math.min(e,ke-1))},[ke]);let Xr=Ur.columns.includes(`linkCount`),Zr=(0,Y.useMemo)(()=>{let e={},t=Wr(L),n={};for(let[e,t]of Object.entries(L?.placeNames??{}))n[d(e)]=t;for(let t of O)e[d(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=d(t),i=O.find(e=>d(e.path)===r);e[r]={name:n[r]??i?.name??(pe(t)||t),path:t,kind:`folder`,icon:i?.icon??L?.placeIcons?.[t]??null}}return e},[O,L]),$r=Cd(),ei=(0,Y.useMemo)(()=>({places:Zr,useIcons:L?.systemIcons===!1}),[Zr,L?.systemIcons]),ti=L?.defaultView?.showImages??Mn().showImages,ri=L?.defaultView?.imageStripHeight??Mn().imageStripHeight,ii=q===`home`?(0,$.jsx)(kt,{size:13}):q===`settings`?(0,$.jsx)(Jt,{size:13}):q===`recycle`?(0,$.jsx)(ot,{size:13}):q===`gallery`?(0,$.jsx)(en,{size:13}):q===`history`?(0,$.jsx)(mt,{size:13}):void 0,oi=P.open&&P.query.length>0,li=(0,Y.useDeferredValue)(P),pi=(0,Y.useMemo)(()=>oi&&Vr.listing?Vr.listing.entries.filter(e=>ci(e.isDirectory?aa(ei,e.fullPath,e.name):e.name,li)).map(e=>e.fullPath):[],[oi,li,Vr.listing,ei]);(0,Y.useEffect)(()=>{me(0)},[P.query,P.matchCase,P.regex,Vr.listing?.path]);let mi=pi.length===0?-1:Math.min(fe,pi.length-1);(0,Y.useEffect)(()=>{l(e=>e.has(o)?e:new Set([o]))},[o]);let hi=(0,Y.useRef)(null),gi=(0,Y.useRef)(Vr.id);gi.current=Vr.id;let _i=Vr.id,vi=ny(Vr);(0,Y.useEffect)(()=>{let e=hi.current;if(!e)return;let t=t=>Cv(e,t.target,gi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let yi=(0,Y.useRef)(null);(0,Y.useEffect)(()=>{let e=yi.current;yi.current={id:_i,location:vi},e&&e.id===_i&&e.location!==vi&&wv(_i)},[_i,vi]),(0,Y.useEffect)(()=>{let e=hi.current;if(e)return Tv(e,_i)},[_i,vi]);let xi=(0,Y.useCallback)(()=>{ue(e=>({...e,open:!1,query:``})),me(0)},[]),Si=(0,Y.useCallback)(()=>{ue(e=>({...e,open:!0})),ge(e=>e+1)},[]),Ci=(0,Y.useCallback)(()=>{Ce(e=>({...e,open:!0})),Ee(e=>e+1)},[]),wi=(0,Y.useCallback)(()=>{Ce(fi),Oe(0),je(0)},[]),Ti=(0,Y.useCallback)(e=>{Oe(t=>ke===0?0:(Math.min(t,ke-1)+e+ke)%ke)},[ke]),Ei=(0,Y.useCallback)(e=>{ue(t=>({...t,open:!0,query:t.open?t.query+e:e})),ge(e=>e+1)},[]),Di=(0,Y.useCallback)(e=>{me(t=>pi.length===0?0:(Math.min(t,pi.length-1)+e+pi.length)%pi.length)},[pi.length]),X=(0,Y.useRef)({tabs:n,activeId:o,activePane:ut});X.current={tabs:n,activeId:o,activePane:ut};let Ai=(0,Y.useRef)(L);Ai.current=L;let ji=(0,Y.useRef)(!1),Mi=(0,Y.useRef)([]),Z=(0,Y.useCallback)((e,t)=>{i(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Ni=(0,Y.useRef)(new Map),Pi=(0,Y.useCallback)(e=>{let t=(Ni.current.get(e)??0)+1;return Ni.current.set(e,t),()=>Ni.current.get(e)===t},[]),Ii=(0,Y.useRef)(new Map),Li=(0,Y.useRef)(new Map),Ri=(0,Y.useRef)(new Map),zi=(0,Y.useCallback)((e,t)=>{let n=Ri.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Bi=(0,Y.useCallback)(e=>{let t=Ii.current.get(e.path),n=Li.current.get(e.path),r=zi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[zi]),Vi=(0,Y.useCallback)((e,t)=>{H.available&&t&&e===ay(X.current)&&H.send({type:`fs.focus`,payload:{path:t}})},[]),Hi=(0,Y.useCallback)(async(e,t,n)=>{if(!(t&&h(t)))try{let r=(await Bn(t,Xr)).listing;if(!n()||!r)return;Z(e,e=>e.loading?{listing:Bi({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[Xr,Z,Bi]),Q=(0,Y.useCallback)(async(e,t,n=!1)=>{let i=Pi(e);xi(),Vi(e,t);let o=!n||!X.current.tabs.find(t=>t.id===e)?.listing,s=!n&&t!==void 0;Z(e,e=>{if(!s)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let i=e.history[e.index],a=i!==void 0&&r(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{o&&Hi(e,t,i);let r=t&&h(t)?await ni(t,n?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await An(t,!0,Xr,Pe.current,t?uy(t):void 0,e,n);if(!i())return;if(r.unchanged){Z(e,()=>({loading:!1}));return}Z(e,e=>({listing:Bi(r),view:r.view??null,loading:!1,fresh:!1,history:s?e.history.map((t,n)=>n===e.index?r.path:t):e.history,index:e.index})),!n&&!h(r.path)&&Yn(r.path).then(()=>Ue(e=>e+1))}catch(r){if(!i())return;let o=X.current.tabs.find(t=>t.id===e),s=t&&t.length>0?t:o?iy(o):``,c=_(s),l=a(r);if(s&&qn(l)){let r=We(s),a=await ba(r,!!In(r));if(a){kn(r,a),i()&&Q(e,t,n);return}}Z(e,e=>({listing:{path:s,parent:c,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:l,...n?{}:{history:[...e.history.slice(0,e.index+1),s],index:e.index+1}}))}},[Pi,Xr,Z,Vi,xi,Hi,Bi]),Ui=(0,Y.useRef)(new Set),Wi=(0,Y.useRef)(new Set),Gi=(0,Y.useCallback)((e,t,n)=>Wi.current.has(e)?ki(t,n):t,[]),Ki=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||ry(t)!==`files`||!n)return;let i=n.entries.length;if(i<=0||i>=(n.total??0)||ea.current.has(e))return;let a=`${e}|${n.path}|${i}`;if(Ui.current.add(a))try{let a=await wn(n.path,i,n.view?.sort??`name`,n.view?.sortDescending??!1);Z(e,o=>{let s=o.listing;if(!s||!r(s.path,n.path)||s.entries.length!==i||s.view?.sort!==n.view?.sort)return{};let c=[...s.entries,...zi(s.path,a.entries)],l=a.total,u=Gi(e,c,sy(t,Hr));return l>0&&u.length>=l&&Wi.current.delete(e),{listing:{...s,entries:u,total:l}}})}catch{}finally{Ui.current.delete(a)}},[zi,Z,Gi,Hr]),ea=(0,Y.useRef)(new Set),ta=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&ry(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&ea.current.add(e))try{let t=[],i=n.entries.length,a=n.total??0;for(;i<a;){let e=await wn(n.path,i,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min($v,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(zi(n.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Z(e,i=>{let o=i.listing;return!o||!r(o.path,n.path)||o.entries.length!==n.entries.length?{}:(Wi.current.delete(e),{listing:{...o,entries:[...o.entries,...t.flat()],total:a}})})}catch{}finally{ea.current.delete(e)}},[zi,Z]),ra=(0,Y.useCallback)(async e=>{await ta(e)},[ta]),oa=Vr.id,sa=ry(Vr),ca=Vr.listing?.entries.length??0,la=Vr.listing?.total??0;(0,Y.useEffect)(()=>{P.open&&P.query.length!==0&&(sa!==`files`||ca>=la||ta(oa))},[P.open,P.query,oa,sa,ca,la,ta]),(0,Y.useEffect)(()=>{if(Ur.mode!==`grid`||sa!==`files`||ca>=la||la>ey||h(Vr.listing?.path??``))return;let e=window.setTimeout(()=>void ta(oa),300);return()=>window.clearTimeout(e)},[Ur.mode,oa,sa,ca,la,ta,Vr.listing?.path]);let ua=(0,Y.useCallback)((e,t)=>{let n=Ad(t);n&&(kd(n)?(xi(),Pi(e),Z(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[Pi,Q,Z,xi]),da=(0,Y.useCallback)(async(e,t,n)=>{if(xi(),kd(t)){Pi(e),Z(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Pi(e);Vi(e,t),Z(e,()=>({index:n,listing:null,loading:!0,error:null}));try{h(t)||Hi(e,t,r);let n=h(t)?await ni(t):await An(t,!0,Xr,Pe.current,uy(t),e);if(!r())return;Z(e,()=>({listing:Bi(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let o=a(i);if(qn(o)){let i=We(t),a=await ba(i,!!In(i));if(a){kn(i,a),r()&&da(e,t,n);return}}Z(e,()=>({listing:{path:t,parent:_(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:a(i)}))}},[Pi,Xr,Z,Vi,xi,Hi,Bi]),fa=(0,Y.useCallback)((e,t=!0,n=!0)=>{let{tabs:r,activeId:a}=X.current,o=(n?r.find(e=>e.id===a&&!e.hidden):void 0)?.group,c={...cy(e??Od(`home`)),group:o};return i(e=>{if(!o||!e.some(e=>e.group===o))return[...e,c];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&s(c.id),e&&!kd(e)&&Q(c.id,e),c.id},[Q]),pa=(0,Y.useCallback)(e=>{for(let t of X.current.tabs)ry(t)===`files`&&r(iy(t),e)&&Q(t.id,e,!0)},[Q]),ma=(0,Y.useCallback)((e,t)=>{let n=pe(t);for(let i of X.current.tabs)i.listing?.entries.some(t=>r(t.fullPath,e))&&Z(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>r(i.fullPath,e)?{...i,name:n,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Z]),ha=(0,Y.useRef)([]);(0,Y.useEffect)(()=>{let e=new Set;for(let r of n){let n=r.listing?.path??r.history[r.index]??``;n&&t(n)&&e.add(d(We(n)))}let r=ha.current.filter(t=>!e.has(t));ha.current=[...e],r.length>0&&pn(r)},[n]);let ga=(0,Y.useCallback)((e,t=!1)=>{t?fa(Od(e)):ua(X.current.activeId,Od(e))},[fa,ua]),_a=(0,Y.useCallback)(()=>{let e=Zt.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),ya=(0,Y.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=new Set(e);for(let e of t)r.has(e.id)&&e.splitWith&&r.add(e.splitWith);let a=t.filter(e=>r.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,hn.current.push(ny(e)),hn.current.length>Yv&&hn.current.shift());o&&vn([...hn.current]);let c=t.filter(e=>!r.has(e.id));if(c.length===0){let e=cy();i([e]),s(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);i(c),r.has(n)&&s(c[Math.min(l,c.length-1)].id)},[]),xa=(0,Y.useCallback)(e=>ya([e]),[ya]),Sa=(0,Y.useCallback)(()=>{let e=hn.current.pop();if(!e)return;vn([...hn.current]);let t={...cy(e),fresh:!1};i(e=>[...e,t]),s(t.id),ry(t)===`files`&&Q(t.id,iy(t))},[Q]),Ca=(0,Y.useCallback)(e=>{let t=hn.current,n=t[e];if(!n)return;t.splice(e,1),vn([...t]);let r={...cy(n),fresh:!1};i(e=>[...e,r]),s(r.id),ry(r)===`files`&&Q(r.id,iy(r))},[Q]),wa=(0,Y.useCallback)(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let n={...cy(ny(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};i(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),s(n.id),ry(n)===`files`&&Q(n.id,iy(n),!0)},[Q]),Ta=(e,t)=>{if(t.ctrlKey||t.metaKey)l(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),u.current=e;else{if(t.shiftKey&&u.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(u.current),r=t.indexOf(e);if(n>=0&&r>=0){l(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),s(e);return}}l(new Set([e])),u.current=e,s(e)}},Ea=(0,Y.useCallback)((e,t)=>{i(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Da=(t,n)=>{let r={id:Qv(),name:t.trim()||e(`group`),color:n??Xv[f.length%Xv.length],collapsed:!1};return g(e=>[...e,r]),r},Oa=(e,t)=>{i(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},ka=(e,t)=>g(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Aa=(e,t)=>g(n=>n.map(n=>n.id===e?{...n,color:t}:n)),ja=e=>{g(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ma=e=>{g(t=>t.filter(t=>t.id!==e)),i(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Na=e=>{let t=X.current.tabs.filter(t=>t.group===e);g(t=>t.filter(t=>t.id!==e)),t.length>0&&ya(t.map(e=>e.id))},Pa=e=>{let t=f.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let r={id:Qv(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...cy(ny(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:r.id}));g(e=>[...e,r]),i(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),s(a[0].id);for(let e of a)ry(e)===`files`&&Q(e.id,iy(e),!0)},Fa=e=>{let t=f.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(y(e=>[...e,{name:t.name,color:t.color,tabs:n.map(ny)}]),g(t=>t.filter(t=>t.id!==e)),ya(n.map(e=>e.id)))},Ia=e=>{let t=v[e];if(!t)return;let n={id:Qv(),name:t.name,color:t.color,collapsed:!1},r=t.tabs.map(e=>({...cy(e),fresh:!1,group:n.id}));if(r.length!==0){g(e=>[...e,n]),i(e=>[...e,...r]),y(t=>t.filter((t,n)=>n!==e)),s(r[0].id);for(let e of r){if(ry(e)!==`files`)continue;let t=iy(e);Q(e.id,t,!0),kd(t)||Yn(t).then(()=>Ue(e=>e+1))}}},Ra=(e,t)=>{if(!v[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(ny);r.length!==0&&(y(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),ya(t))},za=e=>{let t={...cy(),group:e};i(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),g(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),s(t.id)},Ba=(e,t,n=!1)=>{i(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Va=e=>{i(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},Ha=e=>{i(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Ua=(e,t)=>{let n=S;C(null),n&&(n.kind===`rename-group`?ka(n.group,e):Oa(n.tabs,Da(e,t).id))},Wa=t=>{let r=n.filter(e=>!e.hidden),i=r.find(e=>e.id===t);if(!i)return[];let a=r.filter(e=>c.has(e.id)).map(e=>e.id),o=a.includes(t)&&a.length>1?a:[t],s=o.length>1,l=o.every(e=>r.find(t=>t.id===e)?.pinned),u=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>C({kind:`new-group`,tabs:o})},...f.map(e=>({label:e.name,icon:(0,$.jsx)(_y,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Oa(o,e.id)}))];u.length>0&&d.push({label:e(`remove_from_group`),icon:(0,$.jsx)(Bt,{size:14}),separatorBefore:!0,onSelect:()=>Oa(o,null)}),v.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,$.jsx)(vy,{$color:t.color}),onSelect:()=>Ra(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let p=[];return s||p.push({label:e(`duplicate`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>wa(i.id)}),p.push({label:s?`${e(l?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,$.jsx)(Lt,{size:14}),onSelect:()=>Ea(o,!l)}),p.push({label:e(`group`),icon:(0,$.jsx)(Vt,{size:16}),children:d,onSelect:()=>void 0}),p.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,$.jsx)(Bt,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)xa(e)}}),p},Ga=(e,t,n)=>{c.has(e)||(l(new Set([e])),u.current=e),x({x:t,y:n,tab:e})},Ka=t=>{let n=f.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>za(n.id)},{label:e(`duplicate_group`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>Pa(n.id)},{label:e(`save_group`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>Fa(n.id)},{label:e(`rename_group`),icon:(0,$.jsx)(Ut,{size:14}),separatorBefore:!0,onSelect:()=>C({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,$.jsx)(on,{size:12}),onSelect:()=>ja(n.id)},{label:e(`color`),icon:(0,$.jsx)(rn,{size:16}),children:Xv.map((t,r)=>({label:e(Zv[r]),icon:(0,$.jsx)(_y,{style:{background:t}}),checked:n.color===t,onSelect:()=>Aa(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,$.jsx)(Bt,{size:14}),separatorBefore:!0,onSelect:()=>Ma(n.id)},{label:e(`delete_group`),icon:(0,$.jsx)(ot,{size:14}),danger:!0,onSelect:()=>Na(n.id)}]:[]},Ja=(0,Y.useCallback)((e,t=!1)=>{t?fa(e):ua(ay(X.current),e??Od(`home`))},[ua,fa]),Ya=(0,Y.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;s(r[i].id)},[]),Xa=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||ry(n)!==`files`)return;let r=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(r){i(e=>e.filter(e=>e.id!==r.id)),Z(t,()=>({splitWith:void 0})),ft(`primary`);return}let a=iy(n),o={...cy(a),hidden:!0};i(e=>[...e,o]),Z(t,()=>({splitWith:o.id})),Q(o.id,a),ft(`primary`)},[Q,Z]),Za=(0,Y.useCallback)(e=>{rt(e),ui(`yafm.preview.width`,e)},[]),Qa=(0,Y.useCallback)((e,t,n)=>lt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),$a=(0,Y.useCallback)((e,t)=>Qa(`gallery`,e,t),[Qa]),eo=(0,Y.useCallback)((e,t)=>Qa(`recycle`,e,t),[Qa]),to=(0,Y.useCallback)(e=>nn({tabId:o,kind:q,text:e}),[o,q]),no=Pr?ut===`secondary`?at??B:B??at:B,ro=Pr&&ut===`secondary`?At.secondary:At.primary,io=q===`files`?no:ct.kind===q?ct.info:null,ao=q===`files`?ro>1?ne(e,ro,`k_1_item_selected`,`count_items_selected`):void 0:ct.kind===q?ct.note:void 0,oo=(0,Y.useMemo)(()=>q===`files`&&K.listing?dy(e,K.listing):tn?.tabId===o&&tn.kind===q?tn.text:``,[q,K.listing,o,e,tn]),so=q===`files`?K.listing?.git??null:null,lo=(0,Y.useRef)(null),uo=e=>{e.preventDefault();let t=lo.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);D(r),ui(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},fo=(e,t,n)=>{t&&ht({x:e.clientX,y:e.clientY,directory:t,refresh:n})},po=(0,Y.useCallback)((e,t)=>{jt(n=>n[e]===t?n:{...n,[e]:t})},[]),mo=(0,Y.useCallback)(e=>po(`primary`,e),[po]),ho=(0,Y.useCallback)(e=>po(`secondary`,e),[po]);(0,Y.useEffect)(()=>{q!==`files`&&jt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[q]);let go=(e,t)=>{At[e]!==0&&Nt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},_o=async(e,t=!1)=>{let n=pt;if(ht(null),!n)return;let r=e===null?await _r(n.directory,t):await Sr(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;xi(),Ft(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},vo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===ay(X.current));t&&t.index>0&&da(t.id,t.history[t.index-1],t.index-1)},[da]),yo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===ay(X.current));t&&t.index<t.history.length-1&&da(t.id,t.history[t.index+1],t.index+1)},[da]),bo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===ay(X.current));t&&ry(t)===`files`&&t.listing?.parent&&Ja(t.listing.parent)},[Ja]),xo=(0,Y.useRef)(null),So=(0,Y.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),Co=(0,Y.useCallback)(e=>{e.length!==0&&(dr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),yr())},[yr]),wo=(0,Y.useCallback)(async e=>{let t=await xr(e);t.length!==0&&Co(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Co]),To=(0,Y.useCallback)(e=>{let t=new Set(e);dr(e=>e.filter(e=>!t.has(e.path)))},[]),Eo=(0,Y.useCallback)(async e=>{let t=Ai.current;if(!t)return;let n=await xr(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>d(e.path))),i=n.filter(e=>!r.has(d(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Re(a),await xn(a),Ye(e=>e+1)},[]),Do=(0,Y.useCallback)(async e=>{let t=Ai.current;if(!t)return;let n=new Set(e.map(d)),r=(t.favorites??[]).filter(e=>!n.has(d(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Re(i),await xn(i),Ye(e=>e+1)},[]),Oo=(0,Y.useCallback)(()=>dr([]),[]),ko=(0,Y.useRef)(-1),Ao=(0,Y.useCallback)(e=>{Tn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),jn(e.move),e.entries.length>0&&yr()},[yr]),jo=(0,Y.useCallback)(async()=>{if(H.available)try{let e=await Er();ko.current=e.sequence,Ao(e)}catch{}},[Ao]),Mo=(0,Y.useCallback)(async e=>{e.length!==0&&await Tr(e,!1)&&await jo()},[jo]),No=(0,Y.useRef)(ur);No.current=ur;let Po=(0,Y.useRef)(G);Po.current=G;let Io=(0,Y.useRef)(!1);(0,Y.useEffect)(()=>{let e=L?.trayAutoShow??mn().trayAutoShow,t=t=>{e&&cc(t)&&(Po.current||(Io.current=!0),yr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Io.current&&window.setTimeout(()=>{Io.current&&No.current.length===0&&lr(!1),Io.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[yr,L?.trayAutoShow]),(0,Y.useEffect)(()=>{let e=()=>vr(e=>oy(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Lo=(0,Y.useCallback)(async()=>{let e=No.current;if(e.length>0){let t=await xr(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));dr(e=>e.filter(e=>n.has(e.path)))}await jo()},[jo]),Ro=(0,Y.useCallback)(()=>{Lo(),$e(e=>e+1),So()},[Lo,So]),zo=(0,Y.useCallback)(e=>{let t=oy(e);vr(t),ai(`yafm.tray.position`,t)},[]),Bo=(0,Y.useCallback)(()=>{Io.current=!1,G?lr(!1):yr()},[yr,G]),Vo=(0,Y.useCallback)(async(t,n,i)=>{let a=await tr(t,n,i);if(a.cancelled)return;if(!a.ok){va(a.error??e(`the_files_could_not_be_transferred`));return}i&&To(t),$e(e=>e+1),So(),jo();let{tabs:o,activeId:s,activePane:c}=X.current,l=o.find(e=>e.id===ay({tabs:o,activeId:s,activePane:c}));l&&a.created.length>0&&r(iy(l),n)&&(xe.current+=1,be({directory:n,paths:a.created,token:xe.current}))},[So,jo,To]);(0,Y.useEffect)(()=>{if(!H.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await qi(),t=n&&e.some(e=>{let t=sn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});sn.current=e,U(e),t&&W(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),H.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let Ho=(0,Y.useCallback)(()=>{Ji().then(()=>qi().then(e=>{sn.current=e,U(e)},()=>void 0))},[]),Uo=(0,Y.useCallback)(e=>{Yi(e)},[]);(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>{Qi().then(Gt,()=>void 0)};return e(),Fi(`fs.busy.changed`,t=>{t?.entries?Gt($i(t.entries)):e()})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Er();if(!e||t.sequence===ko.current)return;ko.current=t.sequence,Ao(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Ao]);let Wo=(0,Y.useCallback)(async e=>{let t=e?await sr():await fr();t.ok?($e(e=>e+1),So()):t.error&&!t.error.startsWith(`Nothing to`)&&va(t.error)},[So]),Go=(0,Y.useRef)(Xr);(0,Y.useEffect)(()=>{Go.current!==Xr&&(Go.current=Xr,So())},[Xr,So]);let Ko=(0,Y.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||ry(r)!==`files`)return;let i=iy(r),a=Ai.current?.defaultView??Mn(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Mn().iconSize,gridSize:r.view?.gridSize||a.gridSize||Mn().gridSize,sort:r.view?.sort??Mn().sort,sortDescending:r.view?.sortDescending??Mn().sortDescending,...t};Z(e,()=>({view:o})),xo.current!==null&&window.clearTimeout(xo.current),xo.current=window.setTimeout(()=>{xo.current=null,Pn(i,o)},250)},[Z]),qo=(0,Y.useCallback)(e=>{Ko(ay(X.current),e)},[Ko]),Jo=(0,Y.useCallback)(e=>{let t=Ai.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Mn(),columns:e}};Re(n),xn(n)},[]),Yo=(0,Y.useCallback)(e=>{let t=Ai.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Mn(),showImages:e}};Re(n),xn(n)},[]),Xo=(0,Y.useCallback)(e=>{let t=Ai.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Mn(),imageStripHeight:e}};Re(n),xn(n)},[]),Zo=(0,Y.useCallback)(e=>{let t=Ai.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??Mn(),gridSize:e.gridSize}};Re(n),xn(n)},[]),Qo=(0,Y.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||ry(i)!==`files`||!i.listing)return;let a=iy(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Z(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),dn(a,t,n,r)},[Z]),$o=(0,Y.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=sy(n,Ai.current?.defaultView??Mn());Ko(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,iy(n),!0)},[Ko,Q]),es=(0,Y.useCallback)((e,t,n=!1,r)=>{i(i=>{let a=i.findIndex(t=>t.id===e);if(a<0||e===t)return i;let o=r===void 0?i[a]:{...i[a],group:r??void 0,pinned:!r&&i[a].pinned},s=i.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?i:(s.splice(n?c+1:c,0,o),s)})},[]),ts=(0,Y.useCallback)(()=>{Jn().then(ee,()=>ee([]))},[]),ns=(0,Y.useCallback)(e=>{y(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Ad).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),r=t.map((t,r)=>e.restoreTabs||n.has(r));if(!r.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>r[e]),o=a.map(e=>({...cy(t[e]),fresh:!1,pinned:n.has(e)})),c=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}i(o),g(l);let u=Math.min(Math.max(c.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}s(o[u].id);let f=o[u];return(ry(f)===`files`?Q(f.id,iy(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&ry(e)===`files`&&Q(e.id,iy(e),!0)}),!0},[Q]),rs=(0,Y.useCallback)(e=>{let t=Mi.current;if(Mi.current=[],t.length===0)return;let n=t.filter(e=>!qv.has(e));for(let e of t)n.includes(e)||Jv(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){ua(r[0].id,n[0]),Jv(n[0]);for(let e of n.slice(1))fa(e,!0,!1),Jv(e);return}let i=n.map(e=>{let t=fa(e,!0,!1);return Jv(e),t}).at(-1);i&&setTimeout(()=>s(i),0)},[fa,ua]),is=(0,Y.useCallback)(()=>{fn().then(e=>{Re(e),Le(e.recentLimit);let t=zr(e.shortcuts);Ke(t),Qr(Lr(t,`openInNewTab`)),Ye(e=>e+1),ji.current||(ji.current=!0,rs(ns(e)))},()=>{Le(10),ji.current=!0,rs(!1)})},[rs,ns]),as=(0,Y.useCallback)(()=>{Zn().then(I,()=>I([]))},[]),os=(0,Y.useCallback)(()=>{Ln().then(re,()=>re([]))},[]),ss=n.filter(e=>!e.hidden),cs=ss.map(ny),ls=Math.max(ss.findIndex(e=>e.id===o),0),us=ss.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),ds=f.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:ss.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),fs=JSON.stringify([cs,ls,us,ds,v]);(0,Y.useEffect)(()=>{if(!L)return;let e=(L.pinnedTabs?.length??0)>0||(L.tabGroups?.length??0)>0||(L.savedTabGroups?.length??0)>0;if(!L.restoreTabs&&!e&&us.length===0&&ds.length===0&&v.length===0)return;let t=setTimeout(()=>void yn(cs,ls,us,ds,v),700);return()=>clearTimeout(t)},[fs,L?.restoreTabs]),(0,Y.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&ry(n)===`files`&&Q(n.id,iy(n),!0),ts(),is(),os(),dt().then(ie,()=>ie(null))},[Q,ts,is,os]),(0,Y.useEffect)(()=>{if(ln().then(ae,()=>ae(null)),H.available)return Fi(`update.checked`,()=>{ln().then(ae,()=>ae(null))})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let t=Fi(`share.pair.request`,e=>{e.requestId&&e.code&&T({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Fi(`share.pair.code`,t=>{t.code&&va(e(`pairing_code_code`,{code:t.code}))}),r=Fi(`share.pair.result`,t=>{t.ok===!1&&va(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,Y.useEffect)(()=>{let e=setInterval(os,3e4);return()=>clearInterval(e)},[os]),(0,Y.useEffect)(()=>{q===`home`&&(as(),os())},[q,K.id,as,os]),(0,Y.useEffect)(()=>{if(H.available)return Fi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Sn(t).then(e=>{Object.keys(e).length!==0&&(py(Ri.current,t,e),i(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=H.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>H.send({type:`app.ready`}),200)});return H.send({type:`app.ready`}),e},[]),(0,Y.useEffect)(()=>{if(H.available)return Fi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=X.current,r=e.startup===!0;r&&qv.has(t)?Jv(t):r&&!ji.current?Mi.current.includes(t)||Mi.current.push(t):(r&&n.length===1&&n[0].fresh?ua(n[0].id,t):kd(t)?ua(ay(X.current),t):fa(t,!0,!1),r&&Jv(t))})},[ua,fa]),(0,Y.useEffect)(()=>{if(H.available)return Fi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Cn(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(fy(Ii.current,t,e),i(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(fy(Li.current,t,n),i(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{let e=e=>{if(Gr(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),vo();return}if(e.key===`BrowserForward`){e.preventDefault(),yo();return}if(e.key===`Escape`&&P.open){e.preventDefault(),xi();return}let t=Mr(e);if(J(R,`closeTab`,t)&&(e.preventDefault(),xa(ay(X.current))),J(R,`newTab`,t)&&(e.preventDefault(),fa()),J(R,`reopenTab`,t)&&(e.preventDefault(),Sa()),J(R,`goBack`,t)&&(e.preventDefault(),vo()),J(R,`goForward`,t)&&(e.preventDefault(),yo()),J(R,`goUp`,t)&&(e.preventDefault(),bo()),J(R,`find`,t)&&(e.preventDefault(),q===`files`?Si():Ci()),J(R,`location`,t)&&(e.preventDefault(),Ze(e=>e+1)),J(R,`home`,t)){e.preventDefault();let t=O.find(e=>e.kind===`home`)?.path;t&&Ja(t)}J(R,`iconsView`,t)&&(e.preventDefault(),q===`files`&&qo({mode:`grid`})),J(R,`detailsView`,t)&&(e.preventDefault(),q===`files`&&qo({mode:`list`})),J(R,`nextTab`,t)&&(e.preventDefault(),Ya(1)),J(R,`previousTab`,t)&&(e.preventDefault(),Ya(-1)),J(R,`hidden`,t)&&(e.preventDefault(),gn().then(()=>{$e(e=>e+1),So()})),J(R,`undo`,t)&&(e.preventDefault(),Wo(!0)),J(R,`redo`,t)&&(e.preventDefault(),Wo(!1)),J(R,`statusCenter`,t)&&(e.preventDefault(),Xt(null),W(e=>!e)),J(R,`historyPanel`,t)&&(e.preventDefault(),W(!1),Xt(e=>e===`history`?null:`history`)),J(R,`sharePanel`,t)&&(e.preventDefault(),W(!1),Xt(e=>e===`share`?null:`share`)),J(R,`closedTabsPanel`,t)&&(e.preventDefault(),W(!1),Xt(e=>e===`closedTabs`?null:`closedTabs`)),J(R,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(W(!1),Xt(e=>e===`view`?null:`view`))),J(R,`fileTray`,t)&&(e.preventDefault(),Bo()),J(R,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&tt(e=>!e)),J(R,`overview`,t)&&(e.preventDefault(),Xt(null),W(!1),ga(`home`)),J(R,`recycleBin`,t)&&(e.preventDefault(),Xt(null),W(!1),ga(`recycle`)),J(R,`gallery`,t)&&(e.preventDefault(),Xt(null),W(!1),ga(`gallery`)),J(R,`settings`,t)&&(e.preventDefault(),Xt(null),W(!1),ga(`settings`)),J(R,`sidebar`,t)&&(e.preventDefault(),_a()),J(R,`splitView`,t)?(e.preventDefault(),Xa()):Object.keys(R).some(e=>e!==`openInNewTab`&&J(R,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Ei(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[R,q,P.open,xa,Sa,fa,vo,yo,bo,Si,Ci,xi,Ei,qo,Ya,Ja,O,So,Wo,Xa,ga,_a,Bo]),(0,Y.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),vo()):(e.button===4||e.button===9)&&(e.preventDefault(),yo())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[vo,yo]),(0,Y.useEffect)(()=>{if(H.available)return Fi(`app.navigation`,e=>{switch(e?.direction){case`back`:vo();break;case`forward`:yo()}})},[vo,yo]);let ps=(0,Y.useMemo)(()=>{let e=new Set;for(let r of n){if(ry(r)!==`files`)continue;let n=iy(r);if(n&&!h(n)){if(t(n)){let t=_(We(n));t&&e.add(t)}else e.add(n)}}return[...e]},[n]),ms=ps.join(`\0`);(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>H.send({type:`fs.watch`,payload:{paths:ps,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[ms,o]);let hs=ry(Vr)===`files`?iy(Vr):``;(0,Y.useEffect)(()=>{H.available&&H.send({type:`fs.focus`,payload:{path:hs||null}})},[hs]);let gs=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||ry(n)!==`files`||n.loading)return;let r=iy(n);r&&Q(n.id,r,!0)},[Q]),_s=(0,Y.useRef)(new Map),vs=(0,Y.useRef)(o);(0,Y.useEffect)(()=>{if(vs.current===o)return;vs.current=o;let e=Date.now();e-(_s.current.get(o)??0)<1e3||(_s.current.set(o,e),gs())},[o,gs]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>{document.visibilityState===`visible`&&gs()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[gs]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=e=>{let{tabs:t,activeId:n}=X.current;for(let r of t){if(ry(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=iy(r);t&&h(t)&&Q(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Q]);let ys=(0,Y.useCallback)((e,t)=>{let n=!0;for(let i of X.current.tabs){let a=i.listing;if(ry(i)!==`files`||!a||!r(a.path,e))continue;if(!t.every(e=>a.entries.some(t=>r(t.fullPath,e.path)))){n=!1;continue}let o=sy(i,Hr);Z(i.id,e=>{let n=e.listing;if(!n)return{};let a=[...n.entries],s=!1;for(let e of t){let t=a.findIndex(t=>r(t.fullPath,e.path));if(t<0)continue;let c=a[t],l=e.isDirectory?c.size:e.size;if(l===c.size&&c.modified===e.modified&&c.created===e.created&&c.isHidden===e.isHidden&&c.isSystem===e.isSystem)continue;let u={...c,size:l,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};a.splice(t,1),o.sort===`name`?a.splice(t,0,u):(a.splice(Oi(a,u,o),0,u),(n.total??0)>a.length&&Wi.current.add(i.id)),s=!0}return s?{listing:{...n,entries:a,signature:n.signature+1}}:{}})}return n},[Z,Hr]);(0,Y.useEffect)(()=>{if(H.available)return Fi(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let n=e.path;if(e.entries&&e.entries.length>0&&ys(n,e.entries))return;let i=X.current.tabs.filter(e=>ry(e)===`files`&&r(iy(e),n)),a=X.current.tabs.filter(e=>{let i=iy(e);return ry(e)===`files`&&i.length>0&&t(i)&&r(We(i),n)});if(i.length!==0||a.length!==0){Kn(n);for(let e of a){let i=X.current.tabs.find(t=>t.id===e.id),a=i?iy(i):``;i&&ry(i)===`files`&&!i.loading&&t(a)&&r(We(a),n)&&Q(e.id,a,!0)}i.length!==0&&An(n,!0,Xr,0,void 0,void 0,!0).then(e=>{let t=t=>Bi({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),n=(i,a)=>{window.setTimeout(()=>{let o=X.current.tabs.find(e=>e.id===i);o&&ry(o)===`files`&&r(iy(o),e.path)&&(o.loading?a>1&&n(i,a-1):Z(i,()=>({listing:t(o.listing??void 0)})))},300)};for(let a of i){let i=X.current.tabs.find(e=>e.id===a.id);i&&ry(i)===`files`&&r(iy(i),e.path)&&(i.loading?n(a.id,10):Z(a.id,()=>({listing:t(i.listing??void 0)})))}},()=>void 0)}})},[Xr,Q,Z,ys,Bi]);let bs=K.index>0,xs=K.index<K.history.length-1,Ss=(e,n)=>{let i=sy(e,Hr),o=e.listing?.path??e.history[e.index]??``,s=t(o),c=s&&k(o);return(0,$.jsx)(Bc,{platform:A?.platform,busyPaths:Wt,confirmDelete:L?.confirmDelete??mn().confirmDelete,cutPaths:cr,previewVideoAudio:L?.previewVideoAudio??mn().previewVideoAudio,previewVideoAutoplay:L?.previewVideoAutoplay??mn().previewVideoAutoplay,showDetails:!1,onPreviewInfo:n?it:st,onActivate:()=>ft(n?`primary`:`secondary`),enableShortcuts:!Pr||(n?ut===`primary`:ut===`secondary`),error:e.error,find:e.id===Vr.id?{...P,currentPath:mi<0?null:pi[mi]}:void 0,selectMatchesToken:e.id===Vr.id?_e:0,selectRequest:e.id===Vr.id?ye:null,imageStripHeight:ri,listing:e.listing,loading:e.loading,onImageStripHeight:Xo,readOnly:s&&!c||h(e.listing?.path??``),onOpen:(t,n)=>{n?fa(t):Q(e.id,t)},onOpenFile:(n,r)=>{h(n)?Yr(n).catch(e=>void va(a(e))):we(n)?L?.archiveHandler??mn().archiveHandler?r?fa(n):Q(e.id,n):Xn(n):t(n)?(async()=>{let e=await En(n,Pe.current,uy(n));if(!e.path&&qn(e.error)){let t=We(n),r=In(t);r&&Dn(t);let i=await ba(t,!!r);i&&(kn(t,i),e=await En(n,Pe.current,i))}e.path?Xn(e.path):e.error&&va(e.error)})():Xn(n)},onRefresh:()=>{let t=e.listing?.path;t&&pa(t)},onLoadMore:()=>void Ki(e.id),onLoadRest:()=>void ta(e.id),onEnsureComplete:()=>void ra(e.id),onRename:ma,onSelectionCountChange:n?mo:ho,onSetTags:(t,n,r)=>Qo(e.id,t,n,r),selectionMenuRequest:n?Mt.primary:Mt.secondary,onSort:t=>$o(e.id,t),onPaste:Ro,onClipboardChanged:()=>void jo(),onTransfer:Vo,onAddToTray:e=>void wo(e),onAddFavorite:e=>void Eo(e),onRemoveFavorite:e=>void Do(e),favoritePaths:Ve,onExtractArchive:(e,t)=>void ks(e,t),onOpenAsArchive:e=>void Ms(e),onAddToStartMenu:(e,t,n)=>void js(e,t,n),openOnSingleClick:L?.openOnSingleClick??mn().openOnSingleClick,pendingRename:Pt&&n===(ut===`primary`)&&r(Pt.directory,e.listing?.path??``)?Pt.path:null,pendingRenameToken:Pt?.token??0,refreshToken:Qe,shortcuts:R,showCheckboxes:L?.showCheckboxes??mn().showCheckboxes,showImages:ti,view:i})},Cs=P.open&&(0,$.jsx)(sm,{current:mi,focusToken:he,matchCase:P.matchCase,mode:P.mode,onClose:xi,onMatchCase:()=>ue(e=>({...e,matchCase:!e.matchCase})),onMode:()=>ue(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Di(1),onPrevious:()=>Di(-1),onQuery:e=>ue(t=>({...t,query:e})),onRegex:()=>ue(e=>({...e,regex:!e.regex})),query:P.query,regex:P.regex,total:pi.length,onSelectMatches:pi.length>0?()=>ve(e=>e+1):void 0}),ws=q===`files`&&t(kr),Ts=ws&&k(kr),Es=ws&&K.listing?.archiveEncrypted===!0,Ds=async(e,t,n=!1)=>{let r=We(e),i=await Wn(r,t,Pe.current,uy(r),n);if(!i.ok&&qn(i.error)){let e=In(r);e&&Dn(r);let a=await ba(r,!!e);a&&(kn(r,a),i=await Wn(r,t,Pe.current,a,n))}return i.cancelled||i.ok?null:i.error??``},Os=async(e,t)=>{let n=_(e);if(!n)return null;let i=t===`named`;if(t===`auto`){let t=r(e,kr)?K.listing?.entries??[]:(await An(e,!1,!1,Pe.current,uy(e))).entries;i=!(t.length===1&&t[0].isDirectory)}let a=n.includes(`\\`)?`\\`:`/`;return i?`${n.replace(/[\\/]+$/,``)}${a}${ly(e)}`:n},ks=async(n,i)=>{let a=i.endsWith(`-delete`),o=a?i.slice(0,-7):i,s=n.map(We),c=[];if(o===`choose`){let e=_(s[0]),t=e?await Fr(e):null;if(!t)return;for(let e of s)c.push({archive:e,target:t})}else for(let e of s){let t=await Os(e,o);t&&c.push({archive:e,target:t})}let l=[];for(let{archive:e,target:t}of c){let n=await Ds(e,t,a);n!==null&&l.push(n.length>0&&c.length>1?`${pe(e)}: ${n}`:n)}un();for(let e of new Set([...c.map(e=>e.target),kr]))pa(e);if(l.length>0){va(`${e(`could_not_extract_the_archive`)}\n${l.join(`
`)}`);return}let u=a&&t(kr)?c.find(e=>r(We(kr),e.archive)):void 0;if(u){let e=_(u.archive)??kr;Z(K.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Q(K.id,e,!0)}},As=async(e,t)=>{await ks([e],t)},js=async(t,n,r)=>{let i=await Dr(t,n,r);i.ok?r&&!i.pinned&&va(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):va(i.error??e(`could_not_add_the_shortcut`))},Ms=async t=>{await Fn(t)?(Ge(t),Q(K.id,t)):va(e(`this_file_could_not_be_opened_as_an_archive`))},Ns=async e=>{ws&&await As(kr,e)},Ps=async()=>{ws&&await As(kr,`choose`)},Fs=e=>{let t=Number(e);Ne(t),Pe.current=t,ws&&Q(K.id,kr,!0)},Is=q===`home`&&!!L?.overviewBanner,Ls=(0,$.jsxs)(xy,{children:[(0,$.jsx)(Cy,{"data-shortcut":Ir(R.goBack),disabled:!bs,onClick:e=>{K.index>0&&qr(e)?fa(K.history[K.index-1]):vo()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),Ct({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(Rt,{})}),(0,$.jsx)(Cy,{"data-shortcut":Ir(R.goForward),disabled:!xs,onClick:e=>{K.index<K.history.length-1&&qr(e)?fa(K.history[K.index+1]):yo()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),Ct({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(It,{})}),(0,$.jsx)(Cy,{"data-shortcut":Ir(R.goUp),disabled:q!==`files`||!Ar,onClick:e=>{Ar&&(qr(e)?fa(Ar):Ja(Ar))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(St,{})}),(0,$.jsx)(mm,{focusToken:Xe,icon:ii,label:q===`files`?void 0:e(wd[q]),onContextMenu:q===`files`?(e,t,n)=>Tt({x:t,y:n,path:e}):void 0,onNavigate:Ja,path:q===`files`?kr:Or}),q===`files`&&(!ws||Ts)&&(0,$.jsx)(Cy,{onClick:e=>fo(e,kr,()=>void Q(K.id,kr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(an,{})}),(0,$.jsx)(Cy,{"data-shortcut":Ir(R.find),onClick:()=>q===`files`?Si():Ci(),title:e(`search`),type:`button`,children:(0,$.jsx)(cn,{})}),q===`files`&&At.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Pv,{}),(0,$.jsx)(Cy,{onClick:e=>go(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(Kt,{})})]}),(0,$.jsx)(`span`,{ref:$t,style:{display:`contents`}}),ws&&(0,$.jsxs)(wy,{children:[(0,$.jsx)(Pv,{}),Es&&(0,$.jsxs)(Ty,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Et,{size:12}),e(`encrypted`)]}),(0,$.jsx)(Cy,{onClick:()=>void Ps(),onContextMenu:e=>{e.preventDefault(),_t({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,$.jsx)(Ht,{})}),(0,$.jsx)(m,{icon:(0,$.jsx)(vt,{size:15}),onChange:Fs,options:ty.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(ty.find(e=>e.value===String(Me))?.label??`auto`)}`,value:String(Me)})]})]}),Rs=Se.open?{...Se,index:De}:null,zs=t=>{let n=kd(t);return n?e(wd[n]):p(t,$r)??aa(ei,t,Md(t)||e(`files`))},Bs=(0,Y.useMemo)(()=>({columns:Nn,gridSize:Qn,iconSize:er,mode:Un,sort:`name`,sortDescending:!1}),[Nn,Qn,er,Un]),Vs=(0,Y.useMemo)(()=>({...Ur,columns:[],mode:`grid`}),[Ur]),Hs=(0,Y.useMemo)(()=>q===`recycle`?{columnList:X_,columns:Nn,defaults:Mn(),global:!1,onChange:or,onColumns:rr,onShowImages:ar,resetSizes:{iconSize:18},resetWidths:!1,showImages:zn,view:Bs}:q===`gallery`?{columnsPanel:!1,defaults:Mn(),listIconSize:!1,modeSwitch:!1,onChange:Zo,view:Vs}:{defaults:Mn(),onChange:qo,onColumns:Jo,onShowImages:Yo,showImages:ti,view:Ur},[q,Nn,zn,Bs,rr,ar,or,Vs,Zo,Ur,qo,Jo,ti,Yo]);return(0,$.jsx)(na,{value:ei,children:(0,$.jsxs)(hy,{$rounded:N,children:[(0,$.jsx)(Pd,{settings:L,theme:Be}),(0,$.jsx)(f_,{activeId:K.id,closedTabs:_n,groups:f.map(e=>({...e,count:ss.filter(t=>t.group===e.id).length})),selectedTabs:c,onClose:xa,onGroupContextMenu:(e,t,n)=>x({x:t,y:n,group:e}),onNewTab:()=>fa(),onReorder:es,onReorderGroup:Ba,onReorderGroupToEnd:Ha,onReorderToEnd:Va,savedGroups:v.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Ia,onOpenHistory:e=>ga(`history`,e),onRestoreClosed:Ca,onTabContextMenu:Ga,onTabSelect:Ta,onToggleGroup:ja,onTransferToTab:Vo,onSelect:s,viewMenu:Hs,tasks:zt,onClearTasks:Ho,onCancelTask:Uo,activityOpen:qt,onActivityOpenChange:W,panel:Yt,onPanelChange:Xt,trayCount:ur.length+bn.length,trayVisible:G,onToggleTray:Bo,split:Pr,canSplit:q===`files`,onToggleSplit:Xa,details:et,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>tt(e=>!e),currentFolder:q===`files`&&!h(kr)?kr:``,shortcuts:R,tabs:n.filter(e=>!e.hidden).map(r=>{let i=ry(r),a=iy(r),o=r.splitWith?n.find(e=>e.id===r.splitWith):void 0,s=o?iy(o):``;return{id:r.id,kind:i,path:o?`${a}  |  ${s}`:a,place:i===`files`?ia(ei,a):void 0,archive:i===`files`&&t(a),split:!!o,pinned:r.pinned,groupId:r.group,title:i===`files`?p(a,$r)??aa(ei,a,pe(a)||e(`files`)):e(wd[i]),partner:o?{title:p(s,$r)??aa(ei,s,pe(s)||e(`files`)),place:ia(ei,s)}:void 0}})}),(0,$.jsxs)(gy,{children:[(0,$.jsx)(km,{activeKind:q,asideRef:Zt,currentPath:q===`files`?Or:``,drives:te,historyVersion:He,onNavigate:Ja,onOpenView:ga,homePath:O.find(e=>e.kind===`home`)?.path??``,places:O,recent:Fe,recentLimit:Ie,version:Je}),(0,$.jsxs)(yy,{ref:hi,children:[(0,$.jsxs)(jy,{children:[(0,$.jsxs)(My,{children:[q!==`files`&&(Is?(0,$.jsx)(Sy,{children:Ls}):Ls),(0,$.jsx)(by,{children:(0,$.jsxs)(Y.Suspense,{fallback:null,children:[q!==`files`&&Se.open&&(0,$.jsx)(sm,{current:De,focusToken:Te,matchCase:Se.matchCase,mode:Se.mode,onClose:wi,onMatchCase:()=>Ce(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Ce(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ti(1),onPrevious:()=>Ti(-1),onQuery:e=>Ce(t=>({...t,query:e})),onRegex:()=>Ce(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Se.query,regex:Se.regex,total:ke,onSelectMatches:q===`gallery`||q===`recycle`?()=>ve(e=>e+1):void 0}),q===`files`?Pr&&Nr?(0,$.jsxs)(Dy,{ref:lo,children:[(0,$.jsxs)(Oy,{style:{flex:E},children:[(0,$.jsxs)(Ey,{$active:ut===`primary`,onPointerDown:()=>ft(`primary`),children:[(0,$.jsx)(Cy,{"data-shortcut":Ir(R.goBack),disabled:!bs,onClick:e=>{let t=K.index-1;t<0||(qr(e)?fa(K.history[t]):da(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),Ct({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(Rt,{})}),(0,$.jsx)(Cy,{"data-shortcut":Ir(R.goForward),disabled:!xs,onClick:e=>{let t=K.index+1;t>=K.history.length||(qr(e)?fa(K.history[t]):da(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),Ct({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(It,{})}),(0,$.jsx)(Cy,{"data-shortcut":Ir(R.goUp),disabled:!Ar,onClick:e=>{Ar&&(qr(e)?fa(Ar):Q(K.id,Ar))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(St,{})}),(0,$.jsx)(mm,{focusToken:ut===`primary`?Xe:void 0,onContextMenu:(e,t,n)=>Tt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?fa(e):void Q(K.id,e),path:kr}),(0,$.jsx)(Cy,{onClick:e=>fo(e,kr,()=>void Q(K.id,kr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(an,{})}),(0,$.jsx)(Cy,{"data-shortcut":Ir(R.find),onClick:Si,title:e(`search`),type:`button`,children:(0,$.jsx)(cn,{})}),At.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Pv,{}),(0,$.jsx)(Cy,{onClick:e=>go(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(Kt,{})})]})]}),Ss(K,!0),ut===`primary`&&Cs]}),(0,$.jsx)(ky,{onDoubleClick:()=>D(.5),onPointerDown:uo,title:e(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Oy,{$enter:!0,style:{flex:1-E},children:[(0,$.jsxs)(Ey,{$active:ut===`secondary`,onPointerDown:()=>ft(`secondary`),children:[(0,$.jsx)(Cy,{"data-shortcut":Ir(R.goBack),disabled:Nr.index<=0,onClick:e=>{let t=Nr.index-1;t<0||(qr(e)?fa(Nr.history[t]):da(Nr.id,Nr.history[t],t))},onContextMenu:e=>{Nr.index<=0||(e.preventDefault(),Ct({x:e.clientX,y:e.clientY,tab:Nr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(Rt,{})}),(0,$.jsx)(Cy,{"data-shortcut":Ir(R.goForward),disabled:Nr.index>=Nr.history.length-1,onClick:e=>{let t=Nr.index+1;t>=Nr.history.length||(qr(e)?fa(Nr.history[t]):da(Nr.id,Nr.history[t],t))},onContextMenu:e=>{Nr.index>=Nr.history.length-1||(e.preventDefault(),Ct({x:e.clientX,y:e.clientY,tab:Nr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(It,{})}),(0,$.jsx)(Cy,{"data-shortcut":Ir(R.goUp),disabled:!Br,onClick:e=>{Br&&(qr(e)?fa(Br):Q(Nr.id,Br))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(St,{})}),(0,$.jsx)(mm,{focusToken:ut===`secondary`?Xe:void 0,onContextMenu:(e,t,n)=>Tt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?fa(e):void Q(Nr.id,e),path:Rr}),(0,$.jsx)(Cy,{onClick:e=>fo(e,Rr,()=>void Q(Nr.id,Rr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(an,{})}),(0,$.jsx)(Cy,{"data-shortcut":Ir(R.find),onClick:Si,title:e(`search`),type:`button`,children:(0,$.jsx)(cn,{})}),At.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Pv,{}),(0,$.jsx)(Cy,{onClick:e=>go(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(Kt,{})})]})]}),Ss(Nr,!1),ut===`secondary`&&Cs]})]}):(0,$.jsxs)($.Fragment,{children:[Ls,(0,$.jsxs)(Ay,{children:[Ss(K,!0),Cs]})]}):q===`home`?(0,$.jsx)(Vv,{platform:A?.platform,drives:te,find:Rs,historyVersion:He,onSearchMatches:je,homePath:O.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:os,onHistoryChanged:()=>Ue(e=>e+1),onAddToTray:e=>void wo(e),onAddFavorite:e=>void Eo(e),onRemoveFavorite:e=>void Do(e),favoritePaths:Ve,onExtractArchive:(e,t)=>void ks(e,t),onOpenAsArchive:e=>void Ms(e),onAddToStartMenu:(e,t,n)=>void js(e,t,n),settingsVersion:Je,theme:Be,onOpen:Ja,onLayoutChanged:is,onPlacesChanged:ee,onRecentCleared:as,places:O,recent:Fe,recentLimit:Ie,visibilityVersion:Qe}):q===`settings`?(0,$.jsx)(Hv,{appInfo:A,find:Rs,focusSection:M,onSearchMatches:je,onSettingsChanged:is}):q===`gallery`?(0,$.jsx)(Uv,{platform:A?.platform,toolbarSlot:Qt,onStatusChange:to,confirmDelete:L?.confirmDelete??mn().confirmDelete,find:Rs,onSearchMatches:je,openOnSingleClick:L?.openOnSingleClick??mn().openOnSingleClick,onAddToTray:e=>void wo(e),onAddFavorite:e=>void Eo(e),onRemoveFavorite:e=>void Do(e),favoritePaths:Ve,onExtractArchive:(e,t)=>void ks(e,t),onOpenAsArchive:e=>void Ms(e),onAddToStartMenu:(e,t,n)=>void js(e,t,n),shortcuts:R,showCheckboxes:L?.showCheckboxes??mn().showCheckboxes,selectMatchesToken:_e,onPreviewChange:$a,view:Ur}):q===`history`?(0,$.jsx)(Gv,{onOpen:(e,t)=>t?fa(e):Ja(e),onStatusChange:to,toolbarSlot:Qt}):(0,$.jsx)(Wv,{find:Rs,toolbarSlot:Qt,columns:Nn,gridSize:Qn,iconSize:er,imageStripHeight:ri,mode:Un,onImageStripHeight:Xo,onStatusChange:to,onOpenLocation:Ja,onShowDetails:()=>tt(!0),platform:A?.platform,selectMatchesToken:_e,showPreview:zn,onPreviewChange:eo})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,$.jsx)(Fo,{emptyNote:e(`nothing_selected`),info:io,onWidth:Za,open:et,selectionNote:ao,videoAudio:L?.previewVideoAudio??mn().previewVideoAudio,videoAutoplay:L?.previewVideoAutoplay??mn().previewVideoAutoplay,width:nt})]}),(0,$.jsxs)(Ly,{children:[(0,$.jsx)(`span`,{children:oo}),A?(0,$.jsxs)(Ny,{children:[(0,$.jsx)(Yu,{}),so&&(0,$.jsx)(cu,{git:so}),(0,$.jsxs)(`span`,{children:[`v`,A.version,` · `,A.platform]}),A.debug&&(0,$.jsx)(Iy,{children:`debug`}),j?.available&&(0,$.jsxs)(Py,{onClick:e=>{oe(`updates`),ga(`settings`,qr(e))},title:e(`version_version_is_available`,{version:j.latest}),type:`button`,children:[(0,$.jsx)(Fy,{}),e(`update_available`)]})]}):(0,$.jsxs)(Ny,{children:[so&&(0,$.jsx)(cu,{git:so}),(0,$.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,$.jsx)(mc,{clipboardItems:bn,clipboardMove:On,currentDirectory:q===`files`?Or:``,items:ur,onAdd:e=>void wo(e),onClear:Oo,onClose:()=>lr(!1),onCopyToClipboard:e=>void Mo(e),onPosition:zo,onRemove:To,onTransfer:Vo,position:gr,visible:G}),pt&&(0,$.jsx)(La,{creationOnly:!0,directory:pt.directory,menu:{x:pt.x,y:pt.y,paths:[],background:!0},onClose:()=>ht(null),onCreateFile:e=>void _o(e),onCreateFolder:e=>void _o(null,e),shortcuts:R}),wt&&(0,$.jsx)(La,{allowCompression:!0,directory:_(wt.path)??wt.path,menu:{x:wt.x,y:wt.y,paths:[wt.path]},onAddToTray:e=>void wo(e),onAddFavorite:e=>void Eo(e),onRemoveFavorite:e=>void Do(e),favoritePaths:Ve,onExtractArchive:(e,t)=>void ks(e,t),onOpenAsArchive:e=>void Ms(e),onAddToStartMenu:(e,t,n)=>void js(e,t,n),onArchiveCreated:e=>{e&&pa(_(wt.path)??wt.path)},onClose:()=>Tt(null),onCompressTo:(e,t)=>Ot({paths:e,name:t}),onCopy:(e,t)=>void Tr(e,t),onDelete:e=>void wr(e,!1).then(()=>pa(_(wt.path)??wt.path)),onOpen:(e,t)=>t?fa(e):void Q(K.id,e),onOpenFile:e=>void Xn(e),onPaste:e=>void jr(e).then(t=>{t.ok&&pa(e)}),onRefresh:()=>pa(wt.path),shortcuts:R,target:{path:wt.path,isDirectory:!0}}),Dt&&(0,$.jsx)(qa,{initialDirectory:_(wt?.path??kr)??kr,initialName:Dt.name,onCancel:()=>Ot(null),onCompress:async e=>{let t=await Cr(Dt.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&va(t.error),t.ok)}}),bt&&(0,$.jsx)(bi,{items:[{label:zs(bt.tab.history[bt.tab.index]??``),icon:(0,$.jsx)(jd,{location:bt.tab.history[bt.tab.index]??``}),tooltip:bt.tab.history[bt.tab.index]??``,disabled:!0,onSelect:()=>void 0},...bt.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>bt.direction===`back`?e<bt.tab.index:e>bt.tab.index).sort((e,t)=>bt.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:zs(e),icon:(0,$.jsx)(jd,{location:e}),tooltip:e,onSelect:()=>{let n=bt.tab;Ct(null),da(n.id,e,t)}}))],onClose:()=>Ct(null),x:bt.x,y:bt.y}),b&&`tab`in b&&(0,$.jsx)(bi,{items:Wa(b.tab),onClose:()=>x(null),x:b.x,y:b.y}),b&&`group`in b&&(0,$.jsx)(bi,{items:Ka(b.group),onClose:()=>x(null),x:b.x,y:b.y}),S&&(0,$.jsx)(co,{colors:S.kind===`new-group`?Xv.map((t,n)=>({value:t,label:e(Zv[n])})):void 0,confirmLabel:e(`ok`),initial:S.kind===`rename-group`?S.value:e(`group`),initialColor:S.kind===`new-group`?Xv[f.length%Xv.length]:void 0,onCancel:()=>C(null),onConfirm:Ua,title:S.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,$.jsx)(Mv,{}),gt&&(0,$.jsx)(bi,{items:[{label:e(`extract_here`),onSelect:()=>void Ns(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Ns(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Ns(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Ns(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Ns(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Ns(`auto-delete`)}],onClose:()=>_t(null),x:gt.x,y:gt.y}),pr&&(0,$.jsx)(Fd,{action:pr.prompt.action,delaySeconds:pr.prompt.delaySeconds,hits:pr.prompt.hits,onCancel:()=>{pr.resolve(!1),mr(null)},onConfirm:()=>{pr.resolve(!0),mr(null)},permanent:pr.prompt.permanent},pr.id),(0,$.jsx)(Yd,{}),(0,$.jsx)(tm,{}),(0,$.jsx)(em,{}),se&&(0,$.jsx)(nf,{request:se}),ce&&(0,$.jsx)(Tp,{conflicts:ce.conflicts,move:ce.move,defaultAction:L?.conflictDefaultAction??mn().conflictDefaultAction,remember:L?.conflictRememberChoice??mn().conflictRememberChoice,onResolve:e=>{ce.resolve(e),le(null)}}),w&&(0,$.jsx)(fv,{code:w.code,deviceName:w.deviceName,onAccept:()=>{Jr(w.requestId,!0),T(null)},onReject:()=>{Jr(w.requestId,!1),T(null)}}),(0,$.jsx)(V_,{}),(0,$.jsx)(xt,{})]})})}var hy=W.div`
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
`,gy=W.div`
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
`,_y=W.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,vy=W.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,yy=W.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,by=W.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Ot}
`,xy=W.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${Tt}
`,Sy=W.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Cy=Nv,wy=W.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Ty=W.span`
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
`,Ey=W.div`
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
    ${({$active:e})=>!e&&Pt`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,Dy=W.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Oy=W.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?Wt:``}
`,ky=W.div`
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
        ${Nt}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,Ay=W.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,jy=W.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,My=W.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ny=W.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Py=W.button`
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
`,Fy=W.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Iy=W.span`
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
`,Ly=W.footer`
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
`;async function Ry(){return H.available?await H.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=it()?`dark`:`light`;var zy=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,zy),Le(),window.addEventListener(`pagehide`,pi);var By=document.getElementById(`root`),Vy=new URLSearchParams(window.location.search).get(`picker`),Hy=Vy===`folder`||Vy===`file`||Vy===`save`?(0,Y.lazy)(()=>Bv(()=>import(`./PickerWindow-BEjxgqCu.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,Uy=Hy===null?Promise.resolve(null):Ry().catch(()=>null);if(By){let e=e=>{li(),(0,Ei.createRoot)(By).render((0,$.jsx)(Y.StrictMode,{children:(0,$.jsx)($t,{children:Hy===null?(0,$.jsx)(my,{}):(0,$.jsx)(Y.Suspense,{fallback:null,children:(0,$.jsx)(Hy,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:Vy===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:Vy===`save`})})})}))};Promise.all([Qn().catch(()=>null),Uy]).then(([t,n])=>{t!==null&&(Ur(t.shortcuts),ze(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Li as A,ao as C,ia as D,sa as E,Ui as F,Ki as I,Ri as L,Gi as M,Bi as N,ra as O,zi as P,Fi as R,as as S,va as T,Bc as _,Y_ as a,Es as b,sm as c,Qd as d,Yd as f,kd as g,Nd as h,K_ as i,Q as j,Hi as k,em as l,jd as m,Nv as n,km as o,Fd as p,Pv as r,mm as s,Bv as t,Tp as u,ac as v,La as w,_s as x,Ks as y};