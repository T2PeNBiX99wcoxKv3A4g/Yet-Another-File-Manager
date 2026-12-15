const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-Ct734FXs.js","assets/panel-D5xGElg4.js","assets/files-CWWWkeCW.js","assets/scrollbars-B2Js2pWY.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-_1fXWtDW.js","assets/storage-DQOfUNUN.js","assets/share-jipDYYan.js","assets/grouping-lVbCb8XG.js","assets/dialogs-0wRZUUfL.js","assets/SettingsView-DcRcn8QJ.js","assets/GalleryView-Ctj-6UMr.js","assets/RecycleView-SogTsnG9.js","assets/HistoryView-DoDlYAHS.js","assets/PickerWindow-CdQHBMtm.js","assets/dialog-DPnkXZXU.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,Bt as i,C as a,Ct as o,D as s,Dt as c,E as l,Et as u,F as d,Ft as f,G as p,Gt as m,H as h,Ht as g,I as _,It as v,J as y,Jt as b,K as x,Kt as S,L as C,Lt as w,M as T,N as E,Nt as ee,O as D,Ot as te,P as ne,Pt as re,R as ie,Rt as ae,St as oe,T as se,U as O,Ut as ce,V as k,Vt as le,W as A,Wt as j,X as ue,Xt as de,Y as fe,Yt as M,Z as pe,Zt as me,_ as he,at as ge,b as _e,ct as ve,d as N,dt as ye,et as be,g as P,gt as xe,h as Se,i as Ce,it as F,j as we,jt as Te,k as Ee,kt as De,lt as Oe,m as ke,o as Ae,p as je,pt as Me,q as Ne,qt as Pe,r as I,rt as Fe,st as Ie,t as Le,tt as Re,u as ze,ut as Be,v as Ve,vt as He,w as Ue,wt as We,x as Ge,xt as Ke,y as qe,yt as L,z as Je,zt as R}from"./scrollbars-B2Js2pWY.js";import{$ as Ye,$t as Xe,A as Ze,At as Qe,D as $e,Dt as et,E as z,Et as tt,F as nt,G as rt,H as it,I as at,It as ot,J as st,K as ct,Mt as lt,O as ut,Ot as dt,P as ft,Pt as pt,Q as mt,Qt as ht,St as gt,Tt as _t,Ut as vt,W as yt,Yt as bt,Z as xt,_ as St,_n as B,a as Ct,an as wt,at as Tt,b as Et,bt as Dt,c as Ot,d as kt,dt as At,f as jt,ft as Mt,g as Nt,gn as Pt,gt as Ft,h as It,ht as Lt,i as Rt,in as zt,jt as Bt,k as Vt,ln as V,lt as Ht,m as Ut,mn as Wt,mt as Gt,nn as Kt,nt as qt,o as Jt,p as Yt,pn as H,pt as Xt,q as Zt,r as Qt,rn as $t,rt as en,s as tn,st as U,t as nn,tn as rn,tt as an,u as on,un as sn,ut as cn,v as W,vn as ln,vt as un,wt as dn,x as fn,xn as pn,xt as mn,y as hn,z as gn}from"./panel-D5xGElg4.js";import{C as _n,D as vn,H as yn,I as bn,K as xn,L as Sn,M as Cn,N as wn,Q as Tn,R as En,T as Dn,U as On,W as kn,X as An,Y as jn,_ as Mn,_t as Nn,at as Pn,b as Fn,c as In,ct as Ln,dt as Rn,et as zn,f as Bn,ft as Vn,g as Hn,h as Un,ht as Wn,i as Gn,it as Kn,k as qn,l as Jn,lt as Yn,m as Xn,mt as Zn,nt as Qn,ot as $n,p as er,pt as tr,q as nr,s as rr,st as ir,u as ar,ut as or,w as sr,x as cr,y as lr}from"./files-CWWWkeCW.js";import{A as ur,B as dr,C as fr,D as pr,E as mr,F as hr,I as gr,L as _r,M as vr,N as yr,O as br,P as xr,R as Sr,S as Cr,T as wr,V as Tr,_ as Er,a as Dr,b as Or,c as kr,d as Ar,f as jr,g as Mr,h as Nr,i as Pr,j as Fr,k as Ir,l as G,m as Lr,n as K,o as q,p as Rr,r as zr,s as Br,t as Vr,u as Hr,v as Ur,w as Wr,x as Gr,y as Kr,z as qr}from"./dialogs-0wRZUUfL.js";import{B as Jr,C as Yr,D as Xr,F as Zr,G as Qr,H as $r,I as ei,K as ti,L as ni,N as ri,P as ii,R as ai,T as oi,U as si,V as ci,Z as li,_ as ui,d as di,m as fi,o as pi,q as mi,r as hi,s as gi,t as _i,u as vi,w as yi,y as bi,z as J}from"./share-jipDYYan.js";import{a as xi,c as Si,i as Ci,l as wi,n as Ti,o as Ei,r as Di,s as Oi,t as ki,u as Ai}from"./storage-DQOfUNUN.js";import{c as ji,i as Mi,l as Ni,n as Pi,r as Fi,s as Ii,t as Li}from"./grouping-lVbCb8XG.js";import{i as Ri,n as Y,r as zi,t as Bi}from"./dialog-DPnkXZXU.js";var X=pn(ln(),1),Vi=de();function Hi(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Ui(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Hi(te(e.name),te(t.name)):Hi(e.name,t.name);return i===0&&n!==`name`&&(i=Hi(e.name,t.name)),r?-i:i}function Wi(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Ui(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Gi(e,t){return[...e].sort((e,n)=>Ui(e,n,t.sort,t.sortDescending))}var Ki=new Map,qi=new Map,Ji=new Set,Yi=new Set,Xi=new Map;async function Zi(e){if(H.available){if(Ji.has(e))Yi.add(e);else{Ji.add(e);try{let t=qi.get(e)??0,n=await H.request(`app.ping.pending`,{type:e,since:t});qi.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Ki.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Ji.delete(e),Yi.delete(e)&&Zi(e)}}}}function Qi(e,t){let n=Ki.get(e);n||(n=new Set,Ki.set(e,n));let r=e=>t(e);return n.add(r),!Xi.has(e)&&H.available&&Xi.set(e,H.on(t=>{t.type===e&&Zi(e)})),n.size===1&&Zi(e),()=>{n.delete(r),n.size>0||(Ki.delete(e),Xi.get(e)?.(),Xi.delete(e))}}var $i=4e3;async function ea(){return H.available?await H.request(`app.info`,void 0,$i):{version:`dev`,platform:`web`,logDirectory:``,rounded:!1,debug:!1}}var ta={managed:0,private:0,workingSet:0,available:0};async function na(){return H.available?await H.request(`app.memory`):ta}async function ra(){return H.available?await H.request(`app.memory.trim`):ta}async function ia(){return H.available?(await H.request(`app.memory.webview`)).ok===!0:!1}async function aa(){H.available&&await H.request(`app.openCrashDumps`)}async function Z(){return H.available?(await H.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var oa={registered:!1,pathMatches:!1,registeredPath:null};async function sa(){return H.available?await H.request(`app.scheme`):oa}async function ca(e){return H.available?await H.request(`app.scheme.set`,{enabled:e}):oa}var la={supported:!1,mode:`none`,active:!1,error:null};async function ua(){return H.available?await H.request(`app.startup`):la}async function da(e){return H.available?await H.request(`app.startup.set`,{mode:e}):la}function fa(e){return Qi(`app.tray.changed`,e)}async function pa(){return H.available?(await H.request(`app.tasks`)).tasks:[]}async function ma(){H.available&&await H.request(`app.tasks.clear`)}async function ha(e){return H.available?(await H.request(`app.tasks.cancel`,{id:e})).ok:!1}async function ga(e,t){return H.available?(await H.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function _a(e,t=null){H.available&&e&&await H.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function va(){return H.available?ya((await H.request(`fs.busy`)).entries??[]):{}}function ya(e){let t={};for(let n of e)t[R(n.path)]=n.kind;return t}function ba(e,t){let n=R(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=i(n);if(r===null)return null;n=R(r)}return null}var xa=(0,X.createContext)({places:{},useIcons:!1}),Sa=xa.Provider;function Ca(){return(0,X.useContext)(xa)}function wa(e,t){return e.places[R(t)]}function Ta(e,t,n){return wa(e,t)?.name||n}var Ea={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Da(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=te(e),o=r(Ea[ni(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var Oa=Date.now(),ka=new Set,Aa=null,Q=()=>{Oa=Date.now();for(let e of ka)e()};function ja(e){return ka.add(e),Aa===null&&(Aa=window.setInterval(Q,1e3)),()=>{ka.delete(e),ka.size===0&&Aa!==null&&(window.clearInterval(Aa),Aa=null)}}function Ma(){return Oa}var $=sn();function Na({value:e}){let t=(0,X.useSyncExternalStore)(ja,Ma);return(0,$.jsx)($.Fragment,{children:ee(e,t)})}async function Pa(e,t){if(!H.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await H.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:c(e)}}}async function Fa(e,t=0,n=50){if(!H.available)throw Error(`Git is unavailable in the browser preview.`);return await H.request(`git.log`,{path:e,skip:t,limit:n})}async function Ia(e,t){if(!H.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await H.request(e,t)}catch(e){return{ok:!1,message:c(e)}}}async function La(e){return await Ia(`git.fetch`,{path:e})}async function Ra(e){return await Ia(`git.pull`,{path:e})}async function za(e){return await Ia(`git.push`,{path:e})}async function Ba(e,t,n){return await Ia(`git.commit`,{path:e,message:t,paths:n})}var Va=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Ha=null,Ua=0,Wa=new Set;function Ga(){Ua+=1;for(let e of Wa)e()}function Ka(e){return Wa.add(e),()=>Wa.delete(e)}function qa(){return Ua}function Ja(e){Ha=e,Ga()}function Ya(){return(0,X.useSyncExternalStore)(Ka,qa,qa),Ha}function Xa({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:v=!1,onRefresh:y,onAddToTray:b,onAddFavorite:x,onRemoveFavorite:S,favoritePaths:C,onExtractArchive:w,onOpenAsArchive:T,onAddToStartMenu:E,allowCompression:ee=!1,platform:D,onCompressTo:te,onArchiveCreated:ne,gitEntries:ie,gitRepository:ae,onGitChanged:oe,onGitCommit:se}){let O=V(),ce=Ya(),k=re(t),le=new Set((0,X.useSyncExternalStore)(An,kn)?.contextMenuHidden??[]),A=D===`windows`,[j,ue]=(0,X.useState)({verbs:[],covered:0,total:0,loading:!1}),[de,fe]=(0,X.useState)({recommended:[],other:[],loading:!1}),[M,pe]=(0,X.useState)(null),me=(0,X.useRef)(0),he=(0,X.useRef)(0),ge=e?.paths.length===1,_e=e?.background?t?[t]:[]:e?.paths??[],ve=e?.background?t||null:ge&&n?.isDirectory?n.path:null;if((0,X.useEffect)(()=>{if(!e){ue({verbs:[],covered:0,total:0,loading:!1}),fe({recommended:[],other:[],loading:!1});return}let t=++me.current,r=A&&!k?q(_e):null;ue(r?{...r,loading:!1}:{verbs:[],covered:0,total:0,loading:A&&_e.length>0&&!k}),!r&&A&&_e.length>0&&!k&&Ur(_e).then(e=>{me.current===t&&ue({...e,loading:!1})},()=>{me.current===t&&ue({verbs:[],covered:0,total:0,loading:!1})});let i=++he.current;!k&&ge&&n&&!n.isDirectory&&A?(fe({recommended:[],other:[],loading:!0}),Er(n.path).then(e=>{he.current===i&&fe({...e,loading:!1})},()=>{he.current===i&&fe({recommended:[],other:[],loading:!1})})):fe({recommended:[],other:[],loading:!1})},[e,ge,n?.path,n?.isDirectory,_e.length,k,A]),(0,X.useEffect)(()=>{if(!e||k||!A||!ve){pe(null);return}let t=!0;return Mr(ve).then(e=>{t&&pe(e)},()=>{t&&pe(null)}),()=>{t=!1}},[e,ve,k,A]),!e)return null;let N=[],ye=[],be=()=>v||l?N:ri(N,le),P=new Set((C??[]).map(R)),xe=e.background?t?[t]:[]:e.paths,Se=xe.length>0&&xe.every(e=>P.has(R(e))),Ce=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&f(e.path)).map(e=>e.path),F=()=>n?we(n.path,n.isDirectory):`Archive`,we=(e,t)=>{let n=We(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Te=async(e,n=F())=>{let r=await Br(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ne?.(r.path,!0):Pr(r.error??O(`could_not_create_the_archive`)))},Ee=e=>ji(e.join(`
`)),De=new Map(Object.entries(ie??{}).map(([e,t])=>[e.toLowerCase(),t])),Oe=e=>De.get(We(e).toLowerCase())??null,ke=async(e,t)=>{let n=await Pa(e,t);n.ok?oe?.():Pr(n.error??O(`git_index_change_failed`))},Ae=async e=>{let t=await e;t.ok?oe?.():Pr(t.message??O(`git_operation_failed`))},je=e=>{let n=[],r=[];for(let t of e){let e=Oe(t);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(t),e!==`??`&&e[0]!==`.`&&n.push(t))}let i=[{label:O(`git_commit`),icon:(0,$.jsx)(mt,{size:14}),onSelect:()=>se?.(e)},{label:O(`git_fetch`),icon:(0,$.jsx)(mt,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(La(t))},{label:O(`git_pull`),icon:(0,$.jsx)(mt,{size:14}),onSelect:()=>void Ae(Ra(t))},{label:O(`git_push`),icon:(0,$.jsx)(mt,{size:14}),onSelect:()=>void Ae(za(t))}];return r.length>0&&i.push({label:O(`git_stage`),icon:(0,$.jsx)(mt,{size:14}),separatorBefore:!0,onSelect:()=>void ke(r,!1)}),n.length>0&&i.push({label:O(`git_unstage`),icon:(0,$.jsx)(mt,{size:14}),separatorBefore:r.length===0,onSelect:()=>void ke(n,!0)}),i},Me=async()=>{if(!ve||M===null)return;let e=await pr(ve,!M);e.ok?(pe(e.enabled),y?.()):Pr(e.error??O(`could_not_change_the_case_sensitivity`))},Ne=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=n.includes(`\\`)?`\\`:`/`,s=e=>`${a}${o}${e}`,c=await G(e,t,s(r));if(!i&&!c.ok&&/exist/i.test(c.error??``))for(let n=1;n<=9&&(c=await G(e,t,s(Qa(r,n))),!c.ok&&/exist/i.test(c.error??``));n++);c.ok?y?.():Pr(c.error??O(`could_not_create_the_link`))},Pe=async e=>{if(!n)return;let r=await Zr(t);r&&await Ne(e,n.path,r,We(n.path),e.endsWith(`-copy`))},I=async e=>{let n=ce?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=R(a)===R(t);await Ne(n,r.path,t,We(r.path),i&&!o)}},Fe=async e=>{let t=null;for(let n of e)t??=(await Hr(n)).error;t?Pr(t):y?.()},Ie=async e=>{let n=e===`file`?await ii():await Zr();if(!n)return;let r=await Hr(n,t);r.ok?y?.():Pr(r.error??O(`could_not_create_the_shortcut`))},Le=async()=>{let t=(await Lr(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Ja({paths:t})},Re=()=>{let e=ce?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:O(`cancel_selected_link`),icon:(0,$.jsx)(nt,{size:14}),onSelect:()=>Ja(null)},...t?[{label:O(`hard_link`),icon:(0,$.jsx)(Zt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard`)}]:[],{label:O(`symbolic_link`),icon:(0,$.jsx)(Zt,{size:14}),separatorBefore:!t,onSelect:()=>void I(`symbolic-file`)},...n?[...A?[{label:O(`directory_junction`),icon:(0,$.jsx)(st,{size:14}),onSelect:()=>void I(`junction`)}]:[],{label:O(`smart_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void I(`smart-copy`)},{label:O(`smart_mirror`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void I(`smart-mirror`)},{label:O(`multi_version_smart_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void I(`multi-version-smart-copy`)},{label:O(`hardlink_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard-copy`)},{label:O(`symbolic_link_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void I(`symbolic-copy`)}]:[]]};if(e.background){if(g&&ye.push({label:O(`new_folder`),icon:(0,$.jsx)(gt,{size:16}),shortcut:Qr(i.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:O(`folder`),icon:(0,$.jsx)(st,{size:14}),onSelect:()=>g(!1)}),!k&&A&&e.push({label:O(`case_sensitive_folder`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...Va.map((e,t)=>({label:`${O(e.label)} (${e.extension})`,icon:(0,$.jsx)(Zt,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!k&&A&&e.push({label:O(`shortcut_to_a_file`),icon:(0,$.jsx)(et,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`file`)},{label:O(`shortcut_to_a_folder`),icon:(0,$.jsx)(st,{size:14}),onSelect:()=>void Ie(`folder`)}),N.push({id:`new`,label:O(`new`),icon:(0,$.jsx)(gt,{size:14}),children:e,onSelect:()=>void 0})}if(k||N.push({id:`create_link`,label:O(`create_link`),icon:(0,$.jsx)(et,{size:14}),disabled:!ce,children:Re(),onSelect:()=>void 0}),v)return(0,$.jsx)(Ii,{items:be(),onClose:o,quick:ye,x:e.x,y:e.y});!k&&s&&N.push({id:`open_in_new_tab`,label:O(`open_in_new_tab`),icon:(0,$.jsx)(gt,{size:14}),onSelect:()=>s(t,!0)}),N.push({id:`copy_as_path`,label:O(`copy_as_path`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void Ee([t])}),b&&N.push({id:`add_to_file_tray`,label:O(`add_to_file_tray`),icon:(0,$.jsx)(Xt,{size:14}),onSelect:()=>b([t])}),!k&&(Se?S:x)&&N.push({id:`add_to_favorites`,label:O(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,$.jsx)(qt,{size:14}):(0,$.jsx)(an,{size:14}),onSelect:()=>Se?S?.([t]):x?.([t])}),!k&&A&&M!==null&&N.push({id:`case_sensitive_names`,label:O(`case_sensitive_names`),icon:(0,$.jsx)(z,{size:14}),checked:M,onSelect:()=>void Me()}),!k&&oe&&ae&&N.push({id:`git`,label:O(`git`),icon:(0,$.jsx)(mt,{size:14}),separatorBefore:!0,children:je([]),onSelect:()=>void 0}),!k&&ee&&(N.push({id:`open_in_terminal`,label:O(`open_in_terminal`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void Gr(t)}),N.push({id:`show_in_explorer`,label:O(A?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void Ir(t)})),h&&ye.push({label:O(`paste`),icon:(0,$.jsx)(Ft,{size:16}),disabled:!a,shortcut:Qr(i.paste),onSelect:()=>h(t)}),k||ye.push({label:O(`properties`),icon:(0,$.jsx)(xt,{size:16}),shortcut:Qr(i.properties),onSelect:()=>void ur([t])})}else{if(l&&N.push({label:O(`choose`),icon:(0,$.jsx)($e,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&N.push({id:`open`,label:O(`open`),icon:(0,$.jsx)(Et,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&N.push({id:`open_in_new_tab`,label:O(`open_in_new_tab`),icon:(0,$.jsx)(gt,{size:14}),onSelect:()=>s(n.path,!0)}),h&&N.push({id:`paste_into_folder`,label:O(`paste_into_folder`),icon:(0,$.jsx)(Ft,{size:14}),disabled:!a,onSelect:()=>h(n.path)}),k||N.push({id:`open_in_terminal`,label:O(`open_in_terminal`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void Gr(n.path)})),!k&&ge&&n&&!n.isDirectory&&T&&N.push({id:`open_as_archive`,label:O(`open_as_archive`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>T(n.path)}),!k&&oe&&ae&&N.push({id:`git`,label:O(`git`),icon:(0,$.jsx)(mt,{size:14}),separatorBefore:!0,children:je(e.paths),onSelect:()=>void 0}),!k&&Ce.length>0&&w&&N.push({id:`extract_archive`,label:O(`extract_archive`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,children:[{label:O(`extract_here`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>w(Ce,{base:`here`})},{label:O(`extract_here_and_free_the_archive_s_space`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>w(Ce,{base:`here`,deleteAfter:!0,inPlace:!0})},{label:O(`extract_here_and_unpack_the_inner_archives`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>w(Ce,{base:`here`,nested:!0})},{label:O(`extract_here_free_the_space_and_unpack_the_inner_archives`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>w(Ce,{base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:O(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>w(Ce,{base:`named`})},{label:O(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>w(Ce,{base:`auto`})},{label:O(`extract_here_and_delete`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>w(Ce,{base:`here`,deleteAfter:!0})},{label:O(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>w(Ce,{base:`named`,deleteAfter:!0})},{label:O(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>w(Ce,{base:`auto`,deleteAfter:!0})},{label:O(`extract_to`),icon:(0,$.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>w(Ce,{base:`choose`})}],onSelect:()=>void 0}),A&&!k&&ge&&n&&E&&N.push({id:`add_to_start_menu`,label:O(`add_to_start_menu`),icon:(0,$.jsx)(Qe,{size:14}),separatorBefore:!0,children:[{label:O(`add_to_user_start_menu`),icon:(0,$.jsx)(Qe,{size:14}),onSelect:()=>E(n.path,`user`,!1)},{label:O(`pin_to_user_start_menu`),icon:(0,$.jsx)(Dt,{size:14}),onSelect:()=>E(n.path,`user`,!0)},{label:O(`add_to_global_start_menu`),icon:(0,$.jsx)(Ye,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`machine`,!1)},{label:O(`pin_to_global_start_menu`),icon:(0,$.jsx)(Dt,{size:14}),onSelect:()=>E(n.path,`machine`,!0)}],onSelect:()=>void 0}),!k&&A&&ge&&n&&!n.isDirectory){let e=[];if(de.loading)e.push({label:O(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of de.recommended)e.push({label:t.name,group:O(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(yt,{size:14}),onSelect:()=>void fr(n.path,t.path).then(e=>{e||Cr(n.path)})});for(let t of de.other)e.push({label:t.name,group:O(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(yt,{size:14}),onSelect:()=>void fr(n.path,t.path).then(e=>{e||Cr(n.path)})})}e.push({label:O(`choose_another_app`),icon:(0,$.jsx)(yt,{size:14}),separatorBefore:!0,onSelect:()=>void Cr(n.path)}),N.push({id:`open_with_2`,label:O(`open_with_2`),icon:(0,$.jsx)(yt,{size:14}),children:e,onSelect:()=>void Cr(n.path)})}if(!k&&A&&e.paths.length>0&&N.push({id:`share`,label:O(`share`),icon:(0,$.jsx)(et,{size:14}),separatorBefore:!0,onSelect:()=>void br(e.paths).then(e=>{e.ok||Pr(e.error??O(`could_not_open_the_share_sheet`))})}),k||N.push({id:`compress`,label:O(`compress`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,children:[{label:O(`compress_to_zip`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void Te(e.paths)},{label:O(`compress_to`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>te?.(e.paths,F())}],onSelect:()=>void 0}),!k&&(e?.paths.length??0)>0){let e=[{label:O(`select_link_source`),icon:(0,$.jsx)(et,{size:14}),onSelect:()=>void Le()},...ce?[{label:O(`cancel_selected_link`),icon:(0,$.jsx)(nt,{size:14}),onSelect:()=>Ja(null)}]:[],...ge&&n?n.isDirectory?[{label:O(`symbolic_link`),icon:(0,$.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`symbolic-folder`)},...A?[{label:O(`directory_junction`),icon:(0,$.jsx)(st,{size:14}),onSelect:()=>void Pe(`junction`)}]:[],{label:O(`smart_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`smart-copy`)},{label:O(`smart_mirror`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void Pe(`smart-mirror`)},{label:O(`multi_version_smart_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void Pe(`multi-version-smart-copy`)},{label:O(`hardlink_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`hard-copy`)},{label:O(`symbolic_link_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void Pe(`symbolic-copy`)}]:[{label:O(`symbolic_link`),icon:(0,$.jsx)(Zt,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`symbolic-file`)},{label:O(`hard_link`),icon:(0,$.jsx)(Zt,{size:14}),onSelect:()=>void Pe(`hard`)}]:[]];N.push({id:`create_link`,label:O(`create_link`),icon:(0,$.jsx)(et,{size:14}),children:e,onSelect:()=>void 0})}!k&&A&&e.paths.length>0&&N.push({id:`create_shortcut`,label:O(`create_shortcut`),icon:(0,$.jsx)(et,{size:14}),onSelect:()=>void Fe(e.paths)}),!k&&A&&n?.isDirectory&&M!==null&&N.push({id:`case_sensitive_names`,label:O(`case_sensitive_names`),icon:(0,$.jsx)(z,{size:14}),checked:M,onSelect:()=>void Me()}),N.push({id:`copy_as_path`,label:O(`copy_as_path`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void Ee(e.paths)}),b&&N.push({id:`add_to_file_tray`,label:O(`add_to_file_tray`),icon:(0,$.jsx)(Xt,{size:14}),onSelect:()=>b(e.paths)}),!k&&(Se?S:x)&&N.push({id:`add_to_favorites`,label:O(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,$.jsx)(qt,{size:14}):(0,$.jsx)(an,{size:14}),onSelect:()=>Se?S?.(xe):x?.(xe)}),k||N.push({id:`show_in_explorer`,label:O(A?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void Ir(xe[0])}),m&&ye.push({label:O(`cut`),icon:(0,$.jsx)(at,{size:16}),shortcut:Qr(i.cut),onSelect:()=>m(e.paths,!0)},{label:O(`copy`),icon:(0,$.jsx)(ft,{size:16}),shortcut:Qr(i.copy),onSelect:()=>m(e.paths,!1)}),ge&&n&&d&&ye.push({label:O(`rename`),icon:(0,$.jsx)(un,{size:16}),shortcut:Qr(i.rename),onSelect:()=>d(n.path)}),p&&ye.push({label:O(`delete`),icon:(0,$.jsx)(ot,{size:16}),danger:!0,shortcut:Qr(i.delete),onSelect:()=>p(e.paths)}),k||ye.push({label:O(`properties`),icon:(0,$.jsx)(xt,{size:16}),shortcut:Qr(i.properties),onSelect:()=>void ur(e.paths)})}if(A&&j.loading)N.push({id:`more_actions`,label:O(`more_actions`),icon:(0,$.jsx)(yt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(A&&j.verbs.length>0){let e={items:[],children:new Map};for(let t of j.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(Za,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Nr(_e,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(Za,{source:t(r)}),children:n(r),onSelect:()=>void 0}))],r=j.total>j.covered?` (${j.covered}/${j.total})`:``;N.push({id:`more_actions`,label:`${O(`more_actions`)}${r}`,icon:(0,$.jsx)(yt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(Ii,{items:be(),onClose:o,quick:ye,x:e.x,y:e.y})}function Za({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(Et,{size:14});case`document`:return(0,$.jsx)(gn,{size:14});case`cut`:return(0,$.jsx)(at,{size:14});case`copy`:return(0,$.jsx)(ft,{size:14});case`paste`:return(0,$.jsx)(Ft,{size:14});case`trash`:return(0,$.jsx)(ot,{size:14});case`pencil`:return(0,$.jsx)(un,{size:14});case`gear`:return(0,$.jsx)(xt,{size:14});case`star`:return(0,$.jsx)(Qe,{size:14});case`pin`:return(0,$.jsx)(Dt,{size:14});case`executable`:return(0,$.jsx)(yt,{size:14});case`share`:return(0,$.jsx)(et,{size:14});case`arrow`:return(0,$.jsx)(Et,{size:14});default:return(0,$.jsx)(St,{size:14})}}function Qa(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var $a=me();function eo({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,X.useRef)(e);a.current=e;let o=(0,X.useRef)(t);o.current=t;let s=t!==void 0;(0,X.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var to=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],no=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],ro=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],io=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],ao=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function oo({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=V(),a=(0,X.useRef)(null),[o,s]=(0,X.useState)(e),[c,l]=(0,X.useState)(t),[u,d]=(0,X.useState)(`zip`),[f,m]=(0,X.useState)(`5`),[h,g]=(0,X.useState)(`default`),[_,v]=(0,X.useState)(`none`),[y,b]=(0,X.useState)(``),[x,S]=(0,X.useState)(`0`),[C,w]=(0,X.useState)(!1);eo({onCancel:n,initialFocus:a}),(0,X.useEffect)(()=>{a.current?.select()},[]);let T=to.find(e=>e.value===u)??to[0],E=u===`zip`||u===`zipx`,ee=_!==`none`,D=E||u===`7z`,te=u===`zip`||u===`7z`,ne=async()=>{if(C||!c.trim()||!o||ee&&y.length===0)return;w(!0);let e=r({directory:o,name:c.trim(),format:u,level:T.level?Number(f):0,method:E?h:null,encryption:D?_:`none`,password:ee?y:void 0,splitSize:te?Number(x):0});n(),await e};return(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,$.jsxs)(so,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(co,{children:i(`compress_to`)}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`archive_name`)}),(0,$.jsx)(fo,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ne()}}),(0,$.jsx)(po,{children:T.extension})]}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`format`)}),(0,$.jsx)(p,{onChange:e=>d(e),options:to.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`method`)}),(0,$.jsx)(p,{disabled:!E,onChange:g,options:no.map(e=>({...e,label:i(e.label)})),value:E?h:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`encryption`)}),(0,$.jsx)(p,{disabled:!D,onChange:e=>{v(e),e===`none`&&b(``)},options:ro.map(e=>({...e,label:i(e.label)})),value:D?_:`none`,width:236,zIndex:3700})]}),ee&&(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`password`)}),(0,$.jsx)(fo,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`split_volumes`)}),(0,$.jsx)(p,{disabled:!te,onChange:S,options:io.map(e=>({...e,label:i(e.label)})),value:te?x:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`compression_level`)}),(0,$.jsx)(p,{disabled:!T.level,onChange:m,options:ao.map(e=>({...e,label:i(e.label)})),value:T.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(lo,{$stack:!0,children:[(0,$.jsx)(uo,{children:i(`destination`)}),(0,$.jsxs)(mo,{children:[(0,$.jsx)(ho,{title:o,children:o}),(0,$.jsx)(_o,{disabled:C,onClick:()=>void Zr(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(go,{children:[(0,$.jsx)(_o,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(vo,{disabled:C||!c.trim()||ee&&y.length===0,onClick:()=>void ne(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var so=B(Y)`
    width: min(490px, 100%);
    padding: 18px;
`,co=B(Ri)`
    margin: 0 0 18px;
`,lo=B.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,uo=B.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,fo=B(fe)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,po=B.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,mo=B.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,ho=B.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,go=B(Bi)`
    margin-top: 20px;
`,_o=B(F)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,vo=B(Re)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function yo({open:t,title:n,message:r,confirmLabel:i,danger:a=!1,onConfirm:o,onCancel:s}){let c=V(),l=(0,X.useRef)(null);if(eo({onCancel:s,initialFocus:l,open:t}),!t)return null;let u=a?e:F;return(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s()},children:(0,$.jsxs)(bo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Ri,{children:n}),(0,$.jsx)(xo,{children:r}),(0,$.jsxs)(Bi,{children:[(0,$.jsx)(F,{onClick:s,type:`button`,children:c(`cancel`)}),(0,$.jsx)(u,{onClick:o,ref:l,type:`button`,children:i})]})]})}),document.body)}var bo=B(Y)`
    width: min(420px, 100%);
`,xo=B.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function So({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=V(),[c,l]=(0,X.useState)(t),[u,d]=(0,X.useState)(i??r?.[0]?.value),f=(0,X.useRef)(null);eo({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,X.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(Co,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(wo,{as:`h3`,children:e}),(0,$.jsx)(To,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,$.jsx)(Eo,{children:r.map(e=>(0,$.jsx)(Do,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,$.jsxs)(Oo,{children:[(0,$.jsx)(be,{onClick:a,type:`button`,children:s(`cancel`)}),(0,$.jsx)(ko,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var Co=B(Y)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,wo=B(Ri)`
    margin-bottom: 14px;
    font-size: 13px;
`,To=B(Ne)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,Eo=B.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Do=B.button`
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
`,Oo=B(Bi)`
    margin-top: 18px;
`,ko=B(Re)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Ao({programs:t,message:n,confirmLabel:r,onCancel:i,onConfirm:a}){let o=V(),s=(0,X.useRef)(null);return eo({onCancel:i,initialFocus:s}),(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(Mo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Ri,{children:o(`the_program_is_running`)}),(0,$.jsx)(No,{children:n}),(0,$.jsx)(Po,{children:t.map(e=>(0,$.jsx)(jo,{program:e,title:o(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(Bi,{children:[(0,$.jsx)(F,{onClick:i,ref:s,type:`button`,children:o(a?`cancel`:`ok`)}),a&&(0,$.jsx)(e,{onClick:a,type:`button`,children:r??o(`delete`)})]})]})}),document.body)}function jo({program:e,title:t}){let n=ir(e.path,!1,!0);return(0,$.jsxs)(Fo,{title:e.path,children:[(0,$.jsx)(Io,{children:n?(0,$.jsx)(Lo,{alt:``,src:n}):(0,$.jsx)(Ro,{})}),(0,$.jsxs)(zo,{children:[(0,$.jsx)(Bo,{children:e.name}),(0,$.jsx)(Vo,{children:t})]})]})}var Mo=B(Y)`
    width: min(520px, 100%);
`,No=B.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Po=B.div`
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
`,Fo=B.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Io=B.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Lo=B.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Ro=B.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,zo=B.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Bo=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vo=B.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Ho=`yafm.preview.volume`,Uo=`yafm.preview.volume.audible`;function Wo(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function Go(e,t){e.volume=t,e.muted=t<=0}var Ko=null,qo=null,Jo=new Set;function Yo(){return Ko??=Wo(Ci(Ho,1)),Ko}function Xo(){if(qo===null){let e=Yo(),t=e>0?e:Wo(Ci(Uo,1));qo=t>0?t:1}return qo}function Zo(e){let t=Wo(e),n=t!==Yo();if(t>0&&t!==Xo()&&(qo=t,Ei(Uo,t)),n){Ko=t,Ei(Ho,t);for(let e of Jo)e()}}function Qo(e){return Jo.add(e),()=>{Jo.delete(e)}}function $o(){return(0,X.useSyncExternalStore)(Qo,Yo,Yo)}function es(){let e=$o();return{volume:e,changeVolume:e=>Zo(e),toggleMute:()=>Zo(e>0?0:Xo())}}function ts(e,t,n){let r=$o(),[i,a]=(0,X.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,X.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{Zo(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:Xo())}}function ns({size:e=16,...t}){return(0,$.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,$.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,$.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,$.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function rs({size:e=16,...t}){return(0,$.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,$.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,$.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function is(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var as=B.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,os=B(as)`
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
`,ss=B.button`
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
`,cs=B.div`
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
`,ls=B.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,us=B.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,ds=B.button`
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
`,fs=B.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function ps({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,$.jsxs)(fs,{"data-media-volume":``,onClick:ki,onKeyUp:ki,onPointerUp:ki,children:[(0,$.jsx)(ds,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,$.jsx)(rs,{size:15}):(0,$.jsx)(ns,{size:15})}),(0,$.jsx)(ue,{$fill:pe(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var ms=B.div`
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
`,hs=B.span`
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
`;function gs(e){return Number.isFinite(e)&&e>0?e:0}function _s(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=gs(t);return r>0?Math.min(n,r):n}var vs=.05;function ys(e,t,n,r){let i=gs(r);return e||t&&i>0&&n>=i-vs?`replay`:t?`play`:`pause`}function bs(e,t,n,r){return ys(e,t,n,r)}function xs(e){if(e.byteLength<3)return null;let t=new DataView(e),n=t.getUint8(0);if(n===1){if(e.byteLength<25)return null;let n=t.getInt32(17,!0),r=t.getInt32(21,!0),i=n*r*4;return n<=0||r<=0||e.byteLength<25+i?null:{kind:`frame`,epoch:Number(t.getBigInt64(1,!0)),ptsMs:Number(t.getBigInt64(9,!0)),width:n,height:r,offset:25,byteLength:i}}if(n===2){if(e.byteLength<21)return null;let n=t.getInt32(17,!0);return n<=0||e.byteLength<21+n?null:{kind:`audio`,epoch:Number(t.getBigInt64(1,!0)),ptsMs:Number(t.getBigInt64(9,!0)),byteLength:n,offset:21}}return null}function Ss({src:e,autoplay:t}){let n=V(),r=(0,X.useRef)(null),i=(0,X.useRef)(!1),[a,o]=(0,X.useState)(!1),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(0),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(!1),{volume:h,changeVolume:g,toggleMute:_}=es();(0,X.useEffect)(()=>{i.current=!1,o(!1),c(!1),u(0),f(0),m(!1)},[e]),(0,X.useLayoutEffect)(()=>{let e=r.current;e&&Go(e,h)},[h,e]);let v=()=>{let e=r.current;if(!e)return;let t=ys(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?e.pause():(t===`replay`&&(e.currentTime=0,f(0)),e.play().catch(()=>{r.current===e&&o(!1)}))};return p?(0,$.jsxs)(ms,{children:[(0,$.jsx)(ws,{"aria-hidden":!0,children:(0,$.jsx)(At,{size:76})}),(0,$.jsx)(hs,{children:n(`cannot_play_this_format_here`)})]}):(0,$.jsxs)(Cs,{onClick:v,onPointerEnter:()=>c(!0),onPointerLeave:()=>c(!1),children:[(0,$.jsx)(`audio`,{autoPlay:t,muted:h<=0,onCanPlay:e=>{if(!t||i.current)return;i.current=!0,Go(e.currentTarget,h);let n=e.currentTarget;n.play().catch(()=>{r.current===n&&o(!1)})},onDurationChange:e=>u(gs(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;o(!1),f(gs(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(o(!1),m(!0))},onLoadedMetadata:e=>{Go(e.currentTarget,h),u(gs(e.currentTarget.duration)),f(e.currentTarget.currentTime)},onPause:()=>o(!1),onPlay:()=>o(!0),onSeeked:e=>{f(e.currentTarget.currentTime),o(!e.currentTarget.paused)},onTimeUpdate:e=>{e.currentTarget.seeking||f(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,$.jsx)(ws,{"aria-hidden":!0,children:(0,$.jsx)(At,{size:76})}),!a&&(0,$.jsx)(ss,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),v()},title:n(`play`),type:`button`,children:(0,$.jsx)(mn,{size:28})}),(0,$.jsxs)(cs,{$visible:s,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(ls,{children:[(0,$.jsx)(`span`,{children:is(d)}),(0,$.jsx)(`span`,{children:is(l)})]}),(0,$.jsxs)(us,{children:[(0,$.jsx)(ue,{$fill:pe(d,0,l),"aria-label":n(`seek`),max:l,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=_s(Number(e.target.value),gs(t.duration));t.currentTime=n,f(n)},step:.1,type:`range`,value:Math.min(d,l)}),(0,$.jsx)(ps,{muteLabel:n(`mute`),onToggleMute:_,onVolumeChange:g,unmuteLabel:n(`unmute`),volume:h,volumeLabel:n(`volume`)})]})]})]})}var Cs=B(as)`
    cursor: pointer;
`,ws=B.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,Ts=.08,Es=24;function Ds({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=V(),[a,o]=(0,X.useState)(`connecting`),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(!1),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(0),[h,g]=(0,X.useState)(!1),{volume:_,changeVolume:v,toggleMute:y}=ts(n,r,e),b=(0,X.useRef)(null),x=(0,X.useRef)(null),S=(0,X.useRef)(null),C=(0,X.useRef)(null),w=(0,X.useRef)(!1),T=(0,X.useRef)(!1),E=(0,X.useRef)(!1),ee=(0,X.useRef)(0),D=(0,X.useRef)(0),te=(0,X.useRef)(r),ne=(0,X.useRef)(_),re=(0,X.useRef)(null),ie=(0,X.useRef)(null),ae=(0,X.useRef)([]),oe=(0,X.useRef)(0),se=(0,X.useRef)(null),O=(0,X.useRef)(!1),ce=(0,X.useRef)([]),k=(0,X.useRef)(null),le=(0,X.useRef)(0);te.current=r,ne.current=_;let A=()=>{ce.current=[],k.current=null;let e=ae.current;ae.current=[];for(let t of e){try{t.stop()}catch{}try{t.disconnect()}catch{}}oe.current=0},j=()=>{let e=re.current;if(!e){try{e=new AudioContext}catch{return null}let t=e.createGain();t.gain.value=ne.current,t.connect(e.destination),re.current=e,ie.current=t}return e.state===`suspended`&&e.resume().catch(()=>void 0),e},de=()=>{let e=ie.current;e&&(e.gain.value=ne.current)},fe=(e,t)=>{if(ne.current<=0||e.length===0)return;let n=j(),r=ie.current;if(!n||!r||n.state!==`running`)return;let i=n.createBuffer(2,e.length,48e3);i.getChannelData(0).set(e),i.getChannelData(1).set(t);let a=n.createBufferSource();a.buffer=i,a.connect(r);let o=Math.max(n.currentTime+Ts,oe.current);a.start(o),oe.current=o+i.duration,ae.current.push(a),a.onended=()=>{ae.current=ae.current.filter(e=>e!==a)}},M=e=>{if(ne.current<=0)return;let t=Math.floor(e.byteLength/4);if(t<=0)return;let n=new DataView(e),r=new Float32Array(t),i=new Float32Array(t);for(let e=0;e<t;e++){let t=e*4;r[e]=n.getInt16(t,!0)/32768,i[e]=n.getInt16(t+2,!0)/32768}fe(r,i)},me=e=>{O.current=!0,k.current=null;let t=se.current;se.current=null,t&&(t.onmessage=null,t.onerror=null,t.terminate());let n=e?[e,...ce.current]:ce.current;ce.current=[];for(let e of n)M(e.buffer)},he=()=>{let e=se.current;if(!e||k.current)return;let t=ce.current.shift();if(!t)return;let n=++le.current,r={id:n,buffer:t.buffer};try{e.postMessage(r,[t.buffer]),k.current={id:n,ptsMs:t.ptsMs}}catch{me(t)}},ge=e=>{let t=k.current;t&&t.id===e.id&&(k.current=null,fe(e.left,e.right),he())},_e=()=>{if(O.current)return null;if(se.current)return se.current;if(typeof Worker>`u`)return O.current=!0,null;let e;try{e=new Worker(new URL(`/assets/pcm.worker-B5PFQG7z.js`,``+import.meta.url),{type:`module`})}catch{return O.current=!0,null}return e.onmessage=e=>ge(e.data),e.onerror=()=>me(),se.current=e,e},ve=(e,t)=>{if(ne.current<=0)return;if(!_e()){M(e);return}let n=ce.current;n.length>=Es&&n.shift(),n.push({buffer:e,ptsMs:t}),he()},N=e=>{let t=S.current;if(t&&t.readyState===WebSocket.OPEN)try{t.send(JSON.stringify(e))}catch{}};(0,X.useLayoutEffect)(()=>{de(),_<=0?A():s&&j()},[_,s]),(0,X.useEffect)(()=>()=>{let e=se.current;se.current=null,ce.current=[],k.current=null,e&&(e.onmessage=null,e.onerror=null,e.terminate())},[]),(0,X.useEffect)(()=>{let t=!0;o(`connecting`),c(!1),u(!1),f(0),m(0),g(!1),w.current=!1,T.current=!1,E.current=!1,ee.current=0,D.current=0,C.current=null,A();let n=()=>S.current,r=b.current?.getBoundingClientRect(),i=Math.max(64,Math.min(640,Math.round(r?.width||320))),a=Math.max(48,Math.min(640,Math.round(r?.height||210))),s=()=>{if(!t||T.current)return;T.current=!0,c(!1),o(`error`),A();let e=S.current;if(S.current=null,e)try{e.close()}catch{}},l=0,d=null,p=null,h=()=>{l=0;let e=d;if(d=null,!t||!e||e.epoch!==ee.current)return;let n=x.current;if(!n)return;let{width:r,height:i}=e;(n.width!==r||n.height!==i)&&(n.width=r,n.height=i,C.current=new ImageData(r,i));let a=C.current??=new ImageData(r,i);a.data.set(new Uint8Array(e.buffer,e.offset,e.byteLength)),p??=n.getContext(`2d`),p?.putImageData(a,0,0),w.current||(w.current=!0,g(!0)),E.current||m(e.ptsMs/1e3)},_=e=>{let t=xs(e);t&&t.epoch===ee.current&&(t.kind===`frame`?(d={...t,buffer:e},l===0&&(l=requestAnimationFrame(h))):ve(e.slice(t.offset,t.offset+t.byteLength),t.ptsMs))},v=e=>{let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case`ready`:{let e=typeof t.width==`number`?t.width:0,n=typeof t.height==`number`?t.height:0,r=x.current;r&&e>0&&n>0&&(r.width=e,r.height=n,C.current=new ImageData(e,n));let i=gs(t.duration??0);D.current=i,f(i),o(`ready`),te.current&&(E.current=!1,ne.current>0&&j(),N({type:`play`}),c(!0));break}case`end`:if(typeof t.epoch==`number`&&t.epoch!==ee.current)break;E.current=!0,l!==0&&(cancelAnimationFrame(l),l=0),d=null,c(!1),m(D.current),A();break;case`error`:s()}};return(async()=>{let n=await _n();if(!t)return;if(!n){s();return}let r;try{r=new WebSocket(`${n}/video?path=${encodeURIComponent(e)}&width=${i}&height=${a}`)}catch{s();return}r.binaryType=`arraybuffer`,S.current=r,r.onmessage=e=>{t&&(typeof e.data==`string`?v(e.data):e.data instanceof ArrayBuffer&&_(e.data))},r.onerror=()=>s(),r.onclose=()=>s()})(),()=>{t=!1,l!==0&&(cancelAnimationFrame(l),l=0),d=null;let e=n();if(S.current=null,e){if(e.readyState===WebSocket.OPEN)try{e.send(JSON.stringify({type:`close`}))}catch{}try{e.close()}catch{}}A();let r=re.current;re.current=null,ie.current=null,r&&r.close().catch(()=>void 0)}},[e]);let ye=()=>{if(a===`ready`){if(s&&!E.current)c(!1),N({type:`pause`}),A();else{if(E.current){E.current=!1;let e=++ee.current;m(0),A(),N({type:`seek`,t:0,epoch:e})}ne.current>0&&j(),N({type:`play`}),c(!0)}}},be=e=>{if(a!==`ready`)return;let t=_s(e,D.current),n=++ee.current;E.current=!1,m(t),A(),N({type:`seek`,t,epoch:n})};return a===`error`?(0,$.jsxs)(ms,{children:[t?(0,$.jsx)(`img`,{alt:``,src:t}):(0,$.jsx)(Zt,{size:64}),(0,$.jsx)(hs,{children:i(`cannot_play_this_format_here`)})]}):(0,$.jsxs)(os,{onClick:ye,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),ref:b,children:[!h&&(t?(0,$.jsx)(ms,{children:(0,$.jsx)(`img`,{alt:``,src:t})}):(0,$.jsx)(Zt,{size:64})),(0,$.jsx)(`canvas`,{ref:x}),a===`ready`&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ss,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),ye()},title:i(`play`),type:`button`,children:(0,$.jsx)(mn,{size:28})}),(0,$.jsxs)(cs,{$visible:l,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(ls,{children:[(0,$.jsx)(`span`,{children:is(p)}),(0,$.jsx)(`span`,{children:is(d)})]}),(0,$.jsxs)(us,{children:[(0,$.jsx)(ue,{$fill:pe(p,0,d||0),"aria-label":i(`seek`),max:d||0,min:0,onChange:e=>be(Number(e.target.value)),step:.1,type:`range`,value:Math.min(p,d||0)}),(0,$.jsx)(ps,{muteLabel:i(`mute`),onToggleMute:y,onVolumeChange:v,unmuteLabel:i(`unmute`),volume:_,volumeLabel:i(`volume`)})]})]})]})]})}var Os=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),ks=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),As=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),js=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Ms=new Set([...As,...js]),Ns=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Ps({info:e,width:t,onWidth:n,onWidthCommit:r,open:i=!0,platform:a,videoAudio:o,videoAutoplay:s,selectionNote:c,emptyNote:l}){let u=V(),d=(0,X.useSyncExternalStore)(An,kn,kn)?.previewAudioAutoplay??!1,[f,p]=(0,X.useState)(null),[m,h]=(0,X.useState)(!1),g=a===`windows`,[_,v]=(0,X.useState)(!1),[y,b]=(0,X.useState)(!1),[x,S]=(0,X.useState)(0),[C,w]=(0,X.useState)(0),[T,E]=(0,X.useState)(null),[ee,D]=(0,X.useState)(!1),[te,ne]=(0,X.useState)(!1),ie=(0,X.useRef)(null),ae=(0,X.useRef)(null),oe=(0,X.useRef)(null),se=(0,X.useRef)(null),O=(0,X.useRef)(n);O.current=n;let ce=(0,X.useRef)(r);ce.current=r;let[k,le]=(0,X.useState)(()=>{let e=Ci(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,X.useEffect)(()=>()=>{oe.current?.frame&&cancelAnimationFrame(oe.current.frame),se.current?.frame&&cancelAnimationFrame(se.current.frame),oe.current=null,se.current=null},[]);let A=i?e?.path??null:null,j=$n(A),de=A?re(A)?j:A:null,fe=e?Fs(e.name):``,M=!!e&&!e.isDirectory&&Os.has(fe),me=!!e&&!e.isDirectory&&ks.has(fe),he=!!e&&!e.isDirectory&&Ms.has(fe),ge=!!e&&!e.isDirectory&&Ns.has(fe),_e=!!e&&!e.isDirectory&&fe===`pdf`,ve=Rn(M?de:null,512,e?.modified??0),N=he&&As.has(fe),ye=Rn(he&&!N?de:null,1024,e?.modified??0),be=Yn(N?de:null,e?.modified??0,fe),P=Yn(M||me?de:null,e?.modified??0,fe),xe=or(_e?de:null,e?.modified??0),Se=ir(!M&&!me&&!he&&!ge&&!_e?de:null,e?.isDirectory??!1),{volume:Ce,changeVolume:F,toggleMute:we}=ts(o,s,P);if((0,X.useEffect)(()=>{p(null),h(!1),v(!1),b(!1),S(0),w(0)},[P]),(0,X.useEffect)(()=>{p(null),h(!1),ne(!1)},[A,o,a]),(0,X.useLayoutEffect)(()=>{let e=ie.current;e&&Go(e,Ce)},[Ce,P]),(0,X.useEffect)(()=>{if(!de||!ge){E(null),D(!1);return}let e=!0;return D(!0),E(null),Dn(de).then(t=>{e&&(E(t),D(!1))},()=>{e&&(E({text:null,truncated:!1,error:u(`could_not_read_this_file`)}),D(!1))}),()=>{e=!1}},[de,ge]),!e&&!l)return null;let Te=()=>{n(320),r?.(320)},Ee=e=>{let n=ae.current?.getBoundingClientRect().width??t;oe.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},De=e=>{let t=oe.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,O.current(t.latest))})))},Oe=e=>{let t=oe.current;oe.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,O.current(t.latest)),t.moved&&ce.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},ke=e=>{se.current={y:e.clientY,height:k,latest:k,applied:k,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ae=e=>{let t=se.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,le(t.latest))})))},je=e=>{let t=se.current;se.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,le(t.latest)),t.moved&&Ei(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(Is,{$open:i,children:[i&&(0,$.jsx)(Ls,{onPointerDown:Ee,onPointerMove:De,onPointerUp:Oe,onDoubleClick:Te,title:u(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(Rs,{$open:i,ref:ae,style:{width:i?t:0},children:(0,$.jsxs)(zs,{children:[(0,$.jsx)(st,{size:56}),(0,$.jsx)(`span`,{children:l})]})})]});let Me=()=>{let e=ie.current;if(!e)return;let t=bs(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?e.pause():(t===`replay`&&(e.currentTime=0,w(0)),e.play().catch(()=>{ie.current===e&&v(!1)}))};return(0,$.jsxs)(Is,{$open:i,children:[i&&(0,$.jsx)(Ls,{onPointerDown:Ee,onPointerMove:De,onPointerUp:Oe,onDoubleClick:Te,title:u(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Rs,{$open:i,ref:ae,style:{width:i?t:0},children:[(0,$.jsx)(Bs,{style:{height:k},children:M?P?m?ve?(0,$.jsx)(`img`,{alt:``,src:ve}):(0,$.jsx)(Zt,{size:64}):f===P?(0,$.jsx)(Ds,{path:de,poster:ve,videoAudio:o,videoAutoplay:s},P):(0,$.jsxs)(os,{onPointerEnter:()=>b(!0),onPointerLeave:()=>b(!1),children:[(0,$.jsx)(`video`,{autoPlay:s,controls:!1,muted:Ce<=0,onClick:Me,onDurationChange:e=>S(gs(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;v(!1),w(gs(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(v(!1),g?p(P):h(!0))},onLoadedMetadata:e=>{Go(e.currentTarget,Ce),S(gs(e.currentTarget.duration)),w(e.currentTarget.currentTime)},onPause:()=>v(!1),onPlay:e=>{Go(e.currentTarget,Ce),v(!0)},onSeeked:e=>{w(e.currentTarget.currentTime),v(!e.currentTarget.paused)},onTimeUpdate:e=>{e.currentTarget.seeking||w(e.currentTarget.currentTime)},playsInline:!0,poster:ve??void 0,preload:`metadata`,ref:ie,src:P},P),(0,$.jsx)(ss,{$play:!0,$visible:!_,onClick:Me,title:u(`play`),type:`button`,children:(0,$.jsx)(mn,{size:28})}),(0,$.jsxs)(cs,{$visible:y,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(ls,{children:[(0,$.jsx)(`span`,{children:is(C)}),(0,$.jsx)(`span`,{children:is(x)})]}),(0,$.jsxs)(us,{children:[(0,$.jsx)(ue,{$fill:pe(C,0,x||0),"aria-label":u(`seek`),max:x||0,min:0,onChange:e=>{let t=ie.current;if(!t)return;let n=_s(Number(e.target.value),gs(t.duration));t.currentTime=n,w(n)},step:.1,type:`range`,value:Math.min(C,x||0)}),(0,$.jsx)(ps,{muteLabel:u(`mute`),onToggleMute:we,onVolumeChange:F,unmuteLabel:u(`unmute`),volume:Ce,volumeLabel:u(`volume`)})]})]})]}):ve?(0,$.jsx)(`img`,{alt:``,src:ve}):(0,$.jsx)(Zt,{size:64}):me?P?(0,$.jsx)(Ss,{autoplay:d,src:P}):(0,$.jsx)(Zt,{size:64}):he&&(be??ye)?(0,$.jsx)(Vs,{children:(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:be??ye})}):_e&&xe&&!te?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ne(!0),src:xe}):_e?(0,$.jsx)(Zt,{size:64}):ge?(0,$.jsx)(Us,{children:ee||!T?(0,$.jsx)(Gs,{children:u(`loading`)}):T.error?(0,$.jsx)(Gs,{children:T.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ws,{children:T.text}),T.truncated&&(0,$.jsx)(Gs,{children:u(`showing_the_first_256_kb`)})]})}):Se?(0,$.jsx)(`img`,{alt:``,src:Se}):e.isDirectory?(0,$.jsx)(st,{size:64}):(0,$.jsx)(Zt,{size:64})}),(0,$.jsx)(Hs,{onDoubleClick:()=>{le(210),Ei(`yafm.preview.media.height`,210)},onPointerDown:ke,onPointerMove:Ae,onPointerUp:je,title:u(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Ks,{children:[(0,$.jsx)(qs,{title:e.path,children:e.name}),c&&(0,$.jsx)(Js,{children:c}),(0,$.jsx)(Ys,{children:e.fields.map(e=>(0,$.jsxs)(Xs,{children:[(0,$.jsx)(Zs,{children:e.label}),(0,$.jsx)(Qs,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(Na,{value:e.time})})]},e.label))})]})]})]})}function Fs(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var Is=B.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Ls=B.div`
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
`,Rs=B.aside`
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
`,zs=B.div`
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
`,Bs=B.div`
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
`,Vs=B.div`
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
`,Hs=B.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Us=B.div`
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
`,Ws=B.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Gs=B.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ks=B.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,qs=B.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Js=B.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Ys=B.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Xs=B.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Zs=B.span`
    color: var(--text-muted);
`,Qs=B.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function $s({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ln(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&yi[e.icon]?(0,$.jsx)($.Fragment,{children:yi[e.icon](t)}):(0,$.jsx)(st,{size:t})}var ec=`yafm.colors.saved`,tc=`yafm.colors.history`,nc=24,rc=16,ic=0,ac=new Set;function oc(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function sc(e,t){let n=Di(e),r=new Set,i=[];for(let e of n??[]){let n=oc(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function cc(){return sc(ec,nc)}function lc(){return sc(tc,rc)}function uc(){ic+=1;for(let e of ac)e()}function dc(e){let t=oc(e);if(!t)return;let n=[t,...lc().filter(e=>e!==t)].slice(0,rc);xi(tc,n),uc()}function fc(e){let t=oc(e);if(!t)return;let n=[t,...cc().filter(e=>e!==t)].slice(0,nc);xi(ec,n),uc()}function pc(e){let t=oc(e);t&&(xi(ec,cc().filter(e=>e!==t)),uc())}function mc(e){return ac.add(e),()=>{ac.delete(e)}}function hc(){let e=(0,X.useSyncExternalStore)(mc,()=>ic);return(0,X.useMemo)(()=>({saved:cc(),history:lc()}),[e])}function gc(e){let t=oc(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function _c({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function vc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function yc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function bc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=V(),s=(0,X.useRef)(null),c=(0,X.useRef)(null),l=(0,X.useRef)(null),u=(0,X.useRef)(!1),d=(0,X.useRef)(!1),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(null),g=gc(e)??{r:0,g:0,b:0},[_,v]=(0,X.useState)(()=>vc(g)),[y,b]=(0,X.useState)(e),{saved:x,history:S}=hc(),C=_c(yc(_)),w=yc(_),[T,E]=(0,X.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),ee=(0,X.useRef)(C);ee.current=C;let D=(0,X.useCallback)(()=>{p(!1),d.current&&=(dc(ee.current),!1)},[]),te=e=>{v(e);let n=_c(yc(e));b(n),d.current=!0,t(n)},ne=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||te(vc({...w,[e]:n}))},re=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,X.useEffect)(()=>{if(f)return;let t=gc(e);t&&(v(vc(t)),b(e))},[e,f]),(0,X.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,X.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,X.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||D()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),D())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,D),window.addEventListener(`resize`,D),document.addEventListener(`scroll`,D,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,D),window.removeEventListener(`resize`,D),document.removeEventListener(`scroll`,D,!0)}},[f,D]);let ie=()=>{if(n)return;if(f){D();return}let t=gc(e);t&&(v(vc(t)),b(e)),p(!0)},ae=(0,X.useRef)(0),oe=(0,X.useRef)(null),se=(0,X.useRef)(te);se.current=te;let O=(e,t,n)=>{let r=l.current?.getBoundingClientRect();if(!r)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(t-r.top)/r.height));se.current({h:n,s:i,v:a})},ce=e=>{oe.current={x:e.clientX,y:e.clientY,h:_.h},ae.current===0&&(ae.current=requestAnimationFrame(()=>{ae.current=0;let e=oe.current;oe.current=null,e&&O(e.x,e.y,e.h)}))},k=()=>{ae.current!==0&&(cancelAnimationFrame(ae.current),ae.current=0);let e=oe.current;oe.current=null,e&&O(e.x,e.y,e.h)};(0,X.useEffect)(()=>()=>{ae.current!==0&&cancelAnimationFrame(ae.current),ae.current=0,oe.current=null},[]);let le=e=>{let n=gc(e);n&&(v(vc(n)),b(e),ee.current=e,d.current=!1,t(e),dc(e),p(!1))},A=oc(e)??C;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(xc,{$variant:a,"aria-label":i??r,disabled:n,onClick:ie,ref:s,title:r,type:`button`,children:(0,$.jsx)(Sc,{$color:A})}),f&&m&&(0,$a.createPortal)((0,$.jsxs)(Cc,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(wc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ce(e)},onPointerMove:e=>{u.current&&ce(e)},onPointerUp:e=>{u.current=!1,k(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},onPointerCancel:e=>{u.current=!1,k(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)(Tc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:A}})}),(0,$.jsx)(Ec,{$fill:pe(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>te({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(Dc,{children:[(0,$.jsx)(Oc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=oc(n),i=r?gc(r):null;i&&(v(vc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,$.jsx)(Nc,{onClick:()=>fc(C),title:o(`save_color`),type:`button`,children:(0,$.jsx)(gt,{size:11})})]}),(0,$.jsx)(kc,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(Ac,{children:[(0,$.jsx)(jc,{children:e.toUpperCase()}),(0,$.jsx)(Mc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>re(e),onChange:t=>ne(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,$.jsxs)(Pc,{children:[(0,$.jsx)(Fc,{children:o(`saved_colors`)}),(0,$.jsx)(Ic,{children:x.map(e=>(0,$.jsxs)(Lc,{children:[(0,$.jsx)(Rc,{$color:e,onClick:()=>le(e),title:e,type:`button`}),(0,$.jsx)(zc,{onClick:t=>{t.stopPropagation(),pc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(nt,{size:8})})]},e))})]}),S.length>0&&(0,$.jsxs)(Pc,{children:[(0,$.jsx)(Fc,{children:o(`color_history`)}),(0,$.jsx)(Ic,{children:S.map(e=>(0,$.jsx)(Rc,{$color:e,onClick:()=>le(e),title:e,type:`button`},e))})]})]}),document.body)]})}var xc=B.button`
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
`,Sc=B.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Cc=B.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Qt}
    ${on}
`,wc=B.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Tc=B.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Ec=B(ue)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,Dc=B.div`
    display: flex;
    gap: 5px;
`,Oc=B(fe)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,kc=B.div`
    display: flex;
    gap: 5px;
`,Ac=B.label`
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
`,jc=B.span`
    color: var(--text-muted);
    font-size: 9px;
`,Mc=B.input`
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
`,Nc=B.button`    display: grid;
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
`,Pc=B.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Fc=B.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Ic=B.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Lc=B.div`
    position: relative;
`,Rc=B.button`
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
`,zc=B.button`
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

    ${Lc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Bc=`#64748b`;function Vc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Hc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=V(),[c,l]=(0,X.useState)(``),[u,d]=(0,X.useState)(`#2dd4bf`),f=(0,X.useRef)(null);Me(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,$a.createPortal)((0,$.jsxs)(Uc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(Wc,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(Gc,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(nt,{size:11})})]}),(0,$.jsxs)(Kc,{children:[p.length===0&&(0,$.jsx)(Yc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)(qc,{children:[(0,$.jsx)(bc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)(Jc,{$color:t,$ink:Vc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)($e,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(Xc,{children:[(0,$.jsx)(bc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)(Zc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(Qc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Uc=B.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${on}
`,Wc=B.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Gc=B.button`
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
`,Kc=B.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,qc=B.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Jc=B.button`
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
`,Yc=B.span`
    font-size: 11px;
    color: var(--text-muted);
`,Xc=B.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,Zc=B(fe)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,Qc=B.button`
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
`;function $c({path:e,name:t,isDirectory:n,size:r=18}){let i=ir(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(st,{size:r}):(0,$.jsx)(ei,{name:ni(t),size:r})}var el=`application/x-yafm-paths`,tl=[el,`text/uri-list`];function nl(e){return e?.types.some(e=>tl.includes(e.toLowerCase()))??!1}function rl(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(el);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(al).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var il=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function al(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return il?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function ol(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function sl(e,t,n=!0){e.dataTransfer.setData(el,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(ol).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function cl({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:i,currentDirectory:a,onPosition:o,onPositionCommit:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=V(),[h,g]=(0,X.useState)(()=>new Set),[_,v]=(0,X.useState)(!1),y=(0,X.useRef)(null),b=(0,X.useRef)(0),x=(0,X.useRef)(null),S=(0,X.useMemo)(()=>e.filter(e=>h.has(e.path)),[e,h]),C=(0,X.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),w=(0,X.useRef)(null);if((0,X.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=w.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&nl(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=rl(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,c]),(0,X.useEffect)(()=>()=>{b.current!==0&&cancelAnimationFrame(b.current),b.current=0,x.current=null},[]),!r)return null;let T=new Set([...e,...t].map(e=>e.path)),E=T.size>0&&[...T].every(e=>h.has(e)),ee=T.size,D=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},te=()=>{g(E?new Set:T)},ne=e=>{y.current={x:e.clientX,y:e.clientY,left:i.x,top:i.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},re=e=>{let t=y.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));x.current={x:n,y:r},b.current===0&&(b.current=requestAnimationFrame(()=>{b.current=0,x.current&&o(x.current)}))},ie=e=>{if(y.current){if(y.current=null,b.current!==0&&(cancelAnimationFrame(b.current),b.current=0),x.current){let e=x.current;x.current=null,o(e),s?.(e)}v(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},ae=()=>{let e=S.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},oe=()=>{let e=S.map(e=>e.path);e.length!==0&&f(e)},se=()=>{let e=new Map;for(let t of S)e.set(t.path,!0);for(let t of C)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,a,!0),r.length>0&&p(r,a,!1),g(new Set)},O=(e,t)=>{let n=h.has(e.path);return(0,$.jsxs)(yl,{$checked:n,draggable:!0,onClick:()=>D(e.path),onDragStart:r=>{sl(r,n&&h.size>0?[...new Set([...S,...C].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,$.jsx)(bl,{$checked:n,onClick:t=>{t.stopPropagation(),D(e.path)},type:`button`,children:n&&(0,$.jsx)($e,{size:8})}),(0,$.jsx)($c,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,$.jsxs)(xl,{children:[(0,$.jsx)(Sl,{children:e.name}),(0,$.jsx)(Cl,{children:le(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},ce=e=>{nl(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(ll,{$dragging:_,"data-tray":`true`,ref:w,style:{left:i.x,top:i.y},onDragEnter:ce,onDragOver:ce,onDrop:e=>{let{paths:t}=rl(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,$.jsxs)(ul,{onPointerDown:ne,onPointerMove:re,onPointerUp:ie,children:[(0,$.jsxs)(dl,{children:[(0,$.jsx)(Xt,{size:12}),m(`tray`),(0,$.jsx)(ge,{filled:!0,padding:`0 5px`,tone:`count`,children:ee})]}),(0,$.jsxs)(fl,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(pl,{onClick:te,title:m(E?`select_none`:`select_all`),type:`button`,children:m(E?`none`:`all`)}),(0,$.jsx)(pl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,$.jsx)(ml,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]})]}),(0,$.jsxs)(hl,{children:[(0,$.jsxs)(_l,{children:[m(`in_this_app`),(0,$.jsx)(ge,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,$.jsx)(gl,{children:m(`drag_files_or_folders_here`)}),e.map(e=>O(e,!0)),t.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(_l,{$clipboard:!0,children:[m(`clipboard`),(0,$.jsx)(ge,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,$.jsx)(vl,{children:m(`cut`)})]}),t.map(e=>O(e,n))]})]}),(0,$.jsxs)(wl,{children:[(0,$.jsx)(Tl,{$plain:!0,disabled:S.length===0,onClick:oe,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,$.jsx)(Tl,{disabled:h.size===0||!a,onClick:se,type:`button`,children:m(`move_here`)}),(0,$.jsx)(Tl,{$danger:!0,disabled:S.length===0,onClick:ae,type:`button`,children:m(`remove`)})]})]})}var ll=B.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Qt}
    ${on}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,ul=B.div`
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
`,dl=B.span`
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
`,fl=B.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,pl=B.button`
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
`,ml=B.button`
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
`,hl=B.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,gl=B.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,_l=B.div`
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
`,vl=B.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,yl=B.div`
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
`,bl=B.button`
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
`,xl=B.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Sl=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cl=B.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wl=B.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Tl=B.button`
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
`,El=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Dl(e,t){return wi(e,t)}function Ol(e,t){return!!e&&(t===`modified`||t===`created`)}function kl(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function Al(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:El.compare(String(t),String(r));return i?-a:a}function jl(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function Ml(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function Nl(e){return{labels:e.labels,fields:Ml(e)}}function Pl(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function Fl(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!Dl(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(Ol(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=kl(t,o,n.sort));s.sort((t,r)=>Al(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function Il(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!Dl(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(Ol(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=kl(t,r,i.sort)}for(let e of l)d[e]=kl(t,e,i.sort);l.sort((e,t)=>Al(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];Al(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function Ll(e,t){return e.isDirectory?Ta(t,e.fullPath,e.name):e.name}function Rl(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return zl(a,e,0,e.length,t,n,r,i),a}function zl(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?Ta(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Da(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function Bl(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=Ll(e[r],t);return n}function Vl(e,t,n,r,i){for(let a=n;a<r;a++)e.push(Ll(t[a],i))}var Hl=null,Ul=!1,Wl=1,Gl=new Map;function Kl(){return!Ul&&typeof Worker<`u`}function ql(){Ul=!0;let e=Hl;if(Hl=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Gl.values()];Gl.clear();for(let e of t)e.onFailed()}function Jl(){if(Hl)return Hl;if(Ul||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-CR0E55-Z.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Gl.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Gl.delete(t.client),n.onFailed()))},e.onerror=()=>ql(),e.onmessageerror=()=>ql(),Hl=e,e}catch{return Ul=!0,null}}function Yl(e,t){if(!Jl())return null;let n=Wl++;Gl.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{Hl?.postMessage(e)}catch{ql()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Gl.delete(n),Hl)){let e={type:`dispose`,client:n};try{Hl.postMessage(e)}catch{}}}}}var Xl=200,Zl=3e3,Ql=new Set,$l={},eu=`yafm.columnWidths`,tu=64,nu=720,ru=160;function iu({listing:e,loading:n,error:r,find:i=Si,view:o,showImages:s,imageStripHeight:c=190,onImageStripHeight:l,onSort:u,onSetTags:f,onOpen:p,onOpenFile:m,onSelectEntry:h,onOpenExternally:_,showCheckboxes:v=!0,openOnSingleClick:y=!1,shortcuts:b=ci(),enableShortcuts:x=!0,refreshToken:C=0,onRefresh:w,onRename:ee,onClipboardChanged:D,cutPaths:te=Ql,onTransfer:re,onAddToTray:ie,platform:ae,onAddFavorite:oe,onRemoveFavorite:se,favoritePaths:ce,onExtractArchive:k,onOpenAsArchive:le,onAddToStartMenu:A,onPaste:ue,confirmDelete:de=!1,previewVideoAudio:fe=!1,previewVideoAutoplay:M=!0,showDetails:pe=!0,onPreviewInfo:me,onActivate:he,groupOf:ge,onGridScroll:ve,gridFooter:N,allowBackgroundMenu:ye=!0,readOnly:be=!1,onSelectionChange:P,onSelectionCountChange:xe,selectionMenuRequest:Se,selectionMenuId:Ce,singleSelect:F=!1,pendingRename:we=null,pendingRenameToken:Oe=0,selectMatchesToken:ke=0,selectRequest:Ae=null,onLoadMore:je,onLoadRest:Me,onEnsureComplete:Ne,busyPaths:Pe=$l}){let I=V(),Fe=Ca(),Ie=(0,X.useRef)(null),Le=(0,X.useRef)(null),Re=(0,X.useRef)(null),ze=(0,X.useRef)(0),Be=(0,X.useRef)(null),Ve=(0,X.useRef)(null),He=(0,X.useRef)(0),Ke=(0,X.useRef)(null),[L,Je]=(0,X.useState)({top:0,height:640}),R=(0,X.useRef)(null),Ye=(0,X.useRef)(!1),Xe=(0,X.useRef)(!1),Ze=(0,X.useRef)(null),Qe=(0,X.useRef)(null),[et,z]=(0,X.useState)(null),tt=Ge(c,l),[nt,rt]=(0,X.useState)(Xl),[it,at]=(0,X.useState)(()=>new Set),[ot,st]=(0,X.useState)(()=>Di(eu)??{}),ct=(0,X.useRef)(it),lt=(0,X.useRef)([]);ct.current=it,(0,X.useEffect)(()=>P?.([...it]),[it,P]),(0,X.useEffect)(()=>xe?.(it.size),[it,xe]),(0,X.useEffect)(()=>{let e=Se;if(!e||e.token===ft.current)return;ft.current=e.token;let t=[...ct.current].filter(e=>!ba(Pe,e));t.length!==0&&(dt({x:e.x,y:e.y,paths:t,background:!1}),Rr().then(Ot,()=>Ot(!1)))},[Pe,Se]);let[ut,dt]=(0,X.useState)(null),ft=(0,X.useRef)(0),[pt,mt]=(0,X.useState)(null),[ht,gt]=(0,X.useState)(null),[_t,vt]=(0,X.useState)(null),[yt,bt]=(0,X.useState)(null),xt=(0,X.useRef)(yt);xt.current=yt;let St=(0,X.useRef)(0),B=(0,X.useRef)(he);B.current=he;let[Ct,wt]=(0,X.useState)(()=>{let e=Ci(`yafm.preview.width`,320);return e>=220?e:320}),Tt=(0,X.useCallback)(e=>{wt(e)},[]),Et=(0,X.useCallback)(e=>{Ei(`yafm.preview.width`,e)},[]),[Dt,Ot]=(0,X.useState)(!1),kt=(0,X.useCallback)((e,t)=>{let n=[...ct.current];n.length!==0&&(dt({x:e,y:t,paths:n,background:!1}),Rr().then(Ot,()=>Ot(!1)))},[]);(0,X.useEffect)(()=>{if(Ce)return Mi(Ce,it.size>0?kt:null),()=>Mi(Ce,null)},[Ce,it,kt]),(0,X.useEffect)(()=>{at(new Set),bt(null),dt(null),R.current=null},[e?.path]),(0,X.useEffect)(()=>{at(new Set),bt(null),R.current=null},[C]);let At=i.query.length>0,jt=(0,X.useMemo)(()=>_e.filter(e=>o.columns?.includes(e.id)),[o.columns]),Mt=o.columns?.includes(`linkTarget`)??!1,Nt=(0,X.useCallback)(e=>Math.min(nu,Math.max(tu,ot[e.id]??e.width)),[ot]),Pt=(0,X.useMemo)(()=>`minmax(160px, 1fr) ${jt.map(e=>`${Nt(e)}px`).join(` `)}`.trim(),[jt,Nt]),Ft=(0,X.useRef)(null),It=(0,X.useRef)(null),Lt=()=>Math.floor(It.current?.getBoundingClientRect().width??ru),Rt=e=>{let t=jt[0];t&&(e.preventDefault(),e.stopPropagation(),Ft.current={left:{id:t.id,start:Nt(t)},startX:e.clientX,nameStart:Lt()})},zt=(e,t)=>{let n=jt[t],r=jt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Ft.current={left:{id:n.id,start:Nt(n)},right:{id:r.id,start:Nt(r)},startX:e.clientX,nameStart:0})},Bt=e=>st(t=>{let n={...t};return delete n[e],xi(eu,n),n});(0,X.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Ft.current;if(!n)return;let r=t-n.startX;st(e=>{if(!n.right){let t=Math.max(0,n.nameStart-ru),i=Math.min(Math.min(nu,n.left.start+t),Math.max(tu,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(nu,Math.max(tu,n.left.start+r)),a=Math.min(Math.min(nu,t-tu),Math.max(Math.max(tu,t-nu),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Ft.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Ft.current&&(e!==0&&(cancelAnimationFrame(e),n()),Ft.current=null,st(e=>(xi(eu,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,X.useEffect)(()=>{let e=()=>st(()=>(xi(eu,{}),{}));return window.addEventListener(qe,e),()=>window.removeEventListener(qe,e)},[]);let Vt=(0,X.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Ht=i?.mode??`dim`,Ut=(0,X.useDeferredValue)(Vt),Wt=(0,X.useMemo)(()=>({searching:At,query:Ut,mode:Ht,sort:o.sort,descending:o.sortDescending,ordered:e?.ordered??!1}),[At,Ut,Ht,o.sort,o.sortDescending,e?.ordered]),Gt=(0,X.useMemo)(()=>jl(Wt),[Wt]),[Kt,qt]=(0,X.useState)(!1),[Jt,Yt]=(0,X.useState)(null),H=(0,X.useRef)(null),Xt=(0,X.useRef)(0),Zt=(0,X.useRef)(``),Qt=(0,X.useRef)(null),$t=(0,X.useRef)(0),en=(0,X.useRef)(null),tn=(e?.entries.length??0)>8e3&&!Kt&&Kl(),U=(0,X.useMemo)(()=>{if(!e)return null;let t=o.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,Fe,I],r=en.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),a=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&a&&(!t||r.types))return e.entries.length>r.entries.length&&zl(r.data,e.entries,r.entries.length,e.entries.length,e,Fe,I,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let s=t||(r?.types??!1),c=Rl(e.entries,e,Fe,I,s),l=++$t.current;return en.current={shape:n,entries:e.entries,data:c,generation:l,types:s},{data:c,generation:l,count:e.entries.length,types:s}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,o.sort===`type`,Fe,I]),nn=(0,X.useRef)(U);nn.current=U,(0,X.useEffect)(()=>{if(!tn||H.current)return;let e=Yl(e=>{e.generation===nn.current?.generation&&e.request===Xt.current&&Yt({...e,specKey:Zt.current})},()=>qt(!0));e?(H.current=e,Qt.current=null,Yt(null)):qt(!0)},[tn]),(0,X.useEffect)(()=>{let e=H.current;if(!tn||!e||!U)return;let t=Qt.current;!t||t.generation!==U.generation?(e.snapshot(U.generation,Nl(U.data)),Qt.current={generation:U.generation,length:U.count}):t.length<U.count?(e.append(U.generation,Pl(U.data,t.length,U.count)),Qt.current={generation:U.generation,length:U.count}):t.length>U.count&&(e.snapshot(U.generation,Nl(U.data)),Qt.current={generation:U.generation,length:U.count})},[tn,U?.generation,U?.count]),(0,X.useEffect)(()=>{let e=H.current;if(!tn||!e||!U)return;let t=++Xt.current;Zt.current=Gt,e.query(U.generation,t,Wt)},[tn,U?.generation,U?.count,Wt,Gt]),(0,X.useEffect)(()=>()=>{H.current?.dispose(),H.current=null,Qt.current=null},[]);let rn=(0,X.useRef)(null),an=(0,X.useMemo)(()=>{if(!U||tn)return null;let e=rn.current,t=U.data;if(e&&e.generation===U.generation&&e.specKey===Gt&&e.matched.length<=U.count){if(e.matched.length<U.count){let n=Il(t.labels,t,e,e.matched.length,Wt);return rn.current={generation:U.generation,specKey:Gt,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=Fl(t.labels,t,Wt);return rn.current={generation:U.generation,specKey:Gt,order:n.order,matched:n.matched},n},[U,tn,Wt,Gt]),on=tn&&!(Jt&&U&&Jt.generation===U.generation&&Jt.specKey===Gt&&Jt.matched.length===U.count),sn=(0,X.useRef)(null),cn=(0,X.useRef)(!1),W=(0,X.useMemo)(()=>{if(!e||!U)return cn.current=!1,[];let t=Jt,n=tn&&t!==null&&t.generation===U.generation&&t.specKey===Gt&&t.matched.length===U.count;if(tn&&!n){let t=sn.current,n=t!==null&&t.path===e.path&&t.entries.length<=e.entries.length&&(t.entries===e.entries||t.entries.length===0||t.entries[0]===e.entries[0]&&t.entries[t.entries.length-1]===e.entries[t.entries.length-1]);return cn.current=!n,n&&t?t.rows:[]}let r=tn?t===null?null:{order:t.order,matched:t.matched}:an;if(!r)return cn.current=!1,[];cn.current=!1;let i=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,a=e.repositories?new Set(e.repositories):null,o=[e.path,e.signature,e.tags,e.git,e.repositories,Fe,te,Wt.searching,Wt.query],s=(t,n)=>{let o=t.isDirectory?wa(Fe,t.fullPath):void 0,s=o?.name||t.name;return{entry:t,place:o,label:s,ranges:Wt.searching&&r.matched[n]===1?Ai(s,Wt.query):null,tags:e.tags[t.name]??[],git:i?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(a?.has(t.name)??!1),cut:te.has(t.fullPath)}},c=sn.current,l=c!==null&&o.length===c.shape.length&&o.every((e,t)=>e===c.shape[t]),u=c!==null&&l&&c.entries.length<=e.entries.length&&(c.entries.length===0||c.entries[0]===e.entries[0]&&c.entries[c.entries.length-1]===e.entries[c.entries.length-1]),d=c&&u?c.byIndex:Array(e.entries.length),f=Array(r.order.length);for(let t=0;t<r.order.length;t++){let n=r.order[t],i=d[n];i||(i=s(e.entries[n],n),d[n]=i),f[t]=i}return sn.current={shape:o,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,Fe,te,Wt,Gt,U,tn,Jt,an]),ln=cn.current,un=n&&!e||ln;lt.current=W,(0,X.useEffect)(()=>{ke!==0&&at(new Set(lt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[ke]);let dn=Math.max(40,o.iconSize+20),fn=(je!==void 0||Me!==void 0)&&!At?Math.max(W.length,e?.total??0):W.length,pn=Math.min(Math.max(0,Math.floor(L.top/dn)-4),fn),mn=Math.min(fn,pn+Math.ceil(L.height/dn)+10),hn=Math.min(mn,W.length),gn=(0,X.useMemo)(()=>W.slice(Math.min(pn,W.length),hn),[W,pn,hn]),_n=Math.max(0,mn-Math.max(pn,W.length));(0,X.useEffect)(()=>{on||W.length===0||fn<=W.length||(pn>=W.length?Me?Me():je?.():mn>=W.length&&je?.())},[je,Me,W.length,fn,pn,mn,on]),(0,X.useEffect)(()=>{let e=Ve.current;if(!e||o.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Je({top:0,height:e.clientHeight});let t=()=>Je(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[o.mode]),(0,X.useEffect)(()=>{Je(e=>({...e,top:0})),Ve.current&&Ve.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{if(i.currentPath){if(o.mode===`list`){let e=W.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ve.current;if(e<0||!t)return;let n=e*dn;(n<t.scrollTop||n+dn>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ie.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,o.mode,W,dn]);let[vn,yn]=(0,X.useState)({section:0,line:0}),[bn,xn]=(0,X.useState)({columns:0,header:44,gap:10,margin:22}),Sn=(0,X.useRef)(null),Cn=o.mode===`grid`,wn=(0,X.useMemo)(()=>{if(!Cn)return[];if(!ge)return Fi(W,Li,e=>e.entry);let e=[];for(let t of W){let n=ge(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[W,Cn,ge]);(0,X.useLayoutEffect)(()=>{let e=Ze.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:bn.margin;xn(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,Tn]=(0,X.useState)(0);(0,X.useEffect)(()=>{let e=Ze.current;if(!e||o.mode!==`grid`)return;let t=new ResizeObserver(()=>Tn(e=>e+1));return t.observe(e),()=>t.disconnect()},[o.mode]);let En=(0,X.useMemo)(()=>{let e=o.gridSize,t=Math.max(1,bn.columns),{header:n,gap:r,margin:i}=bn,a=0;return{items:wn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===wn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[wn,bn,o.gridSize]),Dn=(0,X.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=En;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(vn.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(vn.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[En,vn]),On=(0,X.useRef)(null);(0,X.useLayoutEffect)(()=>{let e=Ze.current,t=Sn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=bu(En,Math.max(0,r-e.clientHeight/2));yn(e=>e.section===i.section&&e.line===i.line?e:i)},[En.columns,En.tile,En.header,En.gap,En.margin]),(0,X.useLayoutEffect)(()=>{let e=On.current,t=Ze.current,n=Sn.current;if(On.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[vn]);let kn=(0,X.useRef)(0),An=(0,X.useCallback)(e=>{kn.current===0&&(kn.current=requestAnimationFrame(()=>{kn.current=0;let t=Sn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Dn;if(r<a-2||r+i*1.5>a+o){let e=bu(En,Math.max(0,r-i));yn(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&je?.()}))},[En,Dn,je]);(0,X.useEffect)(()=>()=>{He.current!==0&&cancelAnimationFrame(He.current),kn.current!==0&&cancelAnimationFrame(kn.current)},[]);let jn=(0,X.useCallback)(e=>{for(let t=0;t<En.items.length;t++){let n=En.items[t].section.items.findIndex(t=>j(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/En.columns),i=En.items[t].start+(r>0?En.header+r*(En.tile+En.gap):0);return On.current={top:i},yn({section:t,line:r}),!0}return!1},[En]),Mn=(0,X.useCallback)(e=>{let t=e.filter(e=>W.some(t=>j(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=W.findIndex(e=>j(e.entry.fullPath,n));return at(new Set(t)),R.current=n,o.mode===`list`&&Ve.current&&r>=0?Ve.current.scrollTo({top:Math.max(0,r*dn-Ve.current.clientHeight/2),behavior:`instant`}):jn(n),!0},[W,dn,o.mode,jn]);(0,X.useEffect)(()=>{let e=Le.current;e&&e.length!==0&&Mn(e)&&(Le.current=null)},[Mn]);let Nn=(0,X.useRef)(0);(0,X.useEffect)(()=>{Ae&&j(Ae.directory,e?.path??``)&&Ae.token!==Nn.current&&Mn(Ae.paths)&&(Nn.current=Ae.token)},[Ae,e?.path,Mn]),(0,X.useEffect)(()=>{On.current=null,yn({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{vn.section<wn.length||(On.current=null,yn({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`}))},[wn.length,vn.section]),(0,X.useEffect)(()=>{i.currentPath&&o.mode===`grid`&&jn(i.currentPath)},[i.currentPath,jn,o.mode]);let Pn=(0,X.useMemo)(()=>s?W.filter(e=>!e.entry.isDirectory&&Ni(e.entry.name)):[],[W,s]),Fn=Pn.length,In=(0,X.useMemo)(()=>Pn.map(e=>e.entry.fullPath),[Pn]),Ln=(0,X.useMemo)(()=>Pn.slice(0,nt),[Pn,nt]),Rn=(0,X.useMemo)(()=>s?Fi(Ln,Pi,e=>e.entry):[],[Ln,s]),zn=(0,X.useMemo)(()=>Rn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Rn]),Bn=In.filter(e=>it.has(e)).length,Vn=In.length>0&&Bn===In.length,Hn=Bn>0&&!Vn;(0,X.useEffect)(()=>{rt(Xl),Re.current=null,window.clearTimeout(ze.current)},[e?.path]),(0,X.useEffect)(()=>{s&&o.mode===`list`||(Ye.current=!1)},[s,o.mode]);let Un=(0,X.useMemo)(()=>W.map(e=>e.entry.fullPath),[W]),Wn=(0,X.useMemo)(()=>Cn?wn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Un,[Un,Cn,wn]),Gn=W.length>0&&it.size>=W.length,Kn=it.size>0&&!Gn,qn=!Ne||At||(e?.entries.length??0)>=(e?.total??0),Jn=e=>{if(F)return;if(!qn){Re.current=e,Ne?.(),window.clearTimeout(ze.current),ze.current=window.setTimeout(()=>{Re.current&&(Re.current=null,at(new Set(lt.current.map(e=>e.entry.fullPath))))},Zl);return}let t=e===`rows`?Un:In;window.clearTimeout(ze.current),Re.current=null,at(new Set(t)),R.current=t[0]??null};(0,X.useEffect)(()=>{let e=Re.current;if(!e||!qn)return;window.clearTimeout(ze.current),Re.current=null;let t=e===`rows`?W.map(e=>e.entry.fullPath):In;at(new Set(t)),R.current=t[0]??null},[In,W,qn]);let Yn=()=>{F||(Gn?nr():Jn(`rows`))},Xn=(0,X.useCallback)((e,t)=>{F||e.length===0||(at(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(R.current=e[0]??null))},[F]),Zn=e?.path??``,Qn=(0,X.useCallback)((e,t)=>{if(F){R.current=t,at(new Set([t]));return}let n=e.ctrlKey||e.metaKey;at(r=>{if(e.shiftKey&&R.current!==null){let e=Un.indexOf(R.current),i=Un.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Un[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),R.current=t,e}return R.current=t,new Set([t])})},[Un,F]),$n=(0,X.useCallback)((e,t)=>{Xe.current=!1,Qn(e,t)},[Qn]),er=(0,X.useCallback)((e,t)=>{Xe.current=!0,Qn(e,t)},[Qn]),tr=(0,X.useCallback)(e=>{F?(R.current=e,at(new Set([e]))):(R.current=e,at(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[F]),nr=(0,X.useCallback)(()=>{R.current=null,Xe.current=!1,Re.current=null,window.clearTimeout(ze.current),at(new Set)},[]);(0,X.useEffect)(()=>{if(Oe===0||!we||St.current===Oe||!e?.entries.some(e=>e.fullPath===we))return;St.current=Oe,R.current=we,at(new Set([we])),bt({path:we,value:We(we)});let t=W.findIndex(e=>e.entry.fullPath===we),n=Ve.current;if(!(t<0||!n)){if(o.mode===`list`){let e=t*dn;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(we)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ve,e,we,Oe,dn,W,o.mode]),(0,X.useEffect)(()=>{if(!yt)return;let e=W.findIndex(e=>e.entry.fullPath===yt.path),t=Ve.current;if(!(e<0||!t)){if(o.mode===`list`){let n=e*dn;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(yt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ve,yt,dn,W,o.mode]);let rr=(0,X.useCallback)(()=>dt(null),[]),ir=(0,X.useCallback)((e,t)=>{ba(Pe,e.fullPath)||(e.isDirectory?p(e.fullPath,li(t)):m?.(e.fullPath,li(t)))},[Pe,p,m]),ar=(0,X.useCallback)((e,t,n)=>{ba(Pe,e.fullPath)||z({entry:e,x:t,y:n})},[Pe]),or=(0,X.useRef)(null),sr=(0,X.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=it.has(n)?[...it]:[n];r.some(e=>ba(Pe,e))?e.preventDefault():sl(e,r)},[Pe,it]),cr=(0,X.useCallback)(e=>{if(!nl(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);or.current=t?.dataset.directory===`true`?t.dataset.path??Zn:Zn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Zn]),lr=(0,X.useCallback)(e=>{if(be)return;let{paths:t,move:n}=rl(e),r=or.current??Zn;or.current=null,t.length!==0&&re&&(e.preventDefault(),re(t,r,!e.ctrlKey&&n))},[Zn,re,be]),dr=(0,X.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),be||ba(Pe,t??Zn)||!t&&!ye||t&&ba(Pe,t))return;let n=ct.current;t&&!n.has(t)&&at(new Set([t])),t&&(R.current=t);let r=t?n.has(t)?[...n]:[t]:[];dt({x:e.clientX,y:e.clientY,paths:r,background:!t}),Rr().then(Ot,()=>Ot(!1))},[ye,Pe,Zn]),fr=(0,X.useCallback)(()=>w?.(),[w]),pr=(e,t)=>{R.current=e,at(new Set([e])),t&&bt({path:e,value:We(e)}),fr()},hr=pt&&(0,$.jsx)(oo,{initialDirectory:Zn,initialName:pt.name,onCancel:()=>mt(null),onCompress:async e=>{let t=await Br(pt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Pr(t.error??I(`could_not_create_the_archive`)),!1):(pr(t.path,!1),!0)}}),gr=ht&&(0,$.jsx)(So,{confirmLabel:I(`git_commit`),initial:``,onCancel:()=>gt(null),onConfirm:e=>{let t=ht;gt(null),Ba(Zn,e,t).then(e=>{e.ok?fr():Pr(e.message??I(`git_operation_failed`))})},title:I(`git_commit_message`)}),_r=async(e,t=!1)=>{let n=e.filter(e=>!ba(Pe,e));if(n.length===0)return;let r=t;if(e.some(S)){let t=[];for(let n of e)if(!S(n))t.push(n);else{if(lt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Pr(I(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await hi(n))}catch(e){Pr(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}n=t,r=!1}await kr(n,r)&&(Ot(!0),D?.())},yr=async e=>{if(!e||ba(Pe,e))return;let t=await Wr(e);t.cancelled||(t.ok?(Le.current=t.created,fr(),ue?.()):Pr(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},br=async(e,t=!1)=>{if(!Zn)return;let n=e===null?await Or(Zn,t):await Kr(Zn,e);!n.ok||n.path===null?Pr(n.error??I(`could_not_create_the_item`)):(R.current=n.path,at(new Set([n.path])),bt({path:n.path,value:We(n.path)}),fr())},xr=e=>{ba(Pe,e.fullPath)||(at(new Set([e.fullPath])),R.current=e.fullPath,bt({path:e.fullPath,value:e.name}))},Sr=(0,X.useCallback)(e=>bt(t=>t&&{...t,value:e}),[]),Cr=(0,X.useCallback)(()=>bt(null),[]),wr=(0,X.useCallback)(async()=>{let e=xt.current;if(bt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=lt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||ba(Pe,e.path))return;let r=await mr(e.path,t);r.ok?(nr(),r.path&&ee?.(e.path,r.path),fr(),window.setTimeout(()=>fr(),250)):Pr(r.error??I(`could_not_rename_the_entry`))},[Pe,nr,ee,fr,I]),Tr=async(e,t=!1)=>{let n=e.filter(e=>!ba(Pe,e));if(n.length===0||(t||de)&&!await Er(n,t))return;let r=t,i=await Ar(n,r);if(!i.ok&&i.needsPermanent){if(!await Er(n,!0))return;r=!0,i=await Ar(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Dr(n,r,i.running??[],!1))return;i=await Ar(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Dr(n,r,i.running??[],!0);else if(i.ok)nr(),fr();else{if(i.cancelled){fr();return}Pr(i.error??I(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Er=(0,X.useCallback)((e,t)=>new Promise(n=>vt({paths:e,permanent:t,resolve:n})),[]),Dr=(0,X.useCallback)((e,t,n,r)=>new Promise(i=>vt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),jr=(0,X.useCallback)(e=>{vt(t=>(t?.resolve(e),null))},[]),Mr=(0,X.useCallback)(()=>Xe.current&&Qe.current!==null,[]),Nr=(0,X.useCallback)(()=>Mr()?zn:Wn,[Mr,zn,Wn]),Fr=(0,X.useCallback)(e=>{let t=Mr(),n=t?Qe.current:o.mode===`grid`?Ze.current:Ve.current;if(!n||!t&&o.mode===`list`&&(e===`left`||e===`right`))return;let r=Nr();if(r.length===0)return;let i=R.current&&r.includes(R.current)?R.current:it.size===1?[...it][0]:null,a=[...n.querySelectorAll(`[data-path]`)],s=i?a.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:ou(a,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(at(new Set([u])),R.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Nr,it,Mr,o.mode]);(0,X.useEffect)(()=>{if(!x||ut)return;let e=e=>{if(si(e.target))return;B.current?.();let t=Jr(e),n=[...it],r=n.length===1?W.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Fr(t.slice(5));else if(t===`home`||t===`end`){let n=Nr();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];at(new Set([r])),R.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(b,`copy`,t)&&i(()=>{n.length>0&&_r(n)}),!be&&J(b,`duplicate`,t)&&i(()=>{n.length!==0&&Zn&&vr(n,Zn,!1).then(e=>{e.ok&&(e.created.length>0&&at(new Set(e.created)),fr())})}),J(b,`cut`,t)&&i(()=>{n.length>0&&_r(n,!0)}),!be&&J(b,`paste`,t)&&i(()=>void yr(Zn)),!be&&J(b,`delete`,t)&&i(()=>{n.length>0&&Tr(n)}),!be&&J(b,`deletePermanently`,t)&&i(()=>{n.length>0&&Tr(n,!0)}),J(b,`selectAll`,t)&&i(()=>{Jn(Ye.current&&s&&In.length>0?`previews`:`rows`)}),J(b,`invertSelection`,t)&&i(()=>{at(new Set(Un.filter(e=>!it.has(e)))),R.current=Un[0]??null}),!be&&J(b,`rename`,t)&&r&&i(()=>void xr(r)),J(b,`open`,t)&&r&&!ba(Pe,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):m?.(r.fullPath)}),!be&&J(b,`newFolder`,t)&&i(()=>void br(null)),!be&&J(b,`terminal`,t)&&i(()=>void Gr(Zn)),!be&&J(b,`properties`,t)&&i(()=>void ur(n.length>0?n:Zn?[Zn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Un,Pe,_r,br,Zn,x,ut,p,m,Nr,yr,In,be,Tr,xr,W,it,b,s,Fr]);let Ir=_t?.running?(0,$.jsx)(Ao,{confirmLabel:_t.permanent?I(`delete`):I(`move`),message:_t.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:Cu(_t.programs),target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}):I(`programs_are_using_target_continue`,{programs:Cu(_t.programs),target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}),onCancel:()=>jr(!1),onConfirm:_t.blocked?void 0:()=>jr(!0),programs:_t.programs??[]}):_t?(0,$.jsx)(yo,{confirmLabel:_t.permanent?I(`delete`):I(`move`),danger:_t.permanent,message:_t.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}),onCancel:()=>jr(!1),onConfirm:()=>jr(!0),open:!0,title:_t.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,G=(0,X.useMemo)(()=>{if(!e||it.size===0)return null;let t=Un.find(e=>it.has(e));return t?W.find(e=>e.entry.fullPath===t)?.entry??null:null},[Un,e,W,it]),Lr=(0,X.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:We(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:De(t)},{label:I(`items`),value:g(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),K=(0,X.useMemo)(()=>{if(!G||!e)return null;let t=G.isDirectory?e.folderSizes[G.name]:void 0,n=e.tags[G.name]??[],r=G.name.lastIndexOf(`.`),i=r>0&&r<G.name.length-1?G.name.slice(r+1).toUpperCase():`—`;return{name:G.name,path:G.fullPath,isDirectory:G.isDirectory,size:G.size,modified:G.modified,created:G.created,fields:[{label:I(`type`),value:Da(G.name,G.isDirectory,G.linkTarget,I)},...G.isDirectory&&e.repositories?.includes(G.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...G.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:G.isDirectory?`—`:i},{label:I(`location`),value:e.path},{label:I(`full_path`),value:G.fullPath},{label:I(`size`),value:G.isDirectory?t===void 0?`—`:De(t):De(G.size)},...G.isDirectory?[{label:I(`items`),value:`${e.counts[G.name]??`—`}`}]:[],{label:I(`modified`),value:Te(G.modified),time:G.modified},{label:I(`created`),value:Te(G.created),time:G.created},{label:I(`link_status`),value:G.linkTarget==null?G.linkCount>1?I(`hard_link`):`—`:G.linkValid?`ok`:I(`broken`)},...G.linkTarget?[{label:I(`target`),value:G.linkTarget}]:[],...G.linkCount>1?[{label:I(`links`),value:String(G.linkCount)}]:[],{label:I(`attributes`),value:[G.isHidden?I(`hidden`):``,G.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[e,G,I]),q=ut?.paths.length===1?ut.paths[0]:null,zr=q?W.find(e=>e.entry.fullPath===q)?.entry:void 0,Vr=zr?{path:zr.fullPath,isDirectory:zr.isDirectory}:null,Hr=(0,X.useMemo)(()=>{let e=new Map(W.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(ut?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[ut,W]),Ur=K??Lr,qr=(0,X.useRef)(me);qr.current=me,(0,X.useEffect)(()=>{qr.current?.(Ur)},[me,Ur]);let Yr=pe&&Ur&&(0,$.jsx)(Ps,{info:Ur,onWidth:Tt,onWidthCommit:Et,platform:ae,selectionNote:it.size>1?g(I,it.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:fe,videoAutoplay:M,width:Ct});return r&&!e?(0,$.jsx)(yd,{children:(0,$.jsx)(lu,{error:r,t:I})}):!e&&!n?(0,$.jsx)(_d,{children:(0,$.jsx)(vd,{children:I(`nothing_selected`)})}):o.mode===`grid`?(0,$.jsxs)(Bu,{onPointerDown:he,children:[(0,$.jsxs)(Vu,{children:[(0,$.jsxs)(Ue,{ref:Ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||nr()},onContextMenu:e=>dr(e),onDragOver:cr,onDragStart:sr,onDrop:lr,onScroll:e=>{let t=e.currentTarget;ve?.(t),An(t)},children:[v&&W.length>0&&(0,$.jsxs)(Ee,{children:[(0,$.jsx)(t,{$checked:!F&&Gn,$partial:!F&&Kn,"aria-label":I(Gn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),Yn()},title:I(Gn?`select_none`:`select_all`),type:`button`,children:Gn?(0,$.jsx)($e,{size:10}):Kn?(0,$.jsx)(a,{}):null}),(0,$.jsx)(`span`,{children:I(Gn?`select_none`:`select_all`)})]}),un?(0,$.jsx)(O,{$size:o.gridSize,children:(0,$.jsx)(Ou,{size:o.gridSize})}):(0,$.jsxs)(`div`,{ref:Sn,children:[(0,$.jsx)(Gu,{"aria-hidden":`true`,style:{height:Dn.top}}),(0,$.jsx)(Au,{busyPaths:Pe,counts:e?.counts,currentPath:At?i.currentPath:null,groups:Dn.parts,gridSize:o.gridSize,innerRef:Ie,onContextMenu:dr,onOpen:p,onOpenFile:m,onRenameCancel:Cr,onRenameChange:Sr,onRenameCommit:wr,onSelect:$n,onToggle:tr,onTogglePaths:F?void 0:Xn,openOnSingleClick:y,renaming:yt,searching:At,selected:it,showCheckboxes:v,showTarget:Mt}),(0,$.jsx)(Gu,{"aria-hidden":`true`,style:{height:Math.max(0,Dn.total-Dn.top-Dn.height)}})]}),!n&&!ln&&e&&W.length===0&&(r?(0,$.jsx)(yd,{children:(0,$.jsx)(lu,{error:r,t:I})}):(0,$.jsx)(gd,{children:(0,$.jsx)(vd,{children:At&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`)})})),N]}),ut&&(0,$.jsx)(Xa,{canPaste:Dt,directory:Zn,platform:ae,allowCompression:!0,menu:ut,onAddToTray:ie,onAddFavorite:oe,onRemoveFavorite:se,favoritePaths:ce,onExtractArchive:k,onOpenAsArchive:le,onAddToStartMenu:A,onArchiveCreated:pr,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:fr,onGitCommit:gt,onClose:rr,onCompressTo:(e,t)=>mt({paths:e,name:t}),onCopy:_r,onCreateFile:e=>void br(e),onCreateFolder:e=>void br(null,e),onDelete:Tr,onOpen:p,onOpenFile:m,onPaste:yr,onRefresh:fr,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&xr(t)},shortcuts:b,target:Vr,targets:Hr}),hr,gr,Ir]}),Yr]}):(0,$.jsxs)(Bu,{onPointerDown:he,children:[(0,$.jsxs)(Vu,{children:[(0,$.jsxs)(Hu,{"data-scrollbar":`none`,onScroll:e=>{Ve.current&&Ve.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ve.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Be,style:{gridTemplateColumns:Pt},children:[(0,$.jsxs)(Fu,{ref:It,children:[v&&(0,$.jsx)(t,{$checked:!F&&Gn,$partial:!F&&Kn,"aria-label":I(Gn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),Yn()},title:I(Gn?`select_none`:`select_all`),type:`button`,children:Gn?(0,$.jsx)($e,{size:10}):Kn?(0,$.jsx)(a,{}):null}),(0,$.jsxs)(Uu,{onClick:()=>u(`name`),type:`button`,children:[I(`name`),au(o,`name`)]}),(0,$.jsx)(Lu,{"aria-label":I(`resize_column`),onDoubleClick:()=>jt[0]&&Bt(jt[0].id),onPointerDown:Rt,role:`separator`})]}),jt.map((e,t)=>(0,$.jsxs)(Iu,{children:[(0,$.jsxs)(Uu,{onClick:()=>u(e.id),type:`button`,children:[I(e.label),au(o,e.id)]}),t<jt.length-1&&(0,$.jsx)(Lu,{"aria-label":I(`resize_column`),onDoubleClick:()=>Bt(e.id),onPointerDown:e=>zt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(Wu,{onClick:e=>{e.target===e.currentTarget&&nr()},onContextMenu:e=>dr(e),onDragOver:cr,onDragStart:sr,onDrop:lr,onScroll:e=>{let t=e.currentTarget;Be.current&&Be.current.scrollLeft!==t.scrollLeft&&(Be.current.scrollLeft=t.scrollLeft),Ke.current=t,He.current===0&&(He.current=requestAnimationFrame(()=>{He.current=0;let e=Ke.current;e&&Je(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ve,children:[un?(0,$.jsx)(Eu,{template:Pt,columns:jt.length}):(0,$.jsxs)($.Fragment,{children:[pn>0&&(0,$.jsx)(`div`,{style:{height:pn*dn}}),gn.map(t=>{let n=t.entry.fullPath;return(0,$.jsx)(Mu,{busy:ba(Pe,n),current:At&&n===i.currentPath,dim:At&&t.ranges===null,height:dn,iconSize:o.iconSize,innerRef:Ie,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:dr,onOpen:ir,onRenameCancel:Cr,onRenameChange:Sr,onRenameCommit:wr,onSelect:$n,onTagEdit:ar,onToggle:tr,openOnSingleClick:y,renaming:yt?.path===n?{value:yt.value}:null,row:t,selected:it.has(n),showCheckboxes:v,showTarget:Mt,template:Pt,visible:jt},n)}),_n>0&&Array.from({length:_n},(e,t)=>(0,$.jsx)(Du,{height:dn},`pending-${t}`)),mn<fn&&(0,$.jsx)(`div`,{style:{height:(fn-mn)*dn}})]}),!n&&!ln&&e&&W.length===0&&(r?(0,$.jsx)(yd,{children:(0,$.jsx)(lu,{error:r,t:I})}):(0,$.jsx)(_d,{children:(0,$.jsx)(vd,{children:At&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`)})}))]}),s&&Pn.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(T,{onDoubleClick:tt.reset,onPointerDown:tt.onPointerDown,onPointerMove:tt.onPointerMove,onPointerUp:tt.onPointerUp,title:I(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(E,{onPointerEnter:()=>{Ye.current=!0},onPointerLeave:()=>{Ye.current=!1},style:{height:tt.height},children:[(0,$.jsxs)(d,{children:[v&&!F&&In.length>0&&(0,$.jsx)(t,{$checked:Vn,$partial:Hn,"aria-label":I(Vn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),Vn?(Re.current=null,Xn(In,!1)):Jn(`previews`)},title:I(Vn?`select_none`:`select_all`),type:`button`,children:Vn?(0,$.jsx)($e,{size:10}):Hn?(0,$.jsx)(a,{}):null}),I(`preview`),(0,$.jsx)(ne,{children:Fn>nt?`${Ln.length} / ${Fn}`:Fn})]}),(0,$.jsx)(Ue,{ref:Qe,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||nr()},onContextMenu:e=>dr(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||rt(e=>e<Fn?Math.min(Fn,e+Xl):e)},children:(0,$.jsx)(Au,{busyPaths:Pe,counts:e?.counts,currentPath:At?i.currentPath:null,groups:Rn,gridSize:o.gridSize,onContextMenu:dr,onOpen:p,onOpenFile:m,onSelect:er,onToggle:tr,onTogglePaths:F?void 0:Xn,openOnSingleClick:y,searching:At,selected:it,showCheckboxes:v,showTarget:Mt})})]})]}),et&&e&&(0,$.jsx)(Hc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.(et.entry.name,e,t),onClose:()=>z(null),tags:e.tags[et.entry.name]??[],x:et.x,y:et.y}),ut&&(0,$.jsx)(Xa,{canPaste:Dt,directory:Zn,platform:ae,allowCompression:!0,menu:ut,onAddToTray:ie,onAddFavorite:oe,onRemoveFavorite:se,favoritePaths:ce,onExtractArchive:k,onOpenAsArchive:le,onAddToStartMenu:A,onArchiveCreated:pr,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:fr,onGitCommit:gt,onClose:rr,onCompressTo:(e,t)=>mt({paths:e,name:t}),onCopy:_r,onCreateFile:e=>void br(e),onCreateFolder:e=>void br(null,e),onDelete:Tr,onOpen:p,onOpenExternally:_,onOpenFile:m,onSelectEntry:h,onPaste:yr,onRefresh:fr,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&xr(t)},shortcuts:b,target:Vr,targets:Hr}),hr,gr,Ir]}),Yr]})}function au(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function ou(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function su(e,t){return e(t===`move`?`moving`:`deleting`)}function cu(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function lu({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,$.jsxs)(bd,{role:`alert`,children:[(0,$.jsx)(xd,{children:t(`could_not_open_this_folder`)}),(0,$.jsx)(Sd,{children:n.trim()}),i.length>0&&(0,$.jsx)(Cd,{children:i})]})}function uu(e,t,n,r,i){switch(e){case`type`:return Da(t.name,t.isDirectory,t.linkTarget,i);case`size`:return wu(t,n);case`modified`:return Te(t.modified);case`created`:return Te(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function du(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function fu(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(du(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function pu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function mu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function hu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(du(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${mu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${mu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function gu(e,t){return`${e(`git_changes_inside`)}\n${hu(e,t)}`}function _u({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(hd,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var vu=new Map;function yu(e){let t=vu.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},vu.set(e,t)}return t}function bu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function xu(e,t,n){let r=yu(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function Su(e,t,n){return xu(e,e=>{e&&t()},n)}function Cu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function wu(e,t){if(!e.isDirectory)return De(e.size);let n=t[e.name];return n===void 0?`—`:De(n)}function Tu({entry:e,size:t=18}){let n=V(),r=(0,X.useRef)(null),[i,a]=(0,X.useState)(!1),o=t>32||Kn(e.fullPath)?`0px`:`250px`;(0,X.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Su(e,()=>a(!0),o)}},[i,o]);let s=ir(i?e.fullPath:null,e.isDirectory,t>32),c=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,l=Ln(c);return(0,$.jsxs)(Nu,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)(ei,{name:e.iconSource.slice(5),size:t}):l?(0,$.jsx)(`img`,{alt:``,height:t,src:l,width:t}):s?(0,$.jsx)(`img`,{alt:``,height:t,src:s,width:t}):e.isDirectory?(0,$.jsx)(st,{size:t}):(0,$.jsx)(ei,{name:ni(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(Pu,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(Ht,{size:Math.max(8,Math.round(t*.52))})})]})}function Eu({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(Ku,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(Xu,{children:[(0,$.jsx)(Ju,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Ju,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)(Ju,{style:{width:t%2==0?44:92}},t))]},r))})}function Du({height:e}){return(0,$.jsxs)(qu,{style:{height:e},children:[(0,$.jsx)(Ju,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Ju,{style:{width:`34%`}})]})}function Ou({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,$.jsxs)(_,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(Je,{children:(0,$.jsx)(Ju,{style:{height:e,width:e}})}),(0,$.jsx)(C,{children:(0,$.jsx)(Ju,{style:{height:9,width:`${t}%`}})})]},n))})}var ku=(0,X.memo)(function({row:e,busy:t,current:n,dim:i,iconSize:a,itemCount:o,showTarget:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,renaming:f,onRenameChange:p,onRenameCommit:m,onRenameCancel:g,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onOpenFile:S}){let C=V(),w=Ca(),T=!e.entry.isDirectory&&Ni(e.entry.name),E=(0,X.useRef)(null),[ee,D]=(0,X.useState)(!1),[te,ne]=(0,X.useState)(!1);(0,X.useEffect)(()=>{if(!T)return;let e=E.current;if(!e)return;if(!(`IntersectionObserver`in window)){D(!0),ne(!0);return}let t=xu(e,D,`300px`),n=xu(e,ne,`0px`);return()=>{t(),n()}},[T]);let re=Rn(T&&ee?e.entry.fullPath:null,192,e.entry.modified,+!te),[ae,oe]=(0,X.useState)(null),[se,O]=(0,X.useState)(null);(0,X.useEffect)(()=>{ee||(oe(null),O(null))},[ee]);let ce=T?re:null,le=ce!==null&&ae!==ce&&se===ce,A=e.entry.fullPath,j=n=>{t||(e.entry.isDirectory?x(A,li(n)):S?.(A,li(n)))};return(0,$.jsxs)(_,{$busy:t!==null,$current:n,$dim:i,$image:le,$selected:l,onClick:e=>{v(e,A),d&&j(e)},onContextMenu:e=>b(e,A),onDoubleClick:e=>{d||j(e)},ref:e=>{E.current=e,n&&c&&(c.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!f&&!t,children:[u&&(0,$.jsx)(Ru,{$checked:l,onClick:e=>{e.stopPropagation(),y(A)},onDoubleClick:e=>e.stopPropagation(),title:C(l?`deselect`:`select`),type:`button`,children:l&&(0,$.jsx)($e,{size:10})}),(0,$.jsxs)(Je,{children:[ce!==null&&ae!==ce&&(0,$.jsx)(h,{$shown:le,alt:``,decoding:`async`,onError:()=>oe(ce),onLoad:()=>O(ce),src:ce}),!le&&(0,$.jsx)(ie,{children:e.place&&w.useIcons?(0,$.jsx)($s,{place:e.place,size:a}):(0,$.jsx)(Tu,{entry:e.entry,size:a})}),e.git&&(0,$.jsx)(rd,{code:e.git,mark:!0,title:e.entry.isDirectory?gu(C,e.git):hu(C,e.git)}),e.repository&&(0,$.jsx)($u,{title:C(`git_repository`),children:(0,$.jsx)(mt,{size:9})})]}),(0,$.jsxs)(zu,{children:[f?(0,$.jsx)(ju,{onCancel:()=>g?.(),onChange:e=>p?.(e),onCommit:()=>m?.(),value:f.value}):(0,$.jsx)(k,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)(_u,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Ie,{tone:`amber`,title:C(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Ht,{size:9}),C(`encrypted`)]}),t&&(0,$.jsxs)(Ie,{gap:4,tone:`danger`,title:cu(C,t),children:[(0,$.jsx)(Qu,{}),su(C,t)]}),e.cut&&(0,$.jsxs)(sd,{tone:`accent`,title:C(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(at,{size:9}),C(`cut`)]}),(0,$.jsx)(r,{children:e.entry.isDirectory?o===void 0?Da(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C):C(`type_count_items`,{type:Da(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),count:o}):C(`type_size`,{type:Da(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),size:De(e.entry.size)})}),s&&e.entry.linkTarget&&(0,$.jsxs)(ld,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(U,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Au({busyPaths:e,groups:n,gridSize:r,counts:i,showTarget:o,searching:c,currentPath:u,innerRef:d,selected:f,showCheckboxes:p,openOnSingleClick:m,renaming:h,onSelect:g,onToggle:_,onTogglePaths:v,onContextMenu:y,onOpen:b,onOpenFile:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=V();return(0,$.jsx)($.Fragment,{children:n.map(n=>{let E=n.items.map(e=>e.entry.fullPath),ee=E.filter(e=>f.has(e)).length,te=E.length>0&&ee===E.length,ne=ee>0&&!te,re=n.total!==void 0&&n.items.length<n.total;return(0,$.jsxs)(D,{children:[n.headerShown!==!1&&(0,$.jsxs)(l,{children:[p&&v&&!re&&E.length>0&&(0,$.jsx)(t,{$checked:te,$partial:ne,"aria-label":T(te?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),v(E,!te)},title:T(te?`select_none`:`select_all`),type:`button`,children:te?(0,$.jsx)($e,{size:10}):ne?(0,$.jsx)(a,{}):null}),T(n.label),(0,$.jsx)(se,{children:n.total??n.items.length}),(0,$.jsx)(s,{})]}),(0,$.jsx)(O,{$size:r,children:n.items.map(t=>(0,$.jsx)(ku,{busy:ba(e,t.entry.fullPath),current:c&&t.entry.fullPath===u,dim:c&&t.ranges===null,iconSize:A(r),innerRef:d,itemCount:i?.[t.entry.name],onContextMenu:y,onOpen:b,onOpenFile:x,onSelect:g,onToggle:_,openOnSingleClick:m,onRenameCancel:w,onRenameChange:S,onRenameCommit:C,renaming:h?.path===t.entry.fullPath?h:null,row:t,selected:f.has(t.entry.fullPath),showCheckboxes:p,showTarget:o},t.entry.fullPath))})]},n.id)})})}function ju({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,X.useRef)(null);return(0,X.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(cd,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Mu=(0,X.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=V(),E=Ca(),ee=e.entry.fullPath;return(0,$.jsxs)(Yu,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,ee),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,ee),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":ee,draggable:!g&&!t,children:[(0,$.jsxs)(Xu,{children:[a&&(0,$.jsx)(we,{$checked:i,onClick:e=>{e.stopPropagation(),v(ee)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,$.jsx)($e,{size:10})}),e.place&&E.useIcons?(0,$.jsx)(Nu,{children:(0,$.jsx)($s,{place:e.place,size:c})}):(0,$.jsx)(Tu,{entry:e.entry,size:c}),g?(0,$.jsx)(ju,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,$.jsx)(Zu,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)(_u,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Ie,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Ht,{size:9}),T(`encrypted`)]}),t&&(0,$.jsxs)(Ie,{gap:4,tone:`danger`,title:cu(T,t),children:[(0,$.jsx)(Qu,{}),su(T,t)]}),e.git&&(0,$.jsx)(rd,{code:e.git,title:e.entry.isDirectory?gu(T,e.git):hu(T,e.git)}),e.repository&&(0,$.jsxs)(Ie,{tone:`violet`,title:T(`git_repository`),children:[(0,$.jsx)(mt,{size:9}),T(`git`)]}),e.cut&&(0,$.jsxs)(sd,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(at,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,$.jsxs)(ld,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(U,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,$.jsx)(ud,{children:t.id===`tags`?(0,$.jsx)(dd,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,$.jsx)(fd,{$color:t,$ink:Vc(t),children:e},e)}):(0,$.jsx)(pd,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(md,{children:T(`broken`)}):t.id===`modified`?(0,$.jsx)(Na,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(Na,{value:e.entry.created}):uu(t.id,e.entry,f,p,T)},t.id))]})}),Nu=B.span`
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
`,Pu=B.span`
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
`,Fu=B.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Iu=B.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Lu=B.span`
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
`,Ru=B(we)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,zu=B(C)`
    user-select: none;
`,Bu=B.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Vu=B.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Hu=B.div`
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
`,Uu=B.button`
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
`,Wu=B.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Gu=B.div`
    flex: none;
`,Ku=B.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,qu=B.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Ju=B.span`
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
`,Yu=B.div`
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
`,Xu=B.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Zu=B.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Qu(){return(0,$.jsx)(Oe,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var $u=B.span`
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
`;function ed(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function td(e){return`color-mix(in srgb, ${ed(e)} 62%, var(--text-primary))`}function nd(e,t){return`color-mix(in srgb, ${ed(e)} ${t}%, transparent)`}function rd({code:e,title:t,mark:n=!1}){let r=n?od:ad;return(0,$.jsx)(id,{$mark:n,title:t,children:fu(e).map(t=>(0,$.jsx)(r,{$tone:pu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var id=B.span`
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
`,ad=B.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>nd(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>nd(e,12)};
    color: ${({$tone:e})=>td(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,od=B.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>nd(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>nd(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>td(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,sd=B(Ie)`
    opacity: 0.85;
`,cd=B.input`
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
`,ld=B.span`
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
`,ud=B.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,dd=B.button`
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
`,fd=B.span`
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
`,pd=B.span`
    color: var(--text-muted);
    font-size: 11px;
`,md=B.span`
    color: #fca5a5;
`,hd=B.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,gd=B.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,_d=B.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,vd=B.p`
    font-size: 13px;
    color: var(--text-muted);
`,yd=B.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,bd=B.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${Qt}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,xd=B.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,Sd=B.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,Cd=B.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`,wd=50,Td=160;function Ed({git:e}){let t=V(),n=(0,X.useRef)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(0),a=(0,X.useRef)(!1),[o,s]=(0,X.useState)(!1),[c,l]=(0,X.useState)(null),[u,d]=(0,X.useState)([]),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(!1),[_,v]=(0,X.useState)(null),y=Dd(e),b=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,X.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),v(null);try{let t=await Fa(e,n,wd);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&v(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,X.useCallback)(()=>s(!1),[]),w=(0,X.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);Me(n,C,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,X.useEffect)(()=>{s(!1)},[e.root]),(0,X.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=y===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(y===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Pd,{$open:o,$state:y,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[b,T,e.changed>0?g(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)(mt,{size:11}),(0,$.jsx)(Fd,{children:b}),y===`synced`&&(0,$.jsx)(Ld,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)($e,{size:9})}),y===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(Ld,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(Ld,{$state:`pending`,children:[`↓`,e.behind]})]}),y===`local`&&(0,$.jsx)(Id,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(Rd,{children:e.changed})]}),o&&c&&(0,$a.createPortal)((0,$.jsxs)(zd,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Bd,{children:[(0,$.jsxs)(he,{children:[(0,$.jsx)(mt,{size:12}),t(`git`)]}),(0,$.jsx)(ke,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),(0,$.jsx)(Vd,{title:e.root,children:e.root}),(0,$.jsxs)(Hd,{children:[(0,$.jsxs)(Ud,{title:b,children:[(0,$.jsx)(mt,{size:10}),b]}),e.upstream&&(0,$.jsxs)(Wd,{children:[`→ `,e.upstream]}),(0,$.jsxs)(Gd,{$state:y,children:[y===`synced`&&(0,$.jsx)($e,{size:9}),T]})]}),e.changed>0&&(0,$.jsxs)(Kd,{children:[(0,$.jsx)(qd,{}),g(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)(Jd,{children:[t(`commits`),u.length>0&&(0,$.jsxs)(Yd,{children:[u.length,f?`+`:``]})]}),(0,$.jsxs)(Xd,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-Td&&w()},ref:r,children:[u.length===0&&!_&&(0,$.jsx)(sf,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,$.jsx)(kd,{commit:e},e.hash)),m&&u.length>0&&(0,$.jsx)(uf,{children:t(`git_loading_commits`)}),_&&(0,$.jsxs)(cf,{children:[(0,$.jsx)(`span`,{children:_}),(0,$.jsx)(lf,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Dd(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Od(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function kd({commit:e}){let t=Od(e),n=t.slice(0,2);return(0,$.jsxs)(Zd,{children:[(0,$.jsxs)(Qd,{children:[(0,$.jsx)($d,{title:e.hash,children:e.short}),(0,$.jsx)(ef,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(tf,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(nf,{children:`·`}),(0,$.jsx)(Na,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(rf,{children:[n.map(e=>(0,$.jsx)(af,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(of,{children:[`+`,t.length-n.length]})]})]})]})}function Ad(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function jd(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Md=`#58c982`,Nd=`#e7b341`,Pd=B.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?jd(Md,50):jd(Nd,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?jd(Md,10):jd(Nd,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Ad(e===`synced`?Md:Nd)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?jd(Md,70):jd(Nd,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Fd=B.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Id=B.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Ad(Nd)};
`,Ld=B.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Ad(e===`synced`?Md:Nd)};
`,Rd=B.span`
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
`,zd=B(P)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Bd=B(Se)`
    gap: 10px;
    padding: 10px 12px;
`,Vd=B.div`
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
`,Hd=B.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Ud=B.span`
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
`,Wd=B.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gd=B.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?jd(Md,50):jd(Nd,55)};
    background: ${({$state:e})=>e===`synced`?jd(Md,10):jd(Nd,12)};
    color: ${({$state:e})=>Ad(e===`synced`?Md:Nd)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Kd=B.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,qd=B.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Jd=B.div`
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
`,Yd=B.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Xd=B(je)`
    flex: 1;
    padding: 0 6px;
`,Zd=B.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Qd=B.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,$d=B.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,ef=B.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tf=B.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,nf=B.span`
    opacity: 0.6;
`,rf=B.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,af=B.span`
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
`,of=B.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,sf=B.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,cf=B.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,lf=B.button`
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
`,uf=B.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,df=1500,ff=40;function pf(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function mf(){let e=V(),t=(0,X.useRef)(null),[n,r]=(0,X.useState)(null),[i,a]=(0,X.useState)(!1),[o,s]=(0,X.useState)(null);(0,X.useEffect)(()=>{let e=!0,t=()=>{document.hidden||Bn().then(t=>{e&&r(t)},()=>{e&&r(null)})};t();let n=window.setInterval(t,df);return document.addEventListener(`visibilitychange`,t),()=>{e=!1,window.clearInterval(n),document.removeEventListener(`visibilitychange`,t)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,X.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,X.useCallback)(()=>a(!1),[]);return Me(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(vf,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)(yf,{$busy:f.length>0,children:(0,$.jsx)(Bt,{size:11})}),(0,$.jsx)(bf,{children:h>9?`9+`:h})]}),i&&o&&(0,$a.createPortal)((0,$.jsxs)(xf,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Se,{children:[(0,$.jsxs)(he,{children:[(0,$.jsx)(Bt,{size:12}),e(`background_tasks`),(0,$.jsx)(ge,{filled:!0,tone:`count`,children:h})]}),(0,$.jsx)(ke,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),(0,$.jsxs)(je,{$gap:`8px`,$padding:`10px 12px 12px`,children:[(0,$.jsx)(hf,{busy:!0,glyph:(0,$.jsx)(Ef,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,$.jsx)(hf,{glyph:(0,$.jsx)(st,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,$.jsx)(hf,{glyph:(0,$.jsx)(st,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,$.jsx)(hf,{glyph:(0,$.jsx)(Bt,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,$.jsx)(hf,{glyph:(0,$.jsx)(Vt,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,$.jsx)(jf,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function hf({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,$.jsxs)(Sf,{children:[(0,$.jsxs)(Cf,{children:[(0,$.jsxs)(wf,{$active:r===`active`,children:[n,e]}),(0,$.jsx)(Tf,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,ff).map(e=>(0,$.jsx)(gf,{busy:i,path:e},e)),t.length>ff&&(0,$.jsxs)(Af,{children:[`+`,t.length-ff]})]})}function gf({path:e,busy:t=!1}){let{name:n,parent:r}=pf(e);return(0,$.jsxs)(Df,{$busy:t,title:e,children:[(0,$.jsx)(Of,{children:n}),r&&(0,$.jsx)(kf,{children:r})]})}var _f=Wt`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,vf=B.button`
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
`,yf=B.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,bf=B.span`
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
`,xf=B(P)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,Sf=B.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${nn}
`,Cf=B.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,wf=B(ve)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Tf=B(ge)`
    margin-left: auto;
`,Ef=B.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${_f} 1.35s ease-in-out infinite;
`,Df=B.div`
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
`,Of=B.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kf=B.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Af=B.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,jf=B.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Mf={},Nf=!1,Pf=new Set;function Ff(e){Mf=e;for(let e of Pf)e()}async function If(){let e=await pi(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Ff(t)}function Lf(){Nf||(Nf=!0,If().catch(()=>void 0),H.on(e=>{e.type===`share.peers`&&If().catch(()=>void 0)}))}function Rf(e){return Lf(),Pf.add(e),()=>{Pf.delete(e)}}var zf=()=>Mf;function Bf(){return(0,X.useSyncExternalStore)(Rf,zf)}var Vf={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Hf=`yafm://`,Uf={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Wf(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Gf(e){return`${Hf}${e===`home`?`overview`:e}`}function Kf(e){return Wf(e)?Uf[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function qf(e){let t=e.trim();if(t.length===0)return null;if(!Wf(t))return t;let n=Uf[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Gf(n):null}function Jf({location:e,size:t=13}){switch(Kf(e)){case`home`:return(0,$.jsx)(en,{size:t});case`settings`:return(0,$.jsx)(xt,{size:t});case`recycle`:return(0,$.jsx)(ot,{size:t});case`gallery`:return(0,$.jsx)(st,{size:t});default:return re(e)?(0,$.jsx)(W,{size:t}):(0,$.jsx)(st,{size:t})}}function Yf(e){return We(e)}function Xf(){let e=V(),t=Bf();return n=>{let r=Kf(n);return r?e(Vf[r]):M(n,t)??Yf(n)}}function Zf({destination:e,count:t,inPlace:n,nested:r,onCancel:i,onExtract:a}){let o=V(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(e),[u,d]=(0,X.useState)(n),[f,p]=(0,X.useState)(r);eo({onCancel:i,initialFocus:s,stopOtherKeys:!1}),(0,X.useEffect)(()=>{s.current?.select()},[]);let m=c.trim(),h=()=>{m.length!==0&&a({destination:m,deleteAfter:u,inPlace:u,nested:f})};return(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(Qf,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Ri,{children:o(`extract_archive`)}),t>1&&(0,$.jsx)(op,{children:o(`the_destination_is_used_for_every_selected_archive`)}),(0,$.jsxs)($f,{children:[(0,$.jsx)(ep,{children:o(`destination`)}),(0,$.jsxs)(tp,{children:[(0,$.jsx)(np,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),h())},ref:s,spellCheck:!1,value:c}),(0,$.jsx)(cp,{onClick:()=>void Zr(m).then(e=>{e&&l(e)}),type:`button`,children:o(`choose_folder`)})]})]}),(0,$.jsxs)(rp,{children:[(0,$.jsx)(`input`,{checked:u,onChange:e=>d(e.target.checked),type:`checkbox`}),(0,$.jsxs)(ip,{children:[(0,$.jsx)(`span`,{children:o(`free_the_archive_s_space_while_extracting`)}),(0,$.jsx)(ap,{children:o(`the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted`)})]})]}),(0,$.jsxs)(rp,{children:[(0,$.jsx)(`input`,{checked:f,onChange:e=>p(e.target.checked),type:`checkbox`}),(0,$.jsxs)(ip,{children:[(0,$.jsx)(`span`,{children:o(`also_unpack_the_archives_inside`)}),(0,$.jsx)(ap,{children:o(`unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only`)})]})]}),(0,$.jsxs)(sp,{children:[(0,$.jsx)(cp,{onClick:i,type:`button`,children:o(`cancel`)}),(0,$.jsx)(lp,{disabled:m.length===0,onClick:h,type:`button`,children:o(`extract`)})]})]})}),document.body)}var Qf=B(Y)`
    width: min(520px, 100%);
    padding: 18px;
`,$f=B.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,ep=B.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,tp=B.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`,np=B(Ne)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,rp=B.label`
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
`,ip=B.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`,ap=B.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,op=B.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,sp=B(Bi)`
    margin-top: 18px;
`,cp=B(F)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,lp=B(Re)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function up({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):v(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Yn(i),o=n?.startsWith(`builtin:`)?ze(n,t):r??a,s=r===null?i===null?n!==null&&N(n):w(i):w(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=e?.backgroundBlur??En().backgroundBlur,l=e?.backgroundSaturation??En().backgroundSaturation,u=e?.backgroundBrightness??En().backgroundBrightness;return(0,$.jsx)(Ae,{blur:c,brightness:u,saturation:l,url:o,video:s})}function dp({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=V(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return eo({onCancel:i,initialFocus:s}),(0,X.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(hp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Ri,{children:o(`protected_folder`)}),(0,$.jsx)(gp,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(_p,{children:t.map(e=>(0,$.jsxs)(vp,{children:[(0,$.jsx)(yp,{children:e.path}),(0,$.jsx)(bp,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(xp,{children:fp(o,u,r??!1)}),(0,$.jsx)(Sp,{children:pp(o,u)}),(0,$.jsx)(Cp,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(Bi,{children:[(0,$.jsx)(F,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)(wp,{disabled:c>0,onClick:a,type:`button`,children:c>0?mp(o,u,c):mp(o,u,0)})]})]})}),document.body)}function fp(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function pp(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function mp(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var hp=B(Y)`
    width: min(560px, 100%);
`,gp=B.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,_p=B.div`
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
`,vp=B.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,yp=B.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,bp=B.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,xp=B.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Sp=B.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Cp=B.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,wp=B(e)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function Tp(){let e=V(),[t,n]=(0,X.useState)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(null);(0,X.useEffect)(()=>(K(e=>new Promise(t=>{r.current=t,n(e)})),()=>K(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return eo({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(Ep,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Ri,{children:e(`notice`)}),(0,$.jsx)(Dp,{children:t}),(0,$.jsx)(Bi,{children:(0,$.jsx)(F,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Ep=B(Y)`
    width: min(440px, 100%);
`,Dp=B.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Op({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=V(),a=(0,X.useRef)(null),o=(0,X.useRef)(null),[s,c]=(0,X.useState)(null);return(0,X.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,X.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,X.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,$a.createPortal)((0,$.jsxs)(kp,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(yi).map(n=>(0,$.jsx)(Ap,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:yi[n](16)},n)),(0,$.jsx)(Ap,{onClick:async()=>{let e=await ii(L);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(gt,{size:13})}),r&&(0,$.jsx)(Ap,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(nt,{size:12})})]}),document.body)]})}var kp=B.div`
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
    ${tn}
    transform-origin: top left;
`,Ap=B.button`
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
`,jp=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Mp({request:e}){let t=V(),n=(0,X.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,X.useState)(`general`),[s,c]=(0,X.useState)(e.items[0]),[l,u]=(0,X.useState)(s.name),[d,f]=(0,X.useState)(Up(s,`ReadOnly`)),[p,m]=(0,X.useState)(Up(s,`Hidden`)),[h,g]=(0,X.useState)(Up(s,`Archive`)),[_,v]=(0,X.useState)(s.unixModeValue??0),[y,b]=(0,X.useState)(!1),[x,S]=(0,X.useState)(null),[C,w]=(0,X.useState)(null),[T,E]=(0,X.useState)(!1),ee=(0,X.useRef)(!1),[D,te]=(0,X.useState)(null),[ne,re]=(0,X.useState)(0),[ie,ae]=(0,X.useState)(``),[oe,se]=(0,X.useState)([]),[O,ce]=(0,X.useState)({}),[k,le]=(0,X.useState)(!1),[A,j]=(0,X.useState)(!1),[ue,de]=(0,X.useState)(!1),fe=(0,X.useRef)(!1),M=r&&!s.error,pe=r&&!s.directory&&!s.error,me=M&&l.trim()!==s.name,he=M&&i&&(d!==Up(s,`ReadOnly`)||p!==Up(s,`Hidden`)||!s.directory&&h!==Up(s,`Archive`)),ge=M&&!i&&_!==(s.unixModeValue??0),_e=M&&!i&&(ge||k&&s.directory),ve=D!==null&&!Rp(oe,D.tags),N=D!==null&&ne!==D.rating,ye=D!==null&&ie!==(D.comment??``),be=D!==null&&!zp(O,D.colors),P=ve||N||ye||be,xe=me||he||_e||P,Se=e=>{c(e),u(e.name),f(Up(e,`ReadOnly`)),m(Up(e,`Hidden`)),g(Up(e,`Archive`)),v(e.unixModeValue??0)},Ce=async()=>{if(!xe||y)return!0;b(!0),S(null);try{let e=s.path;if(me){let n=await mr(e,l.trim());if(!n.ok)return S(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(he||_e){let n=await hr({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?h:void 0,unixMode:i?void 0:_,recursive:!i&&s.directory?k:void 0});if(!n.ok)return S(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Se(n.info),e=n.info.path)}if(P){if(!await dr({path:e,tags:ve?oe:void 0,rating:N?ne:void 0,comment:ye?ie:void 0,colors:be?O:void 0}))return S(t(`could_not_change_the_properties`)),!1;te({tags:[...oe],rating:ne,comment:ie.length>0?ie:null,editable:!0,allTags:(D?.allTags??[]).map(e=>({...e,color:O[e.name]??e.color})),colors:{...O}})}if(me&&!he&&!ge){let t=await qr(e);t&&Se(t)}return!0}finally{b(!1)}},F=()=>gr(),we=async()=>{await Ce()&&F()};(0,X.useEffect)(()=>{a===`hashes`&&!ee.current&&pe&&(ee.current=!0,E(!0),Sr(s.path).then(e=>w(e),()=>w({items:[]})).finally(()=>E(!1)))},[a,pe,s.path]),(0,X.useEffect)(()=>{a===`details`&&!fe.current&&r&&(fe.current=!0,_r(s.path).then(e=>{e&&(te(e),re(e.rating),ae(e.comment??``),se(e.tags),ce(e.colors))},()=>void 0))},[a,r,s.path]);let Te=async()=>{let e=await qr(s.path);e&&Se(e)},Ee=async e=>{if(de(!1),!M)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=We(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await jn(n,r,i)?(c(e=>({...e,iconSource:i})),Qn()):S(t(`could_not_change_the_properties`))};return eo({onCancel:gr,initialFocus:n}),(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&F()},children:(0,$.jsxs)(Gp,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(Kp,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Jp,{disabled:!M,onClick:()=>de(e=>!e),title:M?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(Hp,{info:s})}),ue&&(0,$.jsx)(Op,{allowDefault:!0,onClose:()=>de(!1),onPick:e=>void Ee(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,$.jsxs)(Yp,{children:[(0,$.jsx)(Zp,{"aria-label":t(`name`),disabled:!M,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&we()},spellCheck:!1,value:l}),(0,$.jsx)(Qp,{children:Da(s.name,s.directory,s.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Jp,{children:(0,$.jsx)(st,{size:30})}),(0,$.jsxs)(Yp,{children:[(0,$.jsx)(Xp,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(Qp,{children:t(`selection`)})]})]})}),(0,$.jsx)($p,{}),r&&(0,$.jsxs)(em,{role:`tablist`,children:[(0,$.jsx)(tm,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(tm,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),pe&&(0,$.jsx)(tm,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(tm,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(nm,{children:[r?s.error?(0,$.jsx)(qm,{children:s.error}):a===`general`?(0,$.jsx)(Np,{info:s,readOnly:d,hidden:p,archive:h,windows:i,editable:M,onRefresh:()=>void Te(),onReadOnly:f,onHidden:m,onArchive:g}):a===`details`?(0,$.jsx)(Pp,{info:s,editable:M&&D!==null,allTags:D?.allTags??[],tags:oe,colors:O,rating:ne,comment:ie,onTags:se,onColors:ce,onRating:re,onComment:ae}):a===`hashes`?(0,$.jsx)(Fp,{hashes:C,hashing:T}):(0,$.jsx)(Ip,{info:s,mode:_,recursive:k,advanced:A,onAdvanced:j,onRecursive:le,onChange:v}):(0,$.jsx)(Um,{children:e.items.map(e=>(0,$.jsxs)(Wm,{children:[(0,$.jsx)(Gm,{title:e.path,children:e.name}),(0,$.jsx)(Km,{children:e.error?e.error:e.directory?t(`folder`):De(e.size)})]},e.path))}),x&&(0,$.jsx)(qm,{children:x})]}),(0,$.jsx)($p,{}),(0,$.jsxs)(Jm,{children:[i&&(0,$.jsx)(Xm,{onClick:()=>void Fr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(Ym,{}),(0,$.jsx)(Zm,{disabled:y,onClick:()=>void we(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(Zm,{disabled:y,onClick:F,type:`button`,children:t(`cancel`)}),(0,$.jsx)(Zm,{disabled:y||!xe,onClick:()=>void Ce(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Np({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=V(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return(0,$.jsxs)(im,{children:[(0,$.jsxs)(am,{children:[(0,$.jsx)(om,{children:u(`general`)}),(0,$.jsx)(sm,{onClick:o,title:u(`refresh`),type:`button`,children:(0,$.jsx)(dn,{size:12})})]}),(0,$.jsxs)(rm,{children:[(0,$.jsx)(Bp,{label:u(`type`),value:Da(e.name,e.directory,e.linkTarget,u)}),(0,$.jsx)(Bp,{label:u(`location`),value:d,wrap:!0}),(0,$.jsx)(Bp,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:De(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,$.jsx)(Bp,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,$.jsx)(Bp,{label:u(`size_on_disk`),value:De(e.sizeOnDisk)}),e.fileSystem&&(0,$.jsx)(Bp,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,$.jsx)(Bp,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,$.jsx)(Bp,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,$.jsx)(Bp,{label:u(`attributes`),value:(0,$.jsxs)(Mm,{children:[(0,$.jsx)(Vp,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),(0,$.jsx)(Vp,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&(0,$.jsx)(Vp,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):(0,$.jsx)(Bp,{label:u(`attributes`),value:e.attributes.map(e=>Wp(u,e)).join(`, `)||`—`}),(0,$.jsx)(Bp,{label:u(`created`),value:(0,$.jsx)(Lp,{value:e.created})}),(0,$.jsx)(Bp,{label:u(`modified`),value:(0,$.jsx)(Lp,{value:e.modified})}),(0,$.jsx)(Bp,{label:u(`accessed`),value:(0,$.jsx)(Lp,{value:e.accessed})})]}),e.volumeTotal>0&&(0,$.jsxs)(lm,{children:[(0,$.jsxs)(um,{children:[(0,$.jsx)(`span`,{children:u(`free_space`)}),(0,$.jsxs)(`span`,{children:[De(e.volumeFree),` / `,De(e.volumeTotal)]})]}),(0,$.jsx)(Be,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:m(p),track:`var(--bg-input)`}),(0,$.jsxs)(dm,{children:[Math.round((1-p)*100),`%`]})]})]})}function Pp({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=V(),[f,p]=(0,X.useState)(``),[m,h]=(0,X.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(im,{children:[(0,$.jsx)(am,{children:(0,$.jsx)(om,{children:d(`details`)})}),(0,$.jsxs)(rm,{children:[(0,$.jsx)(Bp,{label:d(`type`),value:Da(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(Bp,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(Bp,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(Bp,{label:d(`permissions`),value:(0,$.jsx)(Pm,{children:e.unixMode})})]}),(0,$.jsxs)(fm,{children:[(0,$.jsx)(pm,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(hm,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)(gm,{children:[(0,$.jsx)(bc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(_m,{$color:n,$ink:Vc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)($e,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(mm,{children:[(0,$.jsx)(bc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(vm,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(ym,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(gt,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(fm,{children:[(0,$.jsx)(pm,{children:d(`rating`)}),(0,$.jsx)(bm,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(xm,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(Qe,{size:16})},e))})]}),(0,$.jsxs)(fm,{children:[(0,$.jsx)(pm,{children:d(`comment`)}),(0,$.jsx)(Sm,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Fp({hashes:e,hashing:t}){let n=V(),[r,i]=(0,X.useState)(``);if(t||!e)return(0,$.jsxs)(Fm,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(qm,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(rm,{children:a.map(e=>(0,$.jsx)(Bp,{label:e.name,value:(0,$.jsxs)(Im,{children:[(0,$.jsx)(Lm,{children:e.value}),(0,$.jsx)(Rm,{onClick:()=>void ji(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(ft,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(zm,{children:[(0,$.jsx)(Bm,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)(Vm,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(Hm,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Ip({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=V(),c=(0,X.useMemo)(()=>jp.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>jp.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=jp.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(im,{children:[(0,$.jsx)(am,{children:(0,$.jsx)(om,{children:s(`permissions`)})}),(0,$.jsxs)(rm,{children:[(0,$.jsx)(Bp,{label:s(`permissions`),value:(0,$.jsx)(Pm,{children:c})}),e.owner&&(0,$.jsx)(Bp,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(Bp,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(fm,{children:[(0,$.jsx)(pm,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Cm,{children:[(0,$.jsx)(wm,{children:s(e)}),(0,$.jsx)(Tm,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(fm,{children:[(0,$.jsxs)(Em,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(Dm,{children:[(0,$.jsx)(km,{}),(0,$.jsx)(km,{children:s(`read`)}),(0,$.jsx)(km,{children:s(`write`)}),(0,$.jsx)(km,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Om,{children:[(0,$.jsx)(km,{children:s(e)}),jp.filter(t=>t.group===e).map(e=>(0,$.jsx)(km,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(fm,{children:(0,$.jsx)(Vp,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Lp({value:e}){let t=(0,X.useSyncExternalStore)(ja,Ma),n=Te(e),r=ee(e,t);return(0,$.jsxs)(`span`,{children:[n,r!==n&&(0,$.jsxs)(cm,{children:[` · `,r]})]})}function Rp(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function zp(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Bp({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Am,{children:e}),(0,$.jsx)(jm,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Vp({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(Nm,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Hp({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Ln(n),i=ir(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)(ei,{name:t.slice(5),size:30}):r?(0,$.jsx)(qp,{alt:``,src:r}):i?(0,$.jsx)(qp,{alt:``,src:i}):e.directory?(0,$.jsx)(st,{size:30}):(0,$.jsx)(Zt,{size:30})}function Up(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Wp(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Gp=B(Y)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,Kp=B.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,qp=B.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Jp=B.button`    display: grid;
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
`,Yp=B.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Xp=B.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zp=B(fe)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,Qp=B.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$p=B.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,em=B.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,tm=B.button`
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
`,nm=B.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,rm=B.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,im=B.div`
    display: flex;
    flex-direction: column;
`,am=B.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,om=B.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,sm=B.button`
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
`,cm=B.span`
    color: var(--text-muted);
`,lm=B.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,um=B.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,dm=B.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,fm=B.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,pm=B.div`
    color: var(--text-muted);
    font-size: 11px;
`,mm=B.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,hm=B.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,gm=B.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,_m=B.button`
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
`,vm=B(fe)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,ym=B(Fe)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,bm=B.div`
    display: flex;
    gap: 2px;
`,xm=B.button`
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
`,Sm=B.textarea`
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
`,Cm=B.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,wm=B.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Tm=B.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Em=B.button`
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
`,Dm=B.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Om=B.div`
    display: contents;
`,km=B.div`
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
`,Am=B.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,jm=B.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Mm=B.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Nm=B.label`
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
`,Pm=B.span`
    font-family: var(--font-mono);
`,Fm=B.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Im=B.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Lm=B.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Rm=B.button`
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
`,zm=B.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Bm=B.span`
    color: var(--text-muted);
    font-size: 11px;
`,Vm=B(fe)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Hm=B.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Um=B.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Wm=B.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Gm=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Km=B.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,qm=B.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Jm=B(Bi)`
    align-items: center;
    padding: 10px 14px;
`,Ym=B.div`
    flex: 1;
`,Xm=B.button`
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
`,Zm=B(F)`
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
`,Qm=`yafm.conflicts.last`;function $m(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function eh({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=V(),c=(r?$m(Di(Qm)):null)??$m(n),[l,u]=(0,X.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,X.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return eo({onCancel:()=>i(null),initialFocus:d}),(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,$.jsxs)(nh,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(rh,{children:[(0,$.jsx)(ih,{children:a??s(`copy_conflicts`)}),(0,$.jsx)(ah,{children:o??(0,$.jsxs)($.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)(dh,{children:[(0,$.jsx)(fh,{children:s(`apply_to_all`)}),(0,$.jsx)(xh,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(xh,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,$.jsx)(xh,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,$.jsx)(oh,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)(sh,{children:[(0,$.jsxs)(ch,{children:[(0,$.jsxs)(lh,{title:e.source,children:[(0,$.jsx)(th,{directory:e.directory,path:e.source}),(0,$.jsx)(ph,{children:e.name})]}),(0,$.jsx)(uh,{children:`→`}),(0,$.jsxs)(lh,{title:e.destination,children:[(0,$.jsx)(th,{directory:e.directory,path:e.destination}),(0,$.jsx)(ph,{children:e.name})]}),e.samePath?(0,$.jsx)(hh,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(mh,{$older:!1,$newer:!1}):(0,$.jsx)(mh,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(gh,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(_h,{children:s(`source`)}),(0,$.jsx)(_h,{children:s(`destination`)}),(0,$.jsxs)(vh,{children:[s(`modified`),n&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(yh,{$new:a,children:Te(e.sourceModified)}),(0,$.jsx)(yh,{$new:i,children:e.targetModified>0?Te(e.targetModified):`—`}),(0,$.jsxs)(vh,{children:[s(`created`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(yh,{$new:o,children:Te(e.sourceCreated)}),(0,$.jsx)(yh,{$new:c,children:e.targetCreated>0?Te(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(vh,{children:s(`size`)}),(0,$.jsx)(yh,{$new:e.sourceSize>e.targetSize,children:De(e.sourceSize)}),(0,$.jsx)(yh,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?De(e.targetSize):`—`})]})]}),(0,$.jsxs)(bh,{children:[(0,$.jsx)(xh,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(xh,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,$.jsx)(xh,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(Sh,{children:[(0,$.jsx)(Ch,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)(wh,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)(hh,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(Th,{children:[(0,$.jsx)(Eh,{}),(0,$.jsx)(Dh,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,$.jsx)(Oh,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];xi(Qm,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function th({path:e,directory:t}){let n=ir(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(st,{size:22}):(0,$.jsx)(Zt,{size:22})}var nh=B(Y)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,rh=B.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,ih=B.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,ah=B.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,oh=B.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,sh=B.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,ch=B.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,lh=B.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,uh=B.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,dh=B.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,fh=B.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,ph=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mh=B.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,hh=B.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,gh=B.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,_h=B.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,vh=B.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,yh=B.span`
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
`,bh=B.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,xh=B.button`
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
`,Sh=B.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,Ch=B(fe)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,wh=B(Fe)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Th=B(Bi)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Eh=B.div`
    flex: 1;
`,Dh=B(F)`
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
`,Oh=B(Dh)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function kh(){let e=V(),[t,n]=(0,X.useState)(null);(0,X.useEffect)(()=>Qi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&H.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(yo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Ah(){let e=V(),[t,n]=(0,X.useState)(null),[r,i]=(0,X.useState)(``),a=(0,X.useRef)(null),o=(0,X.useRef)(null);(0,X.useEffect)(()=>(zr((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>zr(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(eo({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,$.jsxs)(jh,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Ri,{children:e(`archive_password`)}),(0,$.jsx)(Mh,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(Nh,{title:t.archive,children:t.archive}),(0,$.jsx)(Ph,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,$.jsxs)(Fh,{children:[(0,$.jsx)(F,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,$.jsx)(Re,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var jh=B(Y)`
    width: min(430px, 100%);
`,Mh=B.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Nh=B.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ph=B(Ne)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Fh=B(Bi)`
    margin-top: 16px;
`;function Ih({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=V(),v=(0,X.useRef)(null),y=c??_(`search_this_folder`);(0,X.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)(Lh,{children:[(0,$.jsx)(_t,{}),(0,$.jsx)(Rh,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(zh,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(Bh,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)($e,{size:12})}),(0,$.jsx)(Bh,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(ut,{size:12})}),(0,$.jsx)(Bh,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(ut,{size:12})})]}),(0,$.jsx)(Vh,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)(Vh,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(Hh,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(ct,{size:12}):(0,$.jsx)(rt,{size:12})}),(0,$.jsx)(Bh,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(nt,{size:12})})]})}var Lh=B.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Qt}
    color: var(--text-muted);
    ${jt}
`,Rh=B.input`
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
`,zh=B.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Bh=B.button`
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
`,Vh=B.button`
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
`,Hh=B(Vh)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Uh({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=V(),s=Ca(),[c,l]=(0,X.useState)(!1),[u,d]=(0,X.useState)(``),[f,p]=(0,X.useState)([]),[m,h]=(0,X.useState)(0),[g,_]=(0,X.useState)(null),[v,y]=(0,X.useState)(null),b=Bf(),S=(0,X.useRef)(null),C=(0,X.useRef)(null),w=(0,X.useRef)(0),T=Pe(e),E=T?b[`${T.deviceId}/${T.shareId}`]??null:null;(0,X.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,X.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,X.useEffect)(()=>{c&&S.current?.select()},[c]),(0,X.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let ee=()=>{d(e.replace(/\\/g,`/`)),l(!0)},D=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,X.useEffect)(()=>{if(!c){p([]);return}let e=qh(u);if(!e){p([]);return}let t=new AbortController,n=window.setTimeout(()=>{Mn(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));p(i),h(0)},()=>{t.signal.aborted||p([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[u,c]);let te=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,X.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,$.jsxs)($h,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,$.jsxs)(rg,{children:[(0,$.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?te(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):D(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,$.jsx)(x,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(nt,{size:12})}),(0,$.jsx)(x,{$apply:!0,onClick:D,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)($e,{size:14})})]}),f.length>0&&g&&(0,$a.createPortal)((0,$.jsx)(eg,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,$.jsxs)(tg,{$active:t===m,onClick:t=>te(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,$.jsx)($c,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(ng,{children:e.name})]},e.path))}),document.body)]});let ne=t?[{label:t,path:e,icon:n}]:Wh(e,E)??Kh(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Jh,{onClick:ee,title:o(`click_to_type_a_path`),children:ne.map((t,n)=>(0,$.jsxs)(Yh,{$last:n===ne.length-1,children:[n>0&&(0,$.jsx)(Zh,{children:(0,$.jsx)(ut,{size:9})}),(0,$.jsxs)(Qh,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(Xh,{children:(0,$.jsx)($s,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(Xh,{children:t.icon}),t.label]})]},t.path))}),v&&(0,$.jsx)(Ii,{items:[{label:o(`open`),icon:(0,$.jsx)(Et,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(gt,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void ji(v.path)},...Wf(v.path)?[]:[{label:o(`properties`),icon:(0,$.jsx)(xt,{size:14}),onSelect:()=>void ur([v.path])}]],onClose:()=>y(null),x:v.x,y:v.y})]})}function Wh(e,t){let n=Pe(e);if(!n)return null;let r=b(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(tt,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function Gh(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Kh(e,t){let n=Gh(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>j(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function qh(e){if(Wf(e)||S(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Jh=B.div`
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
`,Yh=B.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Xh=B.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Zh=B.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Qh=B.button`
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
`,$h=B.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,eg=B.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Qt}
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
`,tg=B.button`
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
`,ng=B.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rg=B(y)`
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
`;function ig({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:o=``,version:s=0,historyVersion:c=0,hiddenViews:l=[],hiddenPanels:d=[],asideRef:f,onNavigate:p,onOpenView:h}){let[g,_]=(0,X.useState)([]),v=V(),[y,b]=(0,X.useState)(null),x=Ca();(0,X.useEffect)(()=>{On().then(e=>{b(e),_(oi(e,o).filter(e=>e.pinned))},()=>{b(null),_([])})},[s,o]),(0,X.useEffect)(()=>{if(!H.available)return;let e=g.filter(e=>e.kind===`folder`).map(e=>e.path||o).filter(e=>e.length>0);return H.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>H.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[g,o]);let S=a===`files`;return(0,$.jsxs)(fg,{ref:f,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(pg,{children:[!l.includes(`home`)&&(0,$.jsxs)(vg,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>h(`home`,li(e)),title:v(`overview`),type:`button`,children:[(0,$.jsx)(Mt,{}),(0,$.jsx)(bg,{children:v(`overview`)})]}),!l.includes(`recycle`)&&(0,$.jsxs)(vg,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>h(`recycle`,li(e)),title:v(`recycle_bin`),type:`button`,children:[(0,$.jsx)(ot,{}),(0,$.jsx)(bg,{children:v(`recycle_bin`)})]}),!l.includes(`gallery`)&&(0,$.jsxs)(vg,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>h(`gallery`,li(e)),title:v(`gallery`),type:`button`,children:[(0,$.jsx)(Tt,{}),(0,$.jsx)(bg,{children:v(`gallery`)})]}),!l.includes(`history`)&&(0,$.jsxs)(vg,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>h(`history`,li(e)),title:v(`history`),type:`button`,children:[(0,$.jsx)(Vt,{}),(0,$.jsx)(bg,{children:v(`history`)})]})]}),g.filter(e=>!d.includes(e.kind)).map(a=>(0,$.jsxs)(hg,{children:[(0,$.jsxs)(vg,{as:`div`,$active:!1,children:[(0,$.jsx)(yg,{children:(0,$.jsx)(Yr,{panel:a,size:16})}),(0,$.jsx)(bg,{children:v(a.title)})]}),(0,$.jsx)(gg,{children:(0,$.jsxs)(_g,{"data-scrollbar":`none`,children:[a.kind===`quick`&&Xr(a,e,y).map(e=>(0,$.jsxs)(vg,{$active:S&&j(i,e.path),"data-sidebar-active":S&&j(i,e.path)?`true`:void 0,onClick:t=>p(e.path,li(t)),title:e.path,type:`button`,children:[(0,$.jsx)($s,{place:e}),(0,$.jsx)(bg,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=wa(x,e.path);return(0,$.jsxs)(vg,{$active:S&&j(i,e.path),onClick:t=>e.isDirectory?p(e.path,li(t)):void sr(e.path),title:e.path,type:`button`,children:[t&&x.useIcons?(0,$.jsx)($s,{place:t}):(0,$.jsx)($c,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(bg,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,$.jsx)(sg,{historyVersion:c,onNavigate:p}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,$.jsxs)(vg,{$active:S&&j(i,e.name),onClick:t=>p(e.name,li(t)),title:e.name,type:`button`,children:[(0,$.jsx)(it,{}),(0,$.jsxs)(bg,{children:[u(e),(0,$.jsxs)(xg,{children:[De(e.freeSpace),` free`]}),(0,$.jsx)(Sg,{duration:130,ratio:t,tone:m(t)})]})]},e.name)}),a.kind===`favorites`&&(0,$.jsx)(lg,{favorites:y?.favorites??[],onNavigate:p}),a.kind===`share`&&(0,$.jsx)(cg,{onNavigate:p}),a.kind===`folder`&&(0,$.jsx)(ug,{onNavigate:p,path:a.path||o})]})})]},a.id)),!l.includes(`settings`)&&(0,$.jsx)(mg,{children:(0,$.jsxs)(vg,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>h(`settings`,li(e)),title:v(`settings`),type:`button`,children:[(0,$.jsx)(xt,{}),(0,$.jsx)(bg,{children:v(`settings`)})]})})]})}var ag=10,og=40;function sg({historyVersion:e=0,onNavigate:t}){let n=V(),[r,i]=(0,X.useState)(null),a=Ca();return(0,X.useEffect)(()=>{Hn().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=wa(a,e.path);return(0,$.jsxs)(vg,{$active:!1,onClick:n=>t(e.path,li(n)),title:g(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,$.jsx)($s,{place:r}):(0,$.jsx)($c,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(bg,{children:r?.name||e.name})]},e.path)})}function cg({onNavigate:e}){let t=V(),[n,r]=(0,X.useState)(null);(0,X.useEffect)(()=>{pi().then(r,()=>r([]))},[]),(0,X.useEffect)(()=>H.on(e=>{e.type===`share.peers`&&pi().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,$.jsx)(vg,{as:`div`,$active:!1,children:(0,$.jsx)(bg,{children:t(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:i.map(({peer:t,share:n})=>(0,$.jsxs)(vg,{$active:!1,onClick:r=>e(b(t.id,n.id),li(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,$.jsx)(tt,{size:16}),(0,$.jsxs)(bg,{children:[n.name,(0,$.jsx)(xg,{children:t.name})]})]},`${t.id}:${n.id}`))})}function lg({favorites:e,onNavigate:t}){let n=V(),r=Ca();return e.length===0?(0,$.jsx)(vg,{as:`div`,$active:!1,children:(0,$.jsx)(bg,{children:n(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let n=wa(r,e.path);return(0,$.jsxs)(vg,{$active:!1,onClick:n=>e.isDirectory?t(e.path,li(n)):void sr(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,$.jsx)($s,{place:n}):(0,$.jsx)($c,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(bg,{children:n?.name||e.name})]},e.path)})})}function ug({path:e,onNavigate:t}){let[n,r]=(0,X.useState)(null);(0,X.useEffect)(()=>{e&&(r(null),er(e,!1).then(r,()=>r(null)))},[e]),(0,X.useEffect)(()=>{if(e&&H.available)return Qi(`fs.changed`,t=>{typeof t?.path==`string`&&j(t.path,e)&&er(e,!1,!1,0,void 0,void 0,!0).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,ag),o=i.filter(e=>!e.isDirectory).slice(0,og);return(0,$.jsxs)($.Fragment,{children:[a.map(e=>(0,$.jsx)(dg,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,$.jsx)(dg,{entry:e,onNavigate:t},e.fullPath))]})}function dg({entry:e,onNavigate:t}){let n=Ca(),r=wa(n,e.fullPath);return(0,$.jsxs)(vg,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,li(n)):void sr(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,$.jsx)($s,{place:r}):(0,$.jsx)($c,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(bg,{children:r?.name||e.name})]})}var fg=B.aside`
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

    &:not(:hover):not(:focus-within) ${()=>xg},
    &:not(:hover):not(:focus-within) ${()=>Sg} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,pg=B.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,mg=B(pg)`
    margin-top: auto;
`,hg=B.div`
    display: flex;
    flex-direction: column;
`,gg=B.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${fg}:hover ${hg}:hover > &,
    ${fg}:focus-within ${hg}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,_g=B.div`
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
`,vg=B.button`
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
`,yg=B.span`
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
`,bg=B.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xg=B.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Sg=B(Be)`
    margin-top: 1px;
`;function Cg({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=V(),o=Xf(),s=(0,X.useRef)(null),c=r;return Me(s,()=>c(!1),{enabled:n}),(0,$.jsxs)(wg,{ref:s,children:[(0,$.jsx)(Ve,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)(Ze,{size:15})}),n&&(0,$.jsxs)(P,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(Se,{children:[(0,$.jsxs)(he,{children:[(0,$.jsx)(Ze,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(ke,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),e.length===0?(0,$.jsx)(kg,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(je,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Kf(n);return(0,$.jsxs)(Tg,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)(Jf,{location:n}),(0,$.jsxs)(Eg,{children:[(0,$.jsx)(Dg,{children:o(n)}),(0,$.jsx)(Og,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var wg=B.div`
    position: relative;
    display: flex;
`,Tg=B.button`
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
`,Eg=B.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Dg=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Og=B.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kg=B.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Ag({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=V(),l=(0,X.useRef)(null),u=s;return Me(l,()=>u(!1),{enabled:o}),(0,$.jsxs)(Mg,{ref:l,children:[(0,$.jsx)(Ve,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,$.jsx)(lt,{size:15})}),o&&(0,$.jsxs)(P,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,$.jsxs)(Se,{children:[(0,$.jsxs)(he,{children:[(0,$.jsx)(lt,{size:12}),c(`all_tabs`)]}),(0,$.jsx)(ke,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),(0,$.jsxs)(je,{children:[(0,$.jsx)(Ng,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,$.jsxs)(Pg,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,$.jsx)(Fg,{children:(0,$.jsx)(jg,{tab:e})}),(0,$.jsxs)(Ig,{children:[(0,$.jsxs)(Lg,{children:[e.pinned&&(0,$.jsx)(Rg,{children:(0,$.jsx)(Dt,{size:9})}),e.title]}),(0,$.jsxs)(Bg,{children:[n&&(0,$.jsxs)(Vg,{children:[(0,$.jsx)(Hg,{$color:n.color}),n.name]}),(0,$.jsx)(zg,{children:e.path})]})]})]},e.id)}),(0,$.jsx)(Ng,{children:c(`saved_groups`)}),n.length===0?(0,$.jsx)(Wg,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,$.jsxs)(Pg,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,$.jsx)(Fg,{children:(0,$.jsx)(Ug,{$color:e.color})}),(0,$.jsxs)(Ig,{children:[(0,$.jsx)(Lg,{children:e.name}),(0,$.jsx)(zg,{children:g(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,$.jsxs)(Gg,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,$.jsx)(Vt,{size:14}),c(`history`)]})]})]})}function jg({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(en,{size:13});case`settings`:return(0,$.jsx)(xt,{size:13});case`recycle`:return(0,$.jsx)(ot,{size:13});case`gallery`:return(0,$.jsx)(Tt,{size:13});case`history`:return(0,$.jsx)(Vt,{size:13});default:return e.archive?(0,$.jsx)(W,{size:13}):(0,$.jsx)(st,{size:13})}}var Mg=B.div`
    position: relative;
    display: flex;
`,Ng=B.span`
    padding: 9px 12px 5px;
    ${ye}
    font-size: 9px;
`,Pg=B.button`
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
`,Fg=B.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Ig=B.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Lg=B.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rg=B.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,zg=B.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bg=B.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Vg=B.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Hg=B.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,Ug=B.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,Wg=B.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Gg=B.button`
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
`,Kg=B.span`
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
`;function qg({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=V(),s=(0,X.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return Me(s,()=>i(!1),{enabled:r}),(0,$.jsxs)(Yg,{ref:s,children:[(0,$.jsxs)(Xg,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?g(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,$.jsx)(Bt,{size:13}),l>0&&(0,$.jsx)(Kg,{children:l>9?`9+`:l})]}),r&&(0,$.jsxs)(P,{$maxHeight:`396px`,$width:`348px`,children:[(0,$.jsxs)(Zg,{children:[(0,$.jsxs)(he,{children:[(0,$.jsx)(Bt,{size:12}),o(`status_center`)]}),(0,$.jsxs)(Qg,{children:[(0,$.jsx)($g,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,$.jsx)(ke,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]})]}),e.length===0?(0,$.jsx)(e_,{children:o(`no_operations_yet`)}):(0,$.jsx)(je,{$padding:`4px`,children:e.map(e=>(0,$.jsx)(Jg,{onCancel:n,task:e},e.id))})]})]})}function Jg({task:e,onCancel:t}){let n=V(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,$.jsxs)(t_,{children:[(0,$.jsxs)(n_,{children:[(0,$.jsx)(r_,{$state:e.state,children:e.state===`done`?(0,$.jsx)($e,{size:10}):e.state===`failed`?(0,$.jsx)(nt,{size:10}):(0,$.jsx)(Oe,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,$.jsx)(i_,{title:e.label,children:e.label}),s&&(0,$.jsx)(a_,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,$.jsxs)(a_,{children:[De(e.bytesDone),` / `,De(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(a_,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,$.jsx)(o_,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,$.jsx)(nt,{size:9})})]}),o&&(0,$.jsx)(s_,{children:(0,$.jsx)(c_,{$percent:a,$indeterminate:r===0})}),e.error&&(0,$.jsx)(l_,{children:e.error})]})}var Yg=B.div`
    position: relative;
    display: flex;
`,Xg=B(Ve)`
    position: relative;
`,Zg=B(Se)`
    gap: 10px;
`,Qg=B.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,$g=B.button`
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
`,e_=B.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,t_=B.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Jt}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,n_=B.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,r_=B.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,i_=B.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,a_=B.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,o_=B.button`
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
`,s_=B.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,c_=B.div`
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
`,l_=B.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function u_(){if(!H.available)return[];try{return(await Sn.readBlock(`/history`)).rows.map(e=>{let t=f_(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await H.request(`fs.history.list`)).entries}}async function d_(e){return H.available?(await H.request(`fs.history.undoTo`,{id:e})).ok:!1}function f_(e){return typeof e==`string`?e:``}function p_({open:e,onOpenChange:t,shortcut:r=``}){let i=V(),[a,o]=(0,X.useState)([]),[s,c]=(0,X.useState)(!1),l=(0,X.useRef)(null),u=t,d=()=>void u_().then(o,()=>o([]));(0,X.useEffect)(()=>{if(!e)return;let t=()=>{document.hidden||d()};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[e]),Me(l,()=>u(!1),{enabled:e});let f=async e=>{c(!0);try{await d_(e),d()}finally{c(!1)}};return(0,$.jsxs)(g_,{ref:l,children:[(0,$.jsx)(Ve,{$active:e,"data-shortcut":r||void 0,onClick:()=>u(!e),title:i(`history`),type:`button`,children:(0,$.jsx)(Vt,{size:14})}),e&&(0,$.jsxs)(P,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(Se,{children:[(0,$.jsxs)(he,{children:[(0,$.jsx)(Vt,{size:12}),i(`history`)]}),(0,$.jsx)(ke,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),a.length===0?(0,$.jsx)(w_,{children:i(`no_operations_yet`)}):(0,$.jsx)(je,{children:a.map(e=>(0,$.jsxs)(__,{children:[(0,$.jsxs)(v_,{children:[(0,$.jsxs)(y_,{children:[(0,$.jsx)(h_,{label:e.label}),m_(i,e.label)]}),(0,$.jsx)(b_,{children:n(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(x_,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(S_,{children:(0,$.jsx)(C_,{disabled:!e.applied||!e.restorable||s,onClick:()=>void f(e.id),type:`button`,children:i(`undo`)})})]},e.id))})]})]})}function m_(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function h_({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(ot,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(ft,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(un,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(W,{size:13}):e.startsWith(`new`)?(0,$.jsx)(gt,{size:13}):(0,$.jsx)(Et,{size:13})}var g_=B.div`
    position: relative;
    display: flex;
`,__=B.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,v_=B.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,y_=B.span`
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
`,b_=B.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,x_=B.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,S_=B.div`
    display: flex;
    justify-content: flex-end;
`,C_=B(Fe)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,w_=B.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,T_=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(T_||{}),E_=[0,1],D_=[1,0],O_=[2,3],k_=[3,2],A_={L:E_,M:D_,Q:O_,H:k_},j_=/^\d*$/,M_=/^[A-Z0-9 $%*+./:-]*$/,N_=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,P_=1,F_=40,I_=3,L_=3,R_=40,z_=10,B_=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],V_=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],H_=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<P_||e>F_)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,T_.Timing),this.setFunctionModule(e,6,e%2==0,T_.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,W_(r,e));this.setFunctionModule(8,7,W_(r,6)),this.setFunctionModule(8,8,W_(r,7)),this.setFunctionModule(7,8,W_(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,W_(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,W_(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,W_(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=W_(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,T_.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,T_.Alignment)}setFunctionModule(e,t,n,r=T_.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==av(t,n))throw RangeError(`Invalid argument`);let r=V_[n[0]][t],i=B_[n[0]][t],a=Math.floor(iv(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=ov(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=sv(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(iv(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=W_(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=I_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*R_),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*R_}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=I_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*R_),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*R_}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=L_)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*z_,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function U_(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function W_(e,t){return!!(e>>>t&1)}var G_=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},K_=[1,10,12,14],q_=[2,9,11,13],J_=[4,8,16,16];function Y_(e,t){return e[Math.floor((t+7)/17)+1]}function X_(e){let t=[];for(let n of e)U_(n,8,t);return new G_(J_,e.length,t)}function Z_(e){if(!ev(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);U_(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new G_(K_,e.length,t)}function Q_(e){if(!tv(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=N_.indexOf(e.charAt(n))*45;r+=N_.indexOf(e.charAt(n+1)),U_(r,11,t)}return n<e.length&&U_(N_.indexOf(e.charAt(n)),6,t),new G_(q_,e.length,t)}function $_(e){return e===``?[]:ev(e)?[Z_(e)]:tv(e)?[Q_(e)]:[X_(rv(e))]}function ev(e){return j_.test(e)}function tv(e){return M_.test(e)}function nv(e,t){let n=0;for(let r of e){let e=Y_(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function rv(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function iv(e){if(e<P_||e>F_)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function av(e,t){return Math.floor(iv(e)/8)-B_[t[0]][e]*V_[t[0]][e]}function ov(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=cv(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=cv(n,2)}return t}function sv(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=cv(t,e))}return n}function cv(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function lv(e,t,n=1,r=40,i=-1,a=!0){if(!(P_<=n&&n<=r&&r<=F_)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=av(o,t)*8,i=nv(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[D_,O_,k_])a&&s<=av(o,e)*8&&(t=e);let c=[];for(let t of e){U_(t.mode[0],4,c),U_(t.numChars,Y_(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=av(o,t)*8;U_(0,Math.min(4,l-c.length),c),U_(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)U_(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new H_(o,t,u,i)}function uv(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?$_(e):Array.isArray(e)?[X_(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=lv(c,A_[n],i,a,o,r),u=dv({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function dv(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=T_.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function fv(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function pv(e,t={}){let n=uv(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${fv(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${fv(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function mv({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=V(),[a,o]=(0,X.useState)(null),[s,c]=(0,X.useState)(!1),l=(0,X.useRef)(null),u=n;(0,X.useEffect)(()=>{let e=()=>{document.hidden||gi().then(o,()=>void 0)};e();let n=window.setInterval(e,t?2500:5e3);return document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(n),document.removeEventListener(`visibilitychange`,e)}},[t]),Me(l,()=>u(!1),{enabled:t});let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>j(t.path,e))??!1;return(0,$.jsxs)(hv,{ref:l,children:[(0,$.jsxs)(gv,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,$.jsx)(tt,{size:15}),a&&a.shares.length>0&&(0,$.jsx)(Kg,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,$.jsxs)(P,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,$.jsxs)(Se,{children:[(0,$.jsxs)(he,{children:[(0,$.jsx)(et,{size:12}),i(`share`)]}),(0,$.jsx)(ke,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),(0,$.jsxs)(je,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,$.jsxs)(_v,{children:[(0,$.jsx)(St,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,$.jsx)(Sv,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,$.jsx)(Cv,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,$.jsxs)(wv,{children:[(0,$.jsxs)(Tv,{children:[(0,$.jsx)(Ev,{title:e.path,children:e.name}),(0,$.jsx)(Ov,{disabled:s,onClick:()=>void d(()=>fi(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),(0,$.jsx)(Dv,{title:e.path,children:e.path}),(0,$.jsxs)(kv,{children:[(0,$.jsxs)(Av,{$active:e.mode===`client`,onClick:()=>void d(()=>bi(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(St,{size:11}),i(`app`)]}),(0,$.jsxs)(Av,{$active:e.mode===`web`,onClick:()=>void d(()=>bi(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(Ye,{size:11}),i(`web`)]})]})]},e.id)),(0,$.jsxs)(jv,{disabled:s||e.length===0||f,onClick:()=>void d(()=>_i(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,$.jsx)(gt,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,$.jsxs)(Mv,{children:[(0,$.jsxs)(Nv,{children:[(0,$.jsx)(Ye,{size:12}),i(`browser_access`)]}),(0,$.jsxs)(yv,{children:[(0,$.jsx)(bv,{children:a.urls.map(e=>(0,$.jsx)(Pv,{onClick:()=>void bt(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,$.jsx)(vv,{value:a.preferredUrl})]}),(0,$.jsx)(Sv,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var hv=B.div`
    position: relative;
    display: flex;
`,gv=B(Ve)`
    position: relative;
`,_v=B.div`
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
`;function vv({value:e}){let t=V(),n=(0,X.useMemo)(()=>pv(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(xv,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var yv=B.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,bv=B.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,xv=B.div`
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
`,Sv=B.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,Cv=B.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,wv=B.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${nn}
`,Tv=B.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Ev=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dv=B.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ov=B.button`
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
`,kv=B.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Av=B.button`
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
`,jv=B.button`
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
`,Mv=B.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Nv=B.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Pv=B.button`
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
`,Fv=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Iv=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Lv=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Rv=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),zv=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Bv=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function Vv({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:ee,groups:D=[],selectedTabs:te,onToggleGroup:ne,onTabContextMenu:re,onGroupContextMenu:ie,onTabSelect:ae,onReorderGroup:oe,onReorderToEnd:se,onReorderGroupToEnd:O,savedGroups:ce=[],onRestoreSavedGroup:k,onOpenHistory:le}){let A=V(),j=Kt(),ue=zt(),[de,fe]=(0,X.useState)({left:!1,right:!1}),[M,pe]=(0,X.useState)(null),[me,he]=(0,X.useState)(null),[ge,_e]=(0,X.useState)(null),[ve,N]=(0,X.useState)(null),[ye,be]=(0,X.useState)(`before`),[P,xe]=(0,X.useState)(null),[Se,F]=(0,X.useState)(null),we=(0,X.useRef)(null),Te=(0,X.useRef)(null),Ee=(0,X.useRef)(null),De=e.find(e=>e.id===t)?.kind,Oe=De===`files`||De===`recycle`||De===`gallery`,ke=(0,X.useCallback)(()=>{let e=Te.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;fe(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,X.useEffect)(()=>{ke();let e=Te.current;if(!e)return;let t=new ResizeObserver(ke);return t.observe(e),()=>t.disconnect()},[ke,e.length]),(0,X.useEffect)(()=>()=>{we.current&&window.clearTimeout(we.current.timer)},[]),(0,X.useEffect)(()=>{Ee.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Ae=e=>Te.current?.scrollBy({left:e,behavior:`smooth`}),je=()=>{we.current&&window.clearTimeout(we.current.timer),we.current=null,N(null)},Me=(0,X.useRef)(void 0),Ne=()=>{window.clearTimeout(Me.current),Me.current=void 0,_e(null)},Pe=()=>{P||(window.clearTimeout(Me.current),Me.current=window.setTimeout(()=>_e(null),160))},I=()=>{window.clearTimeout(Me.current),Me.current=void 0},Fe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();_e({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,X.useEffect)(()=>()=>window.clearTimeout(Me.current),[]),(0,X.useEffect)(()=>{ge&&!D.find(e=>e.id===ge.id)?.collapsed&&_e(null)},[D,ge]);let Ie=e=>e.groupId?D.find(t=>t.id===e.groupId):void 0,Le=[],Re=new Map;for(let n of e){let e=Ie(n);if(!e){Le.push({kind:`tab`,tab:n});continue}let r=Re.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Re.set(e.id,r),Le.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let ze=e=>(0,$.jsxs)(iy,{$active:e.id===t,$dragging:M===e.id,$dropTarget:ve===e.id,$dropAfter:ye===`after`,$pinned:!!e.pinned,$selected:te?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!nl(t.dataTransfer)||!Hv(e)||(t.preventDefault(),we.current?.id===e.id))return;je(),N(e.id);let n=window.setTimeout(()=>{i(e.id),we.current=null},500);we.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(we.current?.id===e.id||ve===e.id)&&je()},onDragEnd:()=>{pe(null),je()},onDragOver:t=>{if(me||M){if(e.id!==M&&e.groupId!==me){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(ve!==e.id||ye!==r)&&(N(e.id),be(r))}t.preventDefault()}else nl(t.dataTransfer)&&Hv(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>pe(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(me)oe?.(me,e.id,r),he(null);else if(M)s(M,e.id,r,e.groupId??null);else if(Hv(e)&&nl(t.dataTransfer)){let{paths:n,move:r}=rl(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}pe(null),je()},onClick:t=>{ae?ae(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),re?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Ee:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(Uv,{tab:e}),!e.pinned&&(0,$.jsx)(ay,{children:e.title}),!e.pinned&&e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(oy,{children:`|`}),(0,$.jsx)(Wv,{place:e.partner.place}),(0,$.jsx)(ay,{children:e.partner.title})]}),!e.pinned&&(0,$.jsx)(sy,{"data-shortcut":Qr(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:A(`close_tab`),children:(0,$.jsx)(Lv,{})})]},e.id),Be={onDragOver:e=>{(M||me)&&e.preventDefault()},onDrop:e=>{(M||me)&&(e.preventDefault(),me?(O?.(me),he(null)):M&&(se?.(M),pe(null),je()))}};return(0,$.jsxs)(Gv,{children:[(0,$.jsx)(Kv,{children:(0,$.jsx)(St,{size:19})}),(0,$.jsxs)(qv,{children:[de.left&&(0,$.jsx)(ry,{onClick:()=>Ae(-180),title:A(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(Fv,{})}),(0,$.jsx)(Jv,{"data-scrollbar":`none`,onScroll:ke,onWheel:e=>{let t=Te.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:Te,children:Le.map(t=>t.kind===`group`?(0,$.jsxs)(Yv,{$color:t.group.color,children:[(0,$.jsxs)(Xv,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ne(),ne?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ne(),ie?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>he(null),onDragOver:e=>{(me&&me!==t.group.id||M)&&e.preventDefault()},onDragStart:e=>{he(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(me){if(me===t.group.id)return;n.preventDefault(),o&&oe?.(me,o.id,a),he(null)}else M&&!r.some(e=>e.id===M)&&(n.preventDefault(),o&&s(M,o.id,a,t.group.id),pe(null))},onPointerEnter:e=>Fe(t.group,e.currentTarget),onPointerLeave:Pe,title:t.group.collapsed?A(`expand_group`):A(`collapse_group`),type:`button`,children:[(0,$.jsx)(Zv,{style:{background:t.group.color}}),(0,$.jsx)(Qv,{children:t.group.name}),(0,$.jsx)($v,{children:t.group.count}),(0,$.jsx)(ey,{$collapsed:t.group.collapsed,children:(0,$.jsx)(Iv,{})})]}),t.tabs.map(ze)]},`group-${t.group.id}`):ze(t.tab))}),de.right&&(0,$.jsx)(ry,{onClick:()=>Ae(180),title:A(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(Iv,{})}),(0,$.jsx)(ly,{"data-shortcut":Qr(E.newTab),onClick:o,title:A(`new_tab`),type:`button`,children:(0,$.jsx)(gt,{size:13})}),(0,$.jsx)(cy,{...Be})]}),ge&&(()=>{let t=D.find(e=>e.id===ge.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,$a.createPortal)((0,$.jsx)(ty,{onPointerEnter:I,onPointerLeave:Pe,style:{left:ge.left,top:ge.top},children:n.map(e=>(0,$.jsxs)(ny,{$drop:Se?.id===e.id?Se.after?`after`:`before`:null,$dragging:P===e.id,draggable:!0,onClick:()=>{Ne(),i(e.id)},onDragEnd:()=>{xe(null),F(null)},onDragOver:t=>{if(!P||P===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(Se?.id!==e.id||Se.after!==r)&&F({id:e.id,after:r}),I()},onDragStart:t=>{xe(e.id),t.dataTransfer.effectAllowed=`move`,I()},onDrop:n=>{if(!P||P===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(P,e.id,n.clientY>r.top+r.height/2,t.id),xe(null),F(null),I()},type:`button`,children:[(0,$.jsx)(Uv,{tab:e}),(0,$.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,$.jsx)(uy,{...ue,...Be}),(0,$.jsxs)(dy,{children:[(0,$.jsx)(py,{$active:b,"data-shortcut":Qr(E.splitView),disabled:!x,onClick:S,title:A(b?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(dt,{size:15})}),(0,$.jsx)(py,{$active:C,"data-shortcut":Qr(E.detailsPanel),disabled:!w,onClick:T,title:A(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(Lt,{size:15})}),(0,$.jsxs)(fy,{$active:v,"data-shortcut":Qr(E.fileTray),onClick:y,title:A(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)(Xt,{size:14}),_>0&&(0,$.jsx)(Kg,{children:_>9?`9+`:_})]}),(0,$.jsx)(Ag,{tabs:e,groups:D,savedGroups:ce,onSelect:e=>i(e),onRestoreGroup:e=>k?.(e),onOpenHistory:e=>le?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,$.jsx)(Cg,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Qr(E.closedTabsPanel)}),(0,$.jsx)(p_,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Qr(E.historyPanel)}),(0,$.jsx)(mv,{currentFolder:ee,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Qr(E.sharePanel)}),(0,$.jsx)(qg,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Qr(E.statusCenter)}),(0,$.jsx)(Ce,{...l,disabled:!Oe,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Qr(E.viewMenu)}),(0,$.jsx)(my,{onClick:j.minimize,title:A(`minimize`),type:`button`,children:(0,$.jsx)(Rv,{})}),(0,$.jsx)(my,{onClick:j.toggleMaximize,title:j.maximized?A(`restore`):A(`maximize`),type:`button`,children:j.maximized?(0,$.jsx)(Bv,{}):(0,$.jsx)(zv,{})}),(0,$.jsx)(hy,{onClick:j.close,title:A(`close`),type:`button`,children:(0,$.jsx)(Lv,{})})]})]})}function Hv(e){return e.kind===`files`&&(!re(e.path)||ae(e.path))}function Uv({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(en,{size:13});case`settings`:return(0,$.jsx)(xt,{size:13});case`recycle`:return(0,$.jsx)(ot,{size:13});default:return e.archive?(0,$.jsx)(W,{size:13}):(0,$.jsx)(Wv,{place:e.place})}}function Wv({place:e}){return e?(0,$.jsx)($s,{place:e,size:13}):(0,$.jsx)(st,{size:13})}var Gv=B.header`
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
`,Kv=B.span`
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
`,qv=B.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,Jv=B.div`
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
`,Yv=B.div`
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
`,Xv=B.button`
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
`,Zv=B.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Qv=B.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$v=B.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,ey=B.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,ty=B.div`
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
    ${tn}
`,ny=B.button`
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
`,ry=B.button`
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
`,iy=B.button`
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
`,ay=B.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oy=B.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,sy=B.span`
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
`,cy=B.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,ly=B.button`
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
`,uy=B.div`
    flex: 1;
    min-width: 28px;
`,dy=B.div`
    display: flex;
    flex-shrink: 0;
`,fy=B.button`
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
`,py=B.button`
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
`,my=B.button`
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
`,hy=B(my)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function gy(){let[e,t]=(0,X.useState)(null),n=(0,X.useRef)(null),r=(0,X.useRef)(void 0);return(0,X.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,$a.createPortal)((0,$.jsx)(_y,{tooltip:e}),document.body):null}function _y({tooltip:e}){let t=(0,X.useRef)(null),[n,r]=(0,X.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,X.useState)(()=>e.bottom+6);return(0,X.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(vy,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(yy,{children:e.text}),e.shortcut&&(0,$.jsx)(by,{children:e.shortcut})]})}var vy=B.div`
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
    ${Jt}
`,yy=B.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,by=B.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,xy=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Sy(e){return`"${e.replaceAll(`"`,``)}"`}function Cy(e){let t=document.documentElement.style;for(let n of xy){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Sy(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function wy(){return H.available?(await H.request(`app.fonts`)).fonts??[]:[]}var Ty=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],Ey=`yafm.recycle.columns`,Dy=`yafm.recycle.preview`,Oy=`yafm.recycle.mode`,ky=`yafm.recycle.gridSize`,Ay=`yafm.recycle.iconSize`;function jy(){let e=Di(Ey),t=Ty.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function My(e){xi(Ey,e)}function Ny(){return Di(Dy)??!0}function Py(e){xi(Dy,e)}function Fy(){return Di(Oy)===`grid`?`grid`:`list`}function Iy(e){xi(Oy,e)}function Ly(){return Ci(ky,148)}function Ry(e){Ei(ky,e)}function zy(){return Ci(Ay,18)}function By(e){Ei(Ay,e)}function Vy({deviceName:e,code:t,onAccept:n,onReject:r}){let i=V(),a=(0,X.useRef)(null);return eo({onCancel:r,onConfirm:n,initialFocus:a}),(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:4500,children:(0,$.jsxs)(Hy,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(Uy,{children:[(0,$.jsx)(tt,{size:15}),i(`pair_for_sharing`)]}),(0,$.jsx)(Wy,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,$.jsx)(Gy,{children:t}),(0,$.jsx)(Ky,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(qy,{children:[(0,$.jsx)(be,{onClick:r,type:`button`,children:i(`reject`)}),(0,$.jsx)(Jy,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Hy=B(Y)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,Uy=B(Ri)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,Wy=B.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Gy=B.div`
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
`,Ky=B.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,qy=B(Bi)`
    margin-top: 4px;
`,Jy=B(Re)`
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
`,Yy=new Map;function Xy(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Zy(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Qy(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Xy(e,t);if(r.length===0)return;let i=Yy.get(n);i||(i=new Map,Yy.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function $y(e){Yy.delete(e)}function eb(e,t){let n=Yy.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Zy(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var tb=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function nb(e){return e?e instanceof HTMLInputElement?!tb.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function rb(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(nb(t))return t;return null}function ib(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function ab(e){e.focus(),document.execCommand(`delete`)}function ob(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function sb(){let e=V(),[t,n]=(0,X.useState)(null);if((0,X.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=rb(e.target)??rb(document.activeElement),r=t?ib(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,$.jsx)(at,{size:14}),disabled:!t.cuttable,onSelect:()=>{ji(t.text),r&&ab(r)}},{label:e(`copy`),icon:(0,$.jsx)(ft,{size:14}),disabled:!i,onSelect:()=>void ji(t.text)},{label:e(`paste`),icon:(0,$.jsx)(Ft,{size:14}),onSelect:()=>void Z().then(e=>{r&&e&&ob(r,e)})}]:[{label:e(`copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void ji(t.text)}];return(0,$.jsx)(Ii,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var cb=B.button`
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
`,lb=B.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,ub=`modulepreload`,db=function(e){return`/`+e},fb={},pb=function(e){return e.pathname.endsWith(`.css`)},mb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},hb=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=db(t,n);let r=s(t),i=pb(r);return mb(fb,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:ub,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},gb=(0,X.lazy)(()=>hb(()=>import(`./OverviewView-Ct734FXs.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),_b=(0,X.lazy)(()=>hb(()=>import(`./SettingsView-DcRcn8QJ.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),vb=(0,X.lazy)(()=>hb(()=>import(`./GalleryView-Ctj-6UMr.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),yb=(0,X.lazy)(()=>hb(()=>import(`./RecycleView-SogTsnG9.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,9,8,6,5]))),bb=(0,X.lazy)(()=>hb(()=>import(`./HistoryView-DoDlYAHS.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),xb=0,Sb=new Set;function Cb(e){Sb.add(e),H.send({type:`app.navigate.done`,payload:{path:e}})}var wb=20,Tb=5e3,Eb=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],Db=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function Ob(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var kb=4e3,Ab=2e4,jb=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Mb(e){return e.history[e.index]??Gf(`home`)}function Nb(e){return Kf(Mb(e))??`files`}function Pb(e){let t=Mb(e);return Kf(t)?``:e.listing?.path||t}function Fb(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||Nb(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function Ib(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function Lb(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Gn().iconSize,gridSize:e.view?.gridSize||t.gridSize||Gn().gridSize,sort:e.view?.sort??Gn().sort,sortDescending:e.view?.sortDescending??Gn().sortDescending,columns:t.columns??Gn().columns??[]}}function Rb(e=Gf(`home`)){return xb+=1,{id:`tab-${xb}`,listing:null,loading:!Kf(e),error:null,history:[e],index:0,fresh:!0,view:null}}function zb(e){let t=We(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Bb(e){return re(e)?tr(e):void 0}function Vb(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return g(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:De(n)})}function Hb(e,t){return e.fullPath===t.fullPath&&e.isDirectory===t.isDirectory&&e.size===t.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem&&e.linkCount===t.linkCount&&e.iconSource===t.iconSource&&e.linkTarget===t.linkTarget&&e.linkValid===t.linkValid&&e.isEncrypted===t.isEncrypted}function Ub(e,t,n){if(!e||!j(e.path,t.path)||e.entries.length<=t.entries.length||e.view?.sort!==t.view?.sort||e.view?.sortDescending!==t.view?.sortDescending)return t;let r=new Set(t.entries.map(e=>R(e.fullPath))),i=e.entries.length-1;for(;i>=0&&!r.has(R(e.entries[i].fullPath));)i--;if(i<0)return t;let a=new Map;for(let t=0;t<=i&&a.size<r.size;t++){let n=e.entries[t],i=R(n.fullPath);r.has(i)&&a.set(i,n)}let o=[],s=!1;for(let e of t.entries){let t=a.get(R(e.fullPath));if(!t){o.push(e);continue}let n=Hb(t,e);o.push(n?t:e),n||(s=!0)}let c=[...o,...e.entries.slice(i+1)];c.length>t.total&&(c.length=Math.max(t.total,0));let l=c.length===e.entries.length&&c.every((t,n)=>t===e.entries[n]);return{...t,entries:l?e.entries:c,signature:l?e.signature:e.signature+1,ordered:s&&(n.sort===`modified`||n.sort===`created`)?!1:t.ordered,folderSizes:{...e.folderSizes,...t.folderSizes},counts:{...e.counts,...t.counts}}}function Wb(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Gb(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Kb(){let e=V(),[t,n]=(0,X.useState)(()=>[Rb()]),[r,a]=(0,X.useState)(()=>t[0].id),[s,l]=(0,X.useState)(()=>new Set([t[0].id])),u=(0,X.useRef)(t[0].id),[d,m]=(0,X.useState)([]),[h,_]=(0,X.useState)([]),[v,y]=(0,X.useState)(null),[b,x]=(0,X.useState)(null),[C,w]=(0,X.useState)(null),[T,E]=(0,X.useState)(()=>{let e=Ci(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[ee,D]=(0,X.useState)(!1),[te,ne]=(0,X.useState)(!1),[ie,se]=(0,X.useState)(!1),O=(0,X.useRef)(null),k=(0,X.useRef)(null),[le,A]=(0,X.useState)([]),[ue,de]=(0,X.useState)([]),[fe,pe]=(0,X.useState)(null),[me,he]=(0,X.useState)(null),[ge,_e]=(0,X.useState)(null),ve=$t(),N=Tr(),[ye,be]=(0,X.useState)(null);(0,X.useEffect)(()=>(xr(e=>be(e)),()=>xr(null)),[]),(0,X.useEffect)(()=>{if(!ye)return;let t=null,n=!0;return ga(ye.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:_a(e)},()=>void 0),()=>{n=!1,_a(t)}},[ye]);let[P,Se]=(0,X.useState)(Oi),[Ce,F]=(0,X.useState)(0),[we,Te]=(0,X.useState)(0),[Ee,De]=(0,X.useState)(0),[Oe,ke]=(0,X.useState)(null),Ae=(0,X.useRef)(0),[je,Me]=(0,X.useState)(Oi),[Ne,Pe]=(0,X.useState)(0),[I,Fe]=(0,X.useState)(0),[Ie,Le]=(0,X.useState)(0),[Re,ze]=(0,X.useState)(0),Be=(0,X.useRef)(Re);Be.current=Re;let[Ve,Ue]=(0,X.useState)([]),[Ge,qe]=(0,X.useState)(10),[L,Je]=(0,X.useState)(null),Ze=Xe(He(L?.themeMode)),Qe=(0,X.useMemo)(()=>(L?.favorites??[]).map(e=>R(e.path)),[L?.favorites]),[$e,et]=(0,X.useState)(0),[z,tt]=(0,X.useState)(()=>ci()),[rt,it]=(0,X.useState)(0),[at,st]=(0,X.useState)(0),[ct,lt]=(0,X.useState)(0),[dt,pt]=(0,X.useState)(!0),[mt,ht]=(0,X.useState)(()=>{let e=Ci(`yafm.preview.width`,320);return e>=220?e:320}),[yt,bt]=(0,X.useState)(null),[St,B]=(0,X.useState)(null),[Ct,wt]=(0,X.useState)({kind:null,info:null}),[Ot,At]=(0,X.useState)(`primary`),[jt,Nt]=(0,X.useState)(null),[Pt,Ft]=(0,X.useState)(null),[It,Lt]=(0,X.useState)(null),[Rt,zt]=(0,X.useState)(null),[Bt,Ut]=(0,X.useState)(null),[Wt,Kt]=(0,X.useState)(null),[qt,Jt]=(0,X.useState)({primary:0,secondary:0}),[Yt,Zt]=(0,X.useState)({primary:null,secondary:null}),[Qt,en]=(0,X.useState)(null),[tn,U]=(0,X.useState)([]),[nn,an]=(0,X.useState)({}),[on,sn]=(0,X.useState)(!1),[ln,dn]=(0,X.useState)(null),pn=(0,X.useRef)(null),[mn,gn]=(0,X.useState)(null),[_n,yn]=(0,X.useState)(null),Sn=(0,X.useRef)([]),Dn=(0,X.useRef)([]),[kn,An]=(0,X.useState)([]),[jn,Mn]=(0,X.useState)([]),[Ln,Rn]=(0,X.useState)(!1),[Bn,Hn]=(0,X.useState)(jy),[Kn,Yn]=(0,X.useState)(Ny),[$n,ir]=(0,X.useState)(Fy),[or,ur]=(0,X.useState)(Ly),[dr,fr]=(0,X.useState)(zy),pr=(0,X.useCallback)(e=>{Hn(e),My(e)},[]),mr=(0,X.useCallback)(e=>{Yn(e),Py(e)},[]),hr=(0,X.useCallback)(e=>{e.mode&&(ir(e.mode),Iy(e.mode)),e.gridSize!==void 0&&(ur(e.gridSize),Ry(e.gridSize)),e.iconSize!==void 0&&(fr(e.iconSize),By(e.iconSize))},[]),gr=(0,X.useMemo)(()=>Ln?new Set(jn.map(e=>e.path)):new Set,[jn,Ln]),[_r,br]=(0,X.useState)(!1),[Sr,Cr]=(0,X.useState)([]),[Er,Mr]=(0,X.useState)(null),Nr=(0,X.useRef)(0),[Fr,Ir]=(0,X.useState)(()=>{let e=Di(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?Ib({x:e.x,y:e.y}):Ib({x:Math.max(20,window.innerWidth-340),y:110})}),G=(0,X.useCallback)(()=>{Ir(e=>Ib(e)),br(!0)},[]),K=t.find(e=>e.id===r)??t[0],q=Nb(K),Rr=Mb(K),zr=Pb(K),Hr=q===`files`?K.listing?.parent??i(zr):null,Ur=K.splitWith?t.find(e=>e.id===K.splitWith):void 0,Gr=q===`files`&&Ur!==void 0,qr=ee||te,Yr=Ur?Pb(Ur):``,Xr=Ur?Ur.listing?.parent??i(Yr):null,Zr=Gr&&Ur&&Ot===`secondary`?Ur:K,ei=L?.defaultView??Gn(),ni=Lb(Zr,ei);(0,X.useEffect)(()=>{xe(L?.accentColor,L?.secondaryColor,Ze)},[L?.accentColor,L?.secondaryColor,Ze]),(0,X.useEffect)(()=>{Cy(L?.fonts)},[L?.fonts]),(0,X.useEffect)(()=>{oe(L?.timeFormat,L?.timeFormatPattern),Ke(L?.relativeTime,L?.relativeTimeWindowMinutes)},[L?.timeFormat,L?.timeFormatPattern,L?.relativeTime,L?.relativeTimeWindowMinutes]),(0,X.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!L?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[L?.backgroundSource]),(0,X.useEffect)(()=>(Nn(e=>new Promise(t=>{Mr({id:++Nr.current,prompt:e,resolve:t})})),()=>Nn(null)),[]),(0,X.useEffect)(()=>{At(`primary`)},[r]),(0,X.useEffect)(()=>{Me(Oi),Fe(0),Le(0)},[q]),(0,X.useEffect)(()=>{Fe(0)},[je.query,je.matchCase,je.regex]),(0,X.useEffect)(()=>{Fe(e=>Ie===0?0:Math.min(e,Ie-1))},[Ie]);let ri=ni.columns.includes(`linkCount`),ii=(0,X.useMemo)(()=>{let e={},t=oi(L),n={};for(let[e,t]of Object.entries(L?.placeNames??{}))n[R(e)]=t;for(let t of le)e[R(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=R(t),i=le.find(e=>R(e.path)===r);e[r]={name:n[r]??i?.name??(We(t)||t),path:t,kind:`folder`,icon:i?.icon??L?.placeIcons?.[t]??null}}return e},[le,L]),ai=Bf(),fi=(0,X.useMemo)(()=>({places:ii,useIcons:L?.systemIcons===!1}),[ii,L?.systemIcons]),pi=L?.defaultView?.showImages??Gn().showImages,hi=L?.defaultView?.imageStripHeight??Gn().imageStripHeight,gi=q===`home`?(0,$.jsx)(Mt,{size:13}):q===`settings`?(0,$.jsx)(xt,{size:13}):q===`recycle`?(0,$.jsx)(ot,{size:13}):q===`gallery`?(0,$.jsx)(Tt,{size:13}):q===`history`?(0,$.jsx)(Vt,{size:13}):void 0,_i=P.open&&P.query.length>0,yi=(0,X.useDeferredValue)(P),bi=Zr.listing,[Si,wi]=(0,X.useState)(!1),[Ti,ki]=(0,X.useState)(null),Ai=(0,X.useRef)(null),ji=(0,X.useRef)(0),Mi=(0,X.useRef)(``),Ni=(0,X.useRef)(null),Pi=(0,X.useRef)(0),Fi=(0,X.useRef)(null),Li=(0,X.useRef)(null),Ri=_i&&(bi?.entries.length??0)>8e3&&!Si&&Kl(),Y=(0,X.useMemo)(()=>{if(!Ri||!bi)return null;let e=[bi.path,bi.signature,fi],t=Fi.current,n=t!==null&&e.length===t.shape.length&&e.every((e,n)=>e===t.shape[n]),r=t!==null&&n&&t.entries.length<=bi.entries.length&&(t.entries.length===0||t.entries[0]===bi.entries[0]&&t.entries[t.entries.length-1]===bi.entries[t.entries.length-1]);if(t&&r)return bi.entries.length>t.entries.length&&Vl(t.labels,bi.entries,t.entries.length,bi.entries.length,fi),t.entries=bi.entries,{labels:t.labels,generation:t.generation,count:bi.entries.length};let i=Bl(bi.entries,fi),a=++Pi.current;return Fi.current={shape:e,entries:bi.entries,labels:i,generation:a},{labels:i,generation:a,count:bi.entries.length}},[Ri,bi?.entries,bi?.path,bi?.signature,fi]),zi=(0,X.useMemo)(()=>({searching:!0,query:{query:yi.query,matchCase:yi.matchCase,regex:yi.regex},mode:`dim`,sort:`name`,descending:!1,ordered:!1,matchOnly:!0}),[yi.query,yi.matchCase,yi.regex]),Bi=(0,X.useMemo)(()=>jl(zi),[zi]),Vi=(0,X.useRef)(Y);Vi.current=Y,(0,X.useEffect)(()=>{if(!Ri||Ai.current)return;let e=Yl(e=>{e.generation===Vi.current?.generation&&e.request===ji.current&&ki({generation:e.generation,request:e.request,specKey:Mi.current,matched:e.matched})},()=>wi(!0));e?(Ai.current=e,Ni.current=null,ki(null)):wi(!0)},[Ri]),(0,X.useEffect)(()=>{let e=Ai.current;if(!Ri||!e||!Y)return;let t=Ni.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,{labels:Y.labels}),Ni.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,{labels:Y.labels.slice(t.length,Y.count)}),Ni.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,{labels:Y.labels}),Ni.current={generation:Y.generation,length:Y.count})},[Ri,Y?.generation,Y?.count]),(0,X.useEffect)(()=>{let e=Ai.current;if(!Ri||!e||!Y)return;let t=++ji.current;Mi.current=Bi,e.query(Y.generation,t,zi)},[Ri,Y?.generation,Y?.count,zi,Bi]),(0,X.useEffect)(()=>()=>{Ai.current?.dispose(),Ai.current=null,Ni.current=null},[]),(0,X.useEffect)(()=>{_i||(Li.current=null)},[_i]);let Hi=(0,X.useMemo)(()=>{if(!_i||!bi)return[];let e=bi.entries;if(Ri){let t=Y,n=Ti;if(t&&n&&n.generation===t.generation&&n.specKey===Bi&&n.matched.length===e.length){let r=[];for(let t=0;t<e.length;t++)n.matched[t]===1&&r.push(e[t].fullPath);return Li.current={entries:e,generation:t.generation,hits:r},r}let r=Li.current;return r!==null&&Y!==null&&r.generation===Y.generation&&r.entries.length<=e.length&&(r.entries===e||r.entries.length===0||r.entries[0]===e[0]&&r.entries[r.entries.length-1]===e[r.entries.length-1])&&r?r.hits:[]}let t={query:yi.query,matchCase:yi.matchCase,regex:yi.regex},n=[];for(let r of e)Dl(Ll(r,fi),t)&&n.push(r.fullPath);return n},[_i,yi,bi,fi,Ri,Y,Bi,Ti]);(0,X.useEffect)(()=>{F(0)},[P.query,P.matchCase,P.regex,Zr.listing?.path]);let Ui=Hi.length===0?-1:Math.min(Ce,Hi.length-1);(0,X.useEffect)(()=>{l(e=>e.has(r)?e:new Set([r]))},[r]);let Ki=(0,X.useRef)(null),qi=(0,X.useRef)(Zr.id);qi.current=Zr.id;let Ji=Zr.id,Yi=Mb(Zr);(0,X.useEffect)(()=>{let e=Ki.current;if(!e)return;let t=t=>Qy(e,t.target,qi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Xi=(0,X.useRef)(null);(0,X.useEffect)(()=>{let e=Xi.current;Xi.current={id:Ji,location:Yi},e&&e.id===Ji&&e.location!==Yi&&$y(Ji)},[Ji,Yi]),(0,X.useEffect)(()=>{let e=Ki.current;if(e)return eb(e,Ji)},[Ji,Yi]);let Zi=(0,X.useCallback)(()=>{Se(e=>({...e,open:!1,query:``})),F(0)},[]),$i=(0,X.useCallback)(()=>{Se(e=>({...e,open:!0})),Te(e=>e+1)},[]),ta=(0,X.useCallback)(()=>{Me(e=>({...e,open:!0})),Pe(e=>e+1)},[]),na=(0,X.useCallback)(()=>{Me(Oi),Fe(0),Le(0)},[]),ra=(0,X.useCallback)(e=>{Fe(t=>Ie===0?0:(Math.min(t,Ie-1)+e+Ie)%Ie)},[Ie]),ia=(0,X.useCallback)(e=>{Se(t=>({...t,open:!0,query:t.open?t.query+e:e})),Te(e=>e+1)},[]),aa=(0,X.useCallback)(e=>{F(t=>Hi.length===0?0:(Math.min(t,Hi.length-1)+e+Hi.length)%Hi.length)},[Hi.length]),Z=(0,X.useRef)({tabs:t,activeId:r,activePane:Ot});Z.current={tabs:t,activeId:r,activePane:Ot};let oa=(0,X.useRef)(L);oa.current=L;let sa=(0,X.useRef)(!1),ca=(0,X.useRef)([]),la=(0,X.useCallback)((e,t)=>{n(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),ua=(0,X.useRef)(new Map),da=(0,X.useCallback)(e=>{let t=(ua.current.get(e)??0)+1;return ua.current.set(e,t),()=>ua.current.get(e)===t},[]),fa=(0,X.useRef)(new Map),ba=(0,X.useRef)(new Map),xa=(0,X.useRef)(new Map),Ca=(0,X.useCallback)((e,t)=>{let n=xa.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Ea=(0,X.useCallback)(e=>{let t=fa.current.get(e.path),n=ba.current.get(e.path),r=Ca(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Ca]),Da=(0,X.useCallback)((e,t)=>{H.available&&t&&e===Fb(Z.current)&&H.send({type:`fs.focus`,payload:{path:t}})},[]),Oa=(0,X.useCallback)(async(e,t,n)=>{if(!(t&&S(t)))try{let r=(await Xn(t,ri)).listing;if(!n()||!r)return;la(e,e=>e.loading?{listing:Ea({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[ri,la,Ea]),ka=(0,X.useRef)(new Map),Aa=(0,X.useCallback)(async(e,t,n=!1)=>{let r=da(e);Zi(),Da(e,t);let a=!n||!Z.current.tabs.find(t=>t.id===e)?.listing,s=!n&&t!==void 0;la(e,e=>{if(!s)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&j(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{a&&Oa(e,t,r);let i=t&&S(t)?await vi(t,n?Z.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await er(t,!0,ri,Be.current,t?Bb(t):void 0,e,n);if(!r())return;if(i.unchanged){la(e,()=>({loading:!1}));return}la(e,e=>({listing:Ea(n&&e.listing?Ub(e.listing,i,Lb(e,ei)):i),view:i.view??null,loading:!1,fresh:!1,history:s?e.history.map((t,n)=>n===e.index?i.path:t):e.history,index:e.index})),!n&&!S(i.path)&&vn(i.path).then(()=>et(e=>e+1))}catch(a){if(!r())return;let s=Z.current.tabs.find(t=>t.id===e),l=t&&t.length>0?t:s?Pb(s):``,u=i(l),d=c(a);if(l&&Zn(d)){let i=o(l),a=await Vr(i,!!tr(i));if(a){Wn(i,a),r()&&Q(e,t,n);return}}la(e,e=>({listing:{path:l,parent:u,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:d,...n?{}:{history:[...e.history.slice(0,e.index+1),l],index:e.index+1}}))}},[da,ri,la,Da,Zi,Oa,ei,Ea]),Q=(0,X.useCallback)((e,t,n=!1)=>{let r=Aa(e,t,n).finally(()=>{ka.current.get(e)===r&&ka.current.delete(e)});return ka.current.set(e,r),r},[Aa]),ja=(0,X.useRef)(new Set),Ma=(0,X.useRef)(new Set),Na=(0,X.useCallback)((e,t,n)=>Ma.current.has(e)?Gi(t,n):t,[]),Pa=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||Nb(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||Fa.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(ja.current.add(i))try{let i=await lr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);la(e,a=>{let o=a.listing;if(!o||!j(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...Ca(o.path,i.entries)],c=i.total,l=Na(e,s,Lb(t,ei));return c>0&&l.length>=c&&Ma.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{ja.current.delete(i)}},[Ca,la,Na,ei]),Fa=(0,X.useRef)(new Set),Ia=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&Nb(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&Fa.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await lr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(kb,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(Ca(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;la(e,r=>{let a=r.listing;return!a||!j(a.path,n.path)||a.entries.length!==n.entries.length?{}:(Ma.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{Fa.current.delete(e)}},[Ca,la]),La=(0,X.useCallback)(async e=>{await Ia(e)},[Ia]),Ra=Zr.id,za=Nb(Zr),Ba=Zr.listing?.entries.length??0,Va=Zr.listing?.total??0;(0,X.useEffect)(()=>{P.open&&P.query.length!==0&&(za!==`files`||Ba>=Va||Ia(Ra))},[P.open,P.query,Ra,za,Ba,Va,Ia]),(0,X.useEffect)(()=>{if(ni.mode!==`grid`||za!==`files`||Ba>=Va||Va>Ab||S(Zr.listing?.path??``))return;let e=window.setTimeout(()=>void Ia(Ra),300);return()=>window.clearTimeout(e)},[ni.mode,Ra,za,Ba,Va,Ia,Zr.listing?.path]);let Ha=(0,X.useCallback)((e,t)=>{let n=qf(t);n&&(Kf(n)?(Zi(),da(e),la(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[da,Q,la,Zi]),Ua=(0,X.useCallback)(async(e,t,n)=>{if(Zi(),Kf(t)){da(e),la(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=da(e);Da(e,t),la(e,()=>({index:n,listing:null,loading:!0,error:null}));try{S(t)||Oa(e,t,r);let n=S(t)?await vi(t):await er(t,!0,ri,Be.current,Bb(t),e);if(!r())return;la(e,()=>({listing:Ea(n),view:n.view??null,loading:!1}))}catch(a){if(!r())return;let s=c(a);if(Zn(s)){let i=o(t),a=await Vr(i,!!tr(i));if(a){Wn(i,a),r()&&Ua(e,t,n);return}}la(e,()=>({listing:{path:t,parent:i(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c(a)}))}},[da,ri,la,Da,Zi,Oa,Ea]),Wa=(0,X.useCallback)((e,t=!0,r=!0)=>{let{tabs:i,activeId:o}=Z.current,s=(r?i.find(e=>e.id===o&&!e.hidden):void 0)?.group,c={...Rb(e??Gf(`home`)),group:s};return n(e=>{if(!s||!e.some(e=>e.group===s))return[...e,c];let t=e.reduce((e,t,n)=>t.group===s?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&a(c.id),e&&!Kf(e)&&Q(c.id,e),c.id},[Q]),Ga=(0,X.useCallback)(e=>{for(let t of Z.current.tabs)Nb(t)===`files`&&j(Pb(t),e)&&Q(t.id,e,!0)},[Q]),Ka=(0,X.useCallback)((e,t)=>{let n=We(t);for(let r of Z.current.tabs)r.listing?.entries.some(t=>j(t.fullPath,e))&&la(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>j(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[la]),qa=(0,X.useRef)([]);(0,X.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&re(t)&&e.add(R(o(t)))}let n=qa.current.filter(t=>!e.has(t));qa.current=[...e],n.length>0&&qn(n)},[t]);let Ja=(0,X.useCallback)((e,t=!1)=>{t?Wa(Gf(e)):Ha(Z.current.activeId,Gf(e))},[Wa,Ha]),Ya=(0,X.useCallback)(()=>{let e=pn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Za=(0,X.useCallback)(e=>{let{tabs:t,activeId:r}=Z.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let o=t.filter(e=>i.has(e.id));if(o.length===0)return;let s=!1;for(let e of o)e.hidden||(s=!0,Dn.current.push(Mb(e)),Dn.current.length>wb&&Dn.current.shift());s&&An([...Dn.current]);let c=t.filter(e=>!i.has(e.id));if(c.length===0){let e=Rb();n([e]),a(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);n(c),i.has(r)&&a(c[Math.min(l,c.length-1)].id)},[]),Qa=(0,X.useCallback)(e=>Za([e]),[Za]),$a=(0,X.useCallback)(()=>{let e=Dn.current.pop();if(!e)return;An([...Dn.current]);let t={...Rb(e),fresh:!1};n(e=>[...e,t]),a(t.id),Nb(t)===`files`&&Q(t.id,Pb(t))},[Q]),eo=(0,X.useCallback)(e=>{let t=Dn.current,r=t[e];if(!r)return;t.splice(e,1),An([...t]);let i={...Rb(r),fresh:!1};n(e=>[...e,i]),a(i.id),Nb(i)===`files`&&Q(i.id,Pb(i))},[Q]),to=(0,X.useCallback)(e=>{let t=Z.current.tabs.find(t=>t.id===e);if(!t)return;let r={...Rb(Mb(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};n(t=>{let n=t.findIndex(t=>t.id===e);return n<0?[...t,r]:[...t.slice(0,n+1),r,...t.slice(n+1)]}),a(r.id),Nb(r)===`files`&&Q(r.id,Pb(r),!0)},[Q]),no=(e,t)=>{if(t.ctrlKey||t.metaKey)l(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),u.current=e;else{if(t.shiftKey&&u.current){let t=Z.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(u.current),r=t.indexOf(e);if(n>=0&&r>=0){l(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),a(e);return}}l(new Set([e])),u.current=e,a(e)}},ro=(0,X.useCallback)((e,t)=>{n(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),io=(t,n)=>{let r={id:Ob(),name:t.trim()||e(`group`),color:n??Eb[d.length%Eb.length],collapsed:!1};return m(e=>[...e,r]),r},ao=(e,t)=>{n(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},so=(e,t)=>m(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),co=(e,t)=>m(n=>n.map(n=>n.id===e?{...n,color:t}:n)),lo=e=>{m(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},uo=e=>{m(t=>t.filter(t=>t.id!==e)),n(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},fo=e=>{let t=Z.current.tabs.filter(t=>t.group===e);m(t=>t.filter(t=>t.id!==e)),t.length>0&&Za(t.map(e=>e.id))},po=e=>{let t=d.find(t=>t.id===e);if(!t)return;let r=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);if(r.length===0)return;let i={id:Ob(),name:t.name,color:t.color,collapsed:!1},o=r.map(e=>({...Rb(Mb(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));m(e=>[...e,i]),n(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...o),r}),a(o[0].id);for(let e of o)Nb(e)===`files`&&Q(e.id,Pb(e),!0)},mo=e=>{let t=d.find(t=>t.id===e);if(!t)return;let n=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(_(e=>[...e,{name:t.name,color:t.color,tabs:n.map(Mb)}]),m(t=>t.filter(t=>t.id!==e)),Za(n.map(e=>e.id)))},ho=e=>{let t=h[e];if(!t)return;let r={id:Ob(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...Rb(e),fresh:!1,group:r.id}));if(i.length!==0){m(e=>[...e,r]),n(e=>[...e,...i]),_(t=>t.filter((t,n)=>n!==e)),a(i[0].id);for(let e of i){if(Nb(e)!==`files`)continue;let t=Pb(e);Q(e.id,t,!0),Kf(t)||vn(t).then(()=>et(e=>e+1))}}},go=(e,t)=>{if(!h[e]||t.length===0)return;let n=new Set(t),r=Z.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(Mb);r.length!==0&&(_(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Za(t))},_o=e=>{let t={...Rb(),group:e};n(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),m(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),a(t.id)},vo=(e,t,r=!1)=>{n(n=>{let i=n.filter(t=>t.group===e),a=n.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return n;let o=n.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return n;let c=r?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},yo=e=>{n(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},bo=e=>{n(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},xo=(e,t)=>{let n=b;x(null),n&&(n.kind===`rename-group`?so(n.group,e):ao(n.tabs,io(e,t).id))},Co=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>s.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],c=o.length>1,l=o.every(e=>r.find(t=>t.id===e)?.pinned),u=o.filter(e=>r.find(t=>t.id===e)?.group),f=[{label:e(`new_group`),icon:(0,$.jsx)(gt,{size:14}),onSelect:()=>x({kind:`new-group`,tabs:o})},...d.map(e=>({label:e.name,icon:(0,$.jsx)(Yb,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>ao(o,e.id)}))];u.length>0&&f.push({label:e(`remove_from_group`),icon:(0,$.jsx)(nt,{size:14}),separatorBefore:!0,onSelect:()=>ao(o,null)}),h.forEach((t,n)=>{f.push({label:`${t.name} (${t.tabs.length})`,icon:(0,$.jsx)(Xb,{$color:t.color}),onSelect:()=>go(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let p=[];return c||p.push({label:e(`duplicate`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>to(i.id)}),p.push({label:c?`${e(l?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,$.jsx)(Dt,{size:14}),onSelect:()=>ro(o,!l)}),p.push({label:e(`group`),icon:(0,$.jsx)(Xt,{size:16}),children:f,onSelect:()=>void 0}),p.push({label:c?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,$.jsx)(nt,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)Qa(e)}}),p},wo=(e,t,n)=>{s.has(e)||(l(new Set([e])),u.current=e),y({x:t,y:n,tab:e})},To=t=>{let n=d.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,$.jsx)(gt,{size:14}),onSelect:()=>_o(n.id)},{label:e(`duplicate_group`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>po(n.id)},{label:e(`save_group`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>mo(n.id)},{label:e(`rename_group`),icon:(0,$.jsx)(un,{size:14}),separatorBefore:!0,onSelect:()=>x({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,$.jsx)(ut,{size:12}),onSelect:()=>lo(n.id)},{label:e(`color`),icon:(0,$.jsx)(Gt,{size:16}),children:Eb.map((t,r)=>({label:e(Db[r]),icon:(0,$.jsx)(Yb,{style:{background:t}}),checked:n.color===t,onSelect:()=>co(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,$.jsx)(nt,{size:14}),separatorBefore:!0,onSelect:()=>uo(n.id)},{label:e(`delete_group`),icon:(0,$.jsx)(ot,{size:14}),danger:!0,onSelect:()=>fo(n.id)}]:[]},Eo=(0,X.useCallback)((e,t=!1)=>{t?Wa(e):Ha(Fb(Z.current),e??Gf(`home`))},[Ha,Wa]),Do=(0,X.useCallback)(e=>{let{tabs:t,activeId:n}=Z.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;a(r[i].id)},[]),Oo=(0,X.useCallback)((e,t)=>{Z.current.tabs.find(t=>t.id===e)?.splitWith===t&&(n(e=>e.filter(e=>e.id!==t)),la(e,()=>({splitWith:void 0})),At(`primary`))},[la]),ko=(0,X.useCallback)(()=>{O.current!==null&&window.clearTimeout(O.current),O.current=null,k.current=null,ne(!1)},[]),Ao=(0,X.useCallback)(()=>{let e=k.current;ko(),e&&Oo(e.hostId,e.paneId)},[ko,Oo]);(0,X.useEffect)(()=>()=>{O.current!==null&&window.clearTimeout(O.current),O.current=null,k.current=null},[]),(0,X.useEffect)(()=>{if(!ee)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>D(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[ee]);let jo=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,r=e.find(e=>e.id===t);if(!r||Nb(r)!==`files`)return;if(k.current?.hostId===t){ko(),D(!0);return}k.current&&Ao();let i=r.splitWith?e.find(e=>e.id===r.splitWith):void 0;if(i){if(kt()){Oo(t,i.id);return}k.current={hostId:t,paneId:i.id},ne(!0),O.current=window.setTimeout(()=>{O.current=null,k.current=null,Oo(t,i.id),ne(!1)},200);return}let a=Pb(r),o={...Rb(a),hidden:!0};ne(!1),D(!kt()),n(e=>[...e,o]),la(t,()=>({splitWith:o.id})),Q(o.id,a),At(`primary`)},[ko,Ao,Q,la,Oo]),Mo=(0,X.useCallback)(e=>{ht(e)},[]),No=(0,X.useCallback)(e=>{Ei(`yafm.preview.width`,e)},[]),Po=(0,X.useCallback)((e,t,n)=>wt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Fo=(0,X.useCallback)((e,t)=>Po(`gallery`,e,t),[Po]),Io=(0,X.useCallback)((e,t)=>Po(`recycle`,e,t),[Po]),Lo=(0,X.useCallback)(e=>yn({tabId:r,kind:q,text:e}),[r,q]),Ro=Gr?Ot===`secondary`?St??yt:yt??St:yt,zo=Gr&&Ot===`secondary`?qt.secondary:qt.primary,Bo=q===`files`?Ro:Ct.kind===q?Ct.info:null,Vo=q===`files`?zo>1?g(e,zo,`k_1_item_selected`,`count_items_selected`):void 0:Ct.kind===q?Ct.note:void 0,Ho=(0,X.useMemo)(()=>q===`files`&&K.listing?Vb(e,K.listing):_n?.tabId===r&&_n.kind===q?_n.text:``,[q,K.listing,r,e,_n]),Uo=q===`files`?K.listing?.git??null:null,Wo=fe&&fe.platform!==`web`?fe:null,Go=!Wo&&!H.available,Ko=(0,X.useRef)(null),qo=e=>{e.preventDefault();let t=Ko.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);se(!0);let r=0,i=-1,a=!1,o=()=>{r=0,i>=0&&E(i)},s=e=>{i=Math.min(Math.max((e.clientX-t.left)/n,.2),.8),a=!0,r===0&&(r=requestAnimationFrame(o))},c=()=>{window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),r!==0&&(cancelAnimationFrame(r),r=0),a&&i>=0&&(E(i),Ei(`yafm.split.ratio`,i)),se(!1)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)},Jo=(e,t,n)=>{t&&Nt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Yo=(0,X.useCallback)((e,t)=>{Jt(n=>n[e]===t?n:{...n,[e]:t})},[]),Xo=(0,X.useCallback)(e=>Yo(`primary`,e),[Yo]),Zo=(0,X.useCallback)(e=>Yo(`secondary`,e),[Yo]);(0,X.useEffect)(()=>{q!==`files`&&Jt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[q]);let Qo=(e,t)=>{qt[e]!==0&&Zt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},$o=async(e,t=!1)=>{let n=jt;if(Nt(null),!n)return;let r=e===null?await Or(n.directory,t):await Kr(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Zi(),en(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},es=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Fb(Z.current));t&&t.index>0&&Ua(t.id,t.history[t.index-1],t.index-1)},[Ua]),ts=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Fb(Z.current));t&&t.index<t.history.length-1&&Ua(t.id,t.history[t.index+1],t.index+1)},[Ua]),ns=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Fb(Z.current));t&&Nb(t)===`files`&&t.listing?.parent&&Eo(t.listing.parent)},[Eo]),rs=(0,X.useRef)(null),is=(0,X.useCallback)(()=>{for(let e of Z.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),as=(0,X.useCallback)(e=>{e.length!==0&&(Cr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),G())},[G]),os=(0,X.useCallback)(async e=>{let t=await Lr(e);t.length!==0&&as(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[as]),ss=(0,X.useCallback)(e=>{let t=new Set(e);Cr(e=>e.filter(e=>!t.has(e.path)))},[]),cs=(0,X.useCallback)(async e=>{let t=oa.current;if(!t)return;let n=await Lr(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>R(e.path))),i=n.filter(e=>!r.has(R(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Je(a),await nr(a),it(e=>e+1)},[]),ls=(0,X.useCallback)(async e=>{let t=oa.current;if(!t)return;let n=new Set(e.map(R)),r=(t.favorites??[]).filter(e=>!n.has(R(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Je(i),await nr(i),it(e=>e+1)},[]),us=(0,X.useCallback)(()=>Cr([]),[]),ds=(0,X.useRef)(-1),fs=(0,X.useCallback)(e=>{Mn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Rn(e.move),e.entries.length>0&&G()},[G]),ps=(0,X.useCallback)(async()=>{if(H.available)try{let e=await jr();ds.current=e.sequence,fs(e)}catch{}},[fs]),ms=(0,X.useCallback)(async e=>{e.length!==0&&await kr(e,!1)&&await ps()},[ps]),hs=(0,X.useRef)(Sr);hs.current=Sr;let gs=(0,X.useRef)(_r);gs.current=_r;let _s=(0,X.useRef)(!1);(0,X.useEffect)(()=>{let e=L?.trayAutoShow??En().trayAutoShow,t=t=>{e&&nl(t)&&(gs.current||(_s.current=!0),G())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{_s.current&&window.setTimeout(()=>{_s.current&&hs.current.length===0&&br(!1),_s.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[G,L?.trayAutoShow]),(0,X.useEffect)(()=>{let e=()=>Ir(e=>Ib(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let vs=(0,X.useCallback)(async()=>{let e=hs.current;if(e.length>0){let t=await Lr(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Cr(e=>e.filter(e=>n.has(e.path)))}await ps()},[ps]),ys=(0,X.useCallback)(()=>{vs(),lt(e=>e+1),is()},[vs,is]),bs=(0,X.useCallback)(e=>{Ir(Ib(e))},[]),xs=(0,X.useCallback)(e=>{xi(`yafm.tray.position`,Ib(e))},[]),Ss=(0,X.useCallback)(()=>{_s.current=!1,_r?br(!1):G()},[G,_r]),Cs=(0,X.useCallback)(async(t,n,r)=>{let i=await vr(t,n,r);if(i.cancelled)return;if(!i.ok){Pr(i.error??e(`the_files_could_not_be_transferred`));return}r&&ss(t),lt(e=>e+1),is(),ps();let{tabs:a,activeId:o,activePane:s}=Z.current,c=a.find(e=>e.id===Fb({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&j(Pb(c),n)&&(Ae.current+=1,ke({directory:n,paths:i.created,token:Ae.current}))},[is,ps,ss]);(0,X.useEffect)(()=>{if(!H.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await pa(),t=n&&e.some(e=>{let t=Sn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Sn.current=e,U(e),t&&sn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),H.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let ws=(0,X.useCallback)(()=>{ma().then(()=>pa().then(e=>{Sn.current=e,U(e)},()=>void 0))},[]),Ts=(0,X.useCallback)(e=>{ha(e)},[]);(0,X.useEffect)(()=>{if(!H.available)return;let e=()=>{va().then(an,()=>void 0)};return e(),Qi(`fs.busy.changed`,t=>{t?.entries?an(ya(t.entries)):e()})},[]),(0,X.useEffect)(()=>{if(!H.available)return;let e=!0,t=async()=>{if(document.hasFocus()&&!document.hidden)try{let t=await jr();if(!e||t.sequence===ds.current)return;ds.current=t.sequence,fs(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[fs]);let Es=(0,X.useCallback)(async e=>{let t=e?await yr():await wr();t.ok?(lt(e=>e+1),is()):t.error&&!t.error.startsWith(`Nothing to`)&&Pr(t.error)},[is]),Ds=(0,X.useRef)(ri);(0,X.useEffect)(()=>{Ds.current!==ri&&(Ds.current=ri,is())},[ri,is]);let Os=(0,X.useCallback)((e,t)=>{let{tabs:n}=Z.current,r=n.find(t=>t.id===e);if(!r||Nb(r)!==`files`)return;let i=Pb(r),a=oa.current?.defaultView??Gn(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Gn().iconSize,gridSize:r.view?.gridSize||a.gridSize||Gn().gridSize,sort:r.view?.sort??Gn().sort,sortDescending:r.view?.sortDescending??Gn().sortDescending,...t};la(e,()=>({view:o})),rs.current!==null&&window.clearTimeout(rs.current),rs.current=window.setTimeout(()=>{rs.current=null,Cn(i,o)},250)},[la]),ks=(0,X.useCallback)(e=>{Os(Fb(Z.current),e)},[Os]),As=(0,X.useCallback)(e=>{let t=oa.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Gn(),columns:e}};Je(n),nr(n)},[]),js=(0,X.useCallback)(e=>{let t=oa.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Gn(),showImages:e}};Je(n),nr(n)},[]),Ms=(0,X.useCallback)(e=>{let t=oa.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Gn(),imageStripHeight:e}};Je(n),nr(n)},[]),Ns=(0,X.useCallback)(e=>{let t=oa.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??Gn(),gridSize:e.gridSize}};Je(n),nr(n)},[]),Fs=(0,X.useCallback)((e,t,n,r)=>{let i=Z.current.tabs.find(t=>t.id===e);if(!i||Nb(i)!==`files`||!i.listing)return;let a=Pb(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));la(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),wn(a,t,n,r)},[la]),Is=(0,X.useCallback)((e,t)=>{let n=Z.current.tabs.find(t=>t.id===e);if(!n)return;let r=Lb(n,oa.current?.defaultView??Gn());Os(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,Pb(n),!0)},[Os,Q]),Ls=(0,X.useCallback)((e,t,r=!1,i)=>{n(n=>{let a=n.findIndex(t=>t.id===e);if(a<0||e===t)return n;let o=i===void 0?n[a]:{...n[a],group:i??void 0,pinned:!i&&n[a].pinned},s=n.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?n:(s.splice(r?c+1:c,0,o),s)})},[]),Rs=(0,X.useCallback)(()=>{Fn().then(A,()=>A([]))},[]),zs=(0,X.useCallback)(e=>{_(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(qf).filter(e=>e!==null);if(t.length===0)return!1;let r=new Set(e.pinnedTabs??[]),i=t.map((t,n)=>e.restoreTabs||r.has(n));if(!i.some(Boolean))return!1;let o=t.map((e,t)=>t).filter(e=>i[e]),s=o.map(e=>({...Rb(t[e]),fresh:!1,pinned:r.has(e)})),c=new Map(o.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!s[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)s[n]={...s[n],group:t.id}}}n(s),m(l);let u=Math.min(Math.max(c.get(e.activeTab??0)??0,0),s.length-1),d=s[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=s.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}a(s[u].id);let f=s[u];return(Nb(f)===`files`?Q(f.id,Pb(f),!0):Promise.resolve()).then(()=>{for(let e of s)e!==f&&Nb(e)===`files`&&Q(e.id,Pb(e),!0)}),!0},[Q]),Bs=(0,X.useCallback)(e=>{let t=ca.current;if(ca.current=[],t.length===0)return;let n=t.filter(e=>!Sb.has(e));for(let e of t)n.includes(e)||Cb(e);if(n.length===0)return;let{tabs:r}=Z.current;if(!e&&r.length===1&&r[0].fresh){Ha(r[0].id,n[0]),Cb(n[0]);for(let e of n.slice(1))Wa(e,!0,!1),Cb(e);return}let i=n.map(e=>{let t=Wa(e,!0,!1);return Cb(e),t}).at(-1);i&&setTimeout(()=>a(i),0)},[Wa,Ha]),Vs=(0,X.useCallback)(()=>{On().then(e=>{Je(e),qe(e.recentLimit);let t=ti(e.shortcuts);tt(t),mi($r(t,`openInNewTab`)),it(e=>e+1),sa.current||(sa.current=!0,Bs(zs(e)))},()=>{qe(10),sa.current=!0,Bs(!1)})},[Bs,zs]),Hs=(0,X.useCallback)(()=>{cr().then(Ue,()=>Ue([]))},[]),Us=(0,X.useCallback)(()=>{Un().then(de,()=>de([]))},[]),Ws=t.filter(e=>!e.hidden),Gs=Ws.map(Mb),Ks=Math.max(Ws.findIndex(e=>e.id===r),0),qs=Ws.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Js=d.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Ws.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Ys=JSON.stringify([Gs,Ks,qs,Js,h]);(0,X.useEffect)(()=>{if(!L)return;let e=(L.pinnedTabs?.length??0)>0||(L.tabGroups?.length??0)>0||(L.savedTabGroups?.length??0)>0;if(!L.restoreTabs&&!e&&qs.length===0&&Js.length===0&&h.length===0)return;let t=setTimeout(()=>void xn(Gs,Ks,qs,Js,h),700);return()=>clearTimeout(t)},[Ys,L?.restoreTabs]),(0,X.useEffect)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);n&&n.fresh&&Nb(n)===`files`&&Q(n.id,Pb(n),!0),Rs(),Vs(),Us()},[Q,Rs,Vs,Us]),(0,X.useEffect)(()=>{let e=!0,t,n=r=>{ea().then(i=>{e&&(i.platform===`web`?(pe(e=>e&&e.platform!==`web`?e:i),t=window.setTimeout(()=>n(r+1),Tb)):pe(i))},()=>{if(!e)return;let i=Math.min(300*2**Math.min(r,4),Tb);t=window.setTimeout(()=>n(r+1),i)})};return n(0),()=>{e=!1,t!==void 0&&window.clearTimeout(t)}},[]),(0,X.useEffect)(()=>{if(vt().then(he,()=>he(null)),H.available)return Qi(`update.checked`,()=>{vt().then(he,()=>he(null))})},[]),(0,X.useEffect)(()=>{if(!H.available)return;let t=Qi(`share.pair.request`,e=>{e.requestId&&e.code&&w({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Qi(`share.pair.code`,t=>{t.code&&Pr(e(`pairing_code_code`,{code:t.code}))}),r=Qi(`share.pair.result`,t=>{t.ok===!1&&Pr(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,X.useEffect)(()=>{let e=setInterval(()=>{document.hidden||Us()},3e4);return()=>clearInterval(e)},[Us]),(0,X.useEffect)(()=>{q===`home`&&(Hs(),Us())},[q,K.id,Hs,Us]),(0,X.useEffect)(()=>{if(H.available)return Qi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Tn(t).then(e=>{Object.keys(e).length!==0&&(Gb(xa.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,X.useEffect)(()=>{if(!H.available)return;let e=H.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>H.send({type:`app.ready`}),200)});return H.send({type:`app.ready`}),e},[]),(0,X.useEffect)(()=>{if(H.available)return Qi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Z.current,r=e.startup===!0;r&&Sb.has(t)?Cb(t):r&&!sa.current?ca.current.includes(t)||ca.current.push(t):(r&&n.length===1&&n[0].fresh?Ha(n[0].id,t):Kf(t)?Ha(Fb(Z.current),t):Wa(t,!0,!1),r&&Cb(t))})},[Ha,Wa]),(0,X.useEffect)(()=>{if(H.available)return Qi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;zn(t).then(({sizes:e,counts:r})=>{Object.keys(e).length>0&&(Wb(fa.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(r).length>0&&(Wb(ba.current,t,r),n(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...r}}}:e):e))},()=>void 0)})},[]),(0,X.useEffect)(()=>{let e=e=>{if(si(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),es();return}if(e.key===`BrowserForward`){e.preventDefault(),ts();return}if(e.key===`Escape`&&P.open){e.preventDefault(),Zi();return}let t=Jr(e);if(J(z,`closeTab`,t)&&(e.preventDefault(),Qa(Fb(Z.current))),J(z,`newTab`,t)&&(e.preventDefault(),Wa()),J(z,`reopenTab`,t)&&(e.preventDefault(),$a()),J(z,`goBack`,t)&&(e.preventDefault(),es()),J(z,`goForward`,t)&&(e.preventDefault(),ts()),J(z,`goUp`,t)&&(e.preventDefault(),ns()),J(z,`find`,t)&&(e.preventDefault(),q===`files`?$i():ta()),J(z,`location`,t)&&(e.preventDefault(),st(e=>e+1)),J(z,`home`,t)){e.preventDefault();let t=le.find(e=>e.kind===`home`)?.path;t&&Eo(t)}J(z,`iconsView`,t)&&(e.preventDefault(),q===`files`&&ks({mode:`grid`})),J(z,`detailsView`,t)&&(e.preventDefault(),q===`files`&&ks({mode:`list`})),J(z,`nextTab`,t)&&(e.preventDefault(),Do(1)),J(z,`previousTab`,t)&&(e.preventDefault(),Do(-1)),J(z,`hidden`,t)&&(e.preventDefault(),bn().then(()=>{lt(e=>e+1),is()})),J(z,`undo`,t)&&(e.preventDefault(),Es(!0)),J(z,`redo`,t)&&(e.preventDefault(),Es(!1)),J(z,`statusCenter`,t)&&(e.preventDefault(),dn(null),sn(e=>!e)),J(z,`historyPanel`,t)&&(e.preventDefault(),sn(!1),dn(e=>e===`history`?null:`history`)),J(z,`sharePanel`,t)&&(e.preventDefault(),sn(!1),dn(e=>e===`share`?null:`share`)),J(z,`closedTabsPanel`,t)&&(e.preventDefault(),sn(!1),dn(e=>e===`closedTabs`?null:`closedTabs`)),J(z,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(sn(!1),dn(e=>e===`view`?null:`view`))),J(z,`fileTray`,t)&&(e.preventDefault(),Ss()),J(z,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&pt(e=>!e)),J(z,`overview`,t)&&(e.preventDefault(),dn(null),sn(!1),Ja(`home`)),J(z,`recycleBin`,t)&&(e.preventDefault(),dn(null),sn(!1),Ja(`recycle`)),J(z,`gallery`,t)&&(e.preventDefault(),dn(null),sn(!1),Ja(`gallery`)),J(z,`settings`,t)&&(e.preventDefault(),dn(null),sn(!1),Ja(`settings`)),J(z,`sidebar`,t)&&(e.preventDefault(),Ya()),J(z,`splitView`,t)?(e.preventDefault(),jo()):Object.keys(z).some(e=>e!==`openInNewTab`&&J(z,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),ia(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[z,q,P.open,Qa,$a,Wa,es,ts,ns,$i,ta,Zi,ia,ks,Do,Eo,le,is,Es,jo,Ja,Ya,Ss]),(0,X.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),es()):(e.button===4||e.button===9)&&(e.preventDefault(),ts())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[es,ts]),(0,X.useEffect)(()=>{if(H.available)return Qi(`app.navigation`,e=>{switch(e?.direction){case`back`:es();break;case`forward`:ts()}})},[es,ts]);let Xs=(0,X.useMemo)(()=>{let e=new Set;for(let n of t){if(Nb(n)!==`files`)continue;let t=Pb(n);if(t&&!S(t)){if(re(t)){let n=i(o(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Zs=Xs.join(`\0`);(0,X.useEffect)(()=>{if(!H.available)return;let e=()=>H.send({type:`fs.watch`,payload:{paths:Xs,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[Zs,r]);let Qs=Nb(Zr)===`files`?Pb(Zr):``;(0,X.useEffect)(()=>{H.available&&H.send({type:`fs.focus`,payload:{path:Qs||null}})},[Qs]);let $s=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);if(!n||Nb(n)!==`files`||n.loading)return;let r=Pb(n);r&&Q(n.id,r,!0)},[Q]),ec=(0,X.useRef)(new Map),tc=(0,X.useRef)(r);(0,X.useEffect)(()=>{if(tc.current===r)return;tc.current=r;let e=Date.now();e-(ec.current.get(r)??0)<1e3||(ec.current.set(r,e),$s())},[r,$s]),(0,X.useEffect)(()=>{if(!H.available)return;let e=()=>{document.visibilityState===`visible`&&$s()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[$s]),(0,X.useEffect)(()=>{if(!H.available)return;let e=e=>{if(document.hidden)return;let{tabs:t,activeId:n}=Z.current;for(let r of t){if(Nb(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=Pb(r);t&&S(t)&&Q(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Q]);let nc=(0,X.useCallback)((e,t)=>{let n=!0;for(let r of Z.current.tabs){let i=r.listing;if(Nb(r)!==`files`||!i||!j(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>j(t.fullPath,e.path)))){n=!1;continue}let a=Lb(r,ei);la(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>j(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(Wi(i,l,a),0,l),(n.total??0)>i.length&&Ma.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[la,ei]);(0,X.useEffect)(()=>{if(H.available)return Qi(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&nc(t,e.entries))return;let n=Z.current.tabs.filter(e=>Nb(e)===`files`&&j(Pb(e),t)),r=Z.current.tabs.filter(e=>{let n=Pb(e);return Nb(e)===`files`&&n.length>0&&re(n)&&j(o(n),t)});if(n.length!==0||r.length!==0){Pn(t);for(let e of r){let n=Z.current.tabs.find(t=>t.id===e.id),r=n?Pb(n):``;n&&Nb(n)===`files`&&!n.loading&&re(r)&&j(o(r),t)&&Q(e.id,r,!0)}n.length!==0&&(ar(t),er(t,!0,ri,0,void 0,void 0,!0).then(e=>{let t=async t=>{let n=ka.current.get(t);n&&await n;let r=Z.current.tabs.find(e=>e.id===t);r&&Nb(r)===`files`&&r.listing&&j(r.listing.path,e.path)&&la(t,()=>({listing:Ea(Ub(r.listing,e,Lb(r,ei)))}))};for(let e of n)t(e.id)},()=>void 0))}})},[ri,Q,la,nc,ei,Ea]);let rc=K.index>0,ic=K.index<K.history.length-1,ac=(e,t)=>{let n=Lb(e,ei),r=e.listing?.path??e.history[e.index]??``,i=re(r),a=i&&ae(r);return(0,$.jsx)(iu,{platform:fe?.platform,busyPaths:nn,confirmDelete:L?.confirmDelete??En().confirmDelete,cutPaths:gr,previewVideoAudio:L?.previewVideoAudio??En().previewVideoAudio,previewVideoAutoplay:L?.previewVideoAutoplay??En().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?bt:B,onActivate:()=>At(t?`primary`:`secondary`),enableShortcuts:!Gr||(t?Ot===`primary`:Ot===`secondary`),error:e.error,find:e.id===Zr.id?{...P,currentPath:Ui<0?null:Hi[Ui]}:void 0,selectMatchesToken:e.id===Zr.id?Ee:0,selectRequest:e.id===Zr.id?Oe:null,imageStripHeight:hi,listing:e.listing,loading:e.loading,onImageStripHeight:Ms,readOnly:i&&!a||S(e.listing?.path??``),onOpen:(t,n)=>{n?Wa(t):Q(e.id,t)},onOpenFile:(t,n)=>{S(t)?di(t).catch(e=>void Pr(c(e))):f(t)?L?.archiveHandler??En().archiveHandler?n?Wa(t):Q(e.id,t):sr(t):re(t)?(async()=>{let e=await In(t,Be.current,Bb(t));if(!e.path&&Zn(e.error)){let n=o(t),r=tr(n);r&&Vn(n);let i=await Vr(n,!!r);i&&(Wn(n,i),e=await In(t,Be.current,i))}e.path?sr(e.path):e.error&&Pr(e.error)})():sr(t)},onRefresh:()=>{let t=e.listing?.path;t&&Ga(t)},onLoadMore:()=>void Pa(e.id),onLoadRest:()=>void Ia(e.id),onEnsureComplete:()=>void La(e.id),onRename:Ka,onSelectionCountChange:t?Xo:Zo,onSetTags:(t,n,r)=>Fs(e.id,t,n,r),selectionMenuRequest:t?Yt.primary:Yt.secondary,onSort:t=>Is(e.id,t),onPaste:ys,onClipboardChanged:()=>void ps(),onTransfer:Cs,onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Qe,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),openOnSingleClick:L?.openOnSingleClick??En().openOnSingleClick,pendingRename:Qt&&t===(Ot===`primary`)&&j(Qt.directory,e.listing?.path??``)?Qt.path:null,pendingRenameToken:Qt?.token??0,refreshToken:ct,shortcuts:z,showCheckboxes:L?.showCheckboxes??En().showCheckboxes,showImages:pi,view:n})},oc=P.open&&(0,$.jsx)(Ih,{current:Ui,focusToken:we,matchCase:P.matchCase,mode:P.mode,onClose:Zi,onMatchCase:()=>Se(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Se(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>aa(1),onPrevious:()=>aa(-1),onQuery:e=>Se(t=>({...t,query:e})),onRegex:()=>Se(e=>({...e,regex:!e.regex})),query:P.query,regex:P.regex,total:Hi.length,onSelectMatches:Hi.length>0?()=>De(e=>e+1):void 0}),sc=q===`files`&&re(zr),cc=sc&&ae(zr),lc=sc&&K.listing?.archiveEncrypted===!0,uc=async(e,t,n)=>{let r=o(e),i=await rr(r,t,Be.current,Bb(r),n.deleteAfter,n);if(!i.ok&&Zn(i.error)){let e=tr(r);e&&Vn(r);let a=await Vr(r,!!e);a&&(Wn(r,a),i=await rr(r,t,Be.current,a,n.deleteAfter,n))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},dc=async(e,t)=>{let n=i(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t=j(e,zr)?K.listing?.entries??[]:(await er(e,!1,!1,Be.current,Bb(e))).entries;r=!(t.length===1&&t[0].isDirectory)}let a=n.includes(`\\`)?`\\`:`/`;return r?`${n.replace(/[\\/]+$/,``)}${a}${zb(e)}`:n},fc=async(t,n)=>{let r=[],a=[];for(let{archive:e,target:i}of t){let o=await uc(e,i,n);a.push(...o.nested),o.error!==null&&r.push(o.error.length>0&&t.length>1?`${We(e)}: ${o.error}`:o.error)}Qn();for(let e of new Set([...t.map(e=>e.target),zr]))Ga(e);let s=[];if(r.length>0&&s.push(`${e(`could_not_extract_the_archive`)}\n${r.join(`
`)}`),a.length>0&&s.push(`${e(`some_inner_archives_were_not_extracted`)}\n${a.join(`
`)}`),s.length>0&&Pr(s.join(`

`)),r.length>0)return;let c=n.deleteAfter&&re(zr)?t.find(e=>j(o(zr),e.archive)):void 0;if(c){let e=i(c.archive)??zr;la(K.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Q(K.id,e,!0)}},pc=async(e,t)=>{let n=e.map(o),r={deleteAfter:t.deleteAfter??!1,inPlace:t.inPlace??!1,nested:t.nested};if(t.base===`choose`){let t=n[0]?await dc(n[0],`here`):null;if(!t)return;Lt({paths:e,destination:t,count:n.length,deleteAfter:r.deleteAfter,inPlace:r.inPlace,nested:r.nested??L?.extractNestedArchives??!1});return}let i=[];for(let e of n){let n=await dc(e,t.base);n&&i.push({archive:e,target:n})}await fc(i,r)},mc=async(e,t)=>{await pc([e],t)},hc=async(t,n,r)=>{if(fe?.platform!==`windows`)return;let i=await Dr(t,n,r);i.ok?r&&!i.pinned&&Pr(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Pr(i.error??e(`could_not_add_the_shortcut`))},gc=async t=>{await Jn(t)?(ce(t),Q(K.id,t)):Pr(e(`this_file_could_not_be_opened_as_an_archive`))},_c=async e=>{sc&&await mc(zr,e)},vc=async()=>{sc&&await mc(zr,{base:`choose`})},yc=e=>{let t=Number(e);ze(t),Be.current=t,sc&&Q(K.id,zr,!0)},bc=q===`home`&&!!L?.overviewBanner,xc=(0,$.jsxs)($b,{children:[(0,$.jsx)(tx,{"data-shortcut":Qr(z.goBack),disabled:!rc,onClick:e=>{K.index>0&&li(e)?Wa(K.history[K.index-1]):es()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),zt({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(hn,{})}),(0,$.jsx)(tx,{"data-shortcut":Qr(z.goForward),disabled:!ic,onClick:e=>{K.index<K.history.length-1&&li(e)?Wa(K.history[K.index+1]):ts()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),zt({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Et,{})}),(0,$.jsx)(tx,{"data-shortcut":Qr(z.goUp),disabled:q!==`files`||!Hr,onClick:e=>{Hr&&(li(e)?Wa(Hr):Eo(Hr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(Uh,{focusToken:at,icon:gi,label:q===`files`?void 0:e(Vf[q]),onContextMenu:q===`files`?(e,t,n)=>Ut({x:t,y:n,path:e}):void 0,onNavigate:Eo,path:q===`files`?zr:Rr}),q===`files`&&(!sc||cc)&&(0,$.jsx)(tx,{onClick:e=>Jo(e,zr,()=>void Q(K.id,zr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(gt,{})}),(0,$.jsx)(tx,{"data-shortcut":Qr(z.find),onClick:()=>q===`files`?$i():ta(),title:e(`search`),type:`button`,children:(0,$.jsx)(_t,{})}),q===`files`&&qt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(lb,{}),(0,$.jsx)(tx,{onClick:e=>Qo(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(cn,{})})]}),(0,$.jsx)(`span`,{ref:gn,style:{display:`contents`}}),sc&&(0,$.jsxs)(nx,{children:[(0,$.jsx)(lb,{}),lc&&(0,$.jsxs)(rx,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Ht,{size:12}),e(`encrypted`)]}),(0,$.jsx)(tx,{onClick:()=>void vc(),onContextMenu:e=>{e.preventDefault(),Ft({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,$.jsx)(W,{})}),(0,$.jsx)(p,{icon:(0,$.jsx)(Ye,{size:15}),onChange:yc,options:jb.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(jb.find(e=>e.value===String(Re))?.label??`auto`)}`,value:String(Re)})]})]}),Sc=je.open?{...je,index:I}:null,Cc=t=>{let n=Kf(t);return n?e(Vf[n]):M(t,ai)??Ta(fi,t,Yf(t)||e(`files`))},wc=(0,X.useMemo)(()=>({columns:Bn,gridSize:or,iconSize:dr,mode:$n,sort:`name`,sortDescending:!1}),[Bn,or,dr,$n]),Tc=(0,X.useMemo)(()=>({...ni,columns:[],mode:`grid`}),[ni]),Ec=(0,X.useMemo)(()=>q===`recycle`?{columnList:Ty,columns:Bn,defaults:Gn(),global:!1,onChange:hr,onColumns:pr,onShowImages:mr,resetSizes:{iconSize:18},resetWidths:!1,showImages:Kn,view:wc}:q===`gallery`?{columnsPanel:!1,defaults:Gn(),listIconSize:!1,modeSwitch:!1,onChange:Ns,view:Tc}:{defaults:Gn(),onChange:ks,onColumns:As,onShowImages:js,showImages:pi,view:ni},[q,Bn,Kn,wc,pr,mr,hr,Tc,Ns,ni,ks,As,pi,js]);return(0,$.jsx)(Sa,{value:fi,children:(0,$.jsxs)(qb,{$rounded:ve,children:[(0,$.jsx)(up,{settings:L,theme:Ze}),(0,$.jsx)(Vv,{activeId:K.id,closedTabs:kn,groups:d.map(e=>({...e,count:Ws.filter(t=>t.group===e.id).length})),selectedTabs:s,onClose:Qa,onGroupContextMenu:(e,t,n)=>y({x:t,y:n,group:e}),onNewTab:()=>Wa(),onReorder:Ls,onReorderGroup:vo,onReorderGroupToEnd:bo,onReorderToEnd:yo,savedGroups:h.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:ho,onOpenHistory:e=>Ja(`history`,e),onRestoreClosed:eo,onTabContextMenu:wo,onTabSelect:no,onToggleGroup:lo,onTransferToTab:Cs,onSelect:a,viewMenu:Ec,tasks:tn,onClearTasks:ws,onCancelTask:Ts,activityOpen:on,onActivityOpenChange:sn,panel:ln,onPanelChange:dn,trayCount:Sr.length+jn.length,trayVisible:_r,onToggleTray:Ss,split:Gr,canSplit:q===`files`,onToggleSplit:jo,details:dt,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>pt(e=>!e),currentFolder:q===`files`&&!S(zr)?zr:``,shortcuts:z,tabs:t.filter(e=>!e.hidden).map(n=>{let r=Nb(n),i=Pb(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?Pb(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?wa(fi,i):void 0,archive:r===`files`&&re(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?M(i,ai)??Ta(fi,i,We(i)||e(`files`)):e(Vf[r]),partner:a?{title:M(o,ai)??Ta(fi,o,We(o)||e(`files`)),place:wa(fi,o)}:void 0}})}),(0,$.jsxs)(Jb,{children:[(0,$.jsx)(ig,{activeKind:q,asideRef:pn,currentPath:q===`files`?Rr:``,drives:ue,historyVersion:$e,onNavigate:Eo,onOpenView:Ja,homePath:le.find(e=>e.kind===`home`)?.path??``,places:le,recent:Ve,recentLimit:Ge,version:rt}),(0,$.jsxs)(Zb,{ref:Ki,children:[(0,$.jsxs)(lx,{children:[(0,$.jsxs)(ux,{children:[q!==`files`&&(bc?(0,$.jsx)(ex,{children:xc}):xc),(0,$.jsx)(Qb,{children:(0,$.jsxs)(X.Suspense,{fallback:null,children:[q!==`files`&&je.open&&(0,$.jsx)(Ih,{current:I,focusToken:Ne,matchCase:je.matchCase,mode:je.mode,onClose:na,onMatchCase:()=>Me(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Me(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>ra(1),onPrevious:()=>ra(-1),onQuery:e=>Me(t=>({...t,query:e})),onRegex:()=>Me(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:je.query,regex:je.regex,total:Ie,onSelectMatches:q===`gallery`||q===`recycle`?()=>De(e=>e+1):void 0}),q===`files`?Gr&&Ur?(0,$.jsxs)(ax,{ref:Ko,children:[(0,$.jsxs)(ox,{$eased:!ie,style:{flex:qr?1:T},children:[(0,$.jsxs)(ix,{$active:Ot===`primary`,onPointerDown:()=>At(`primary`),children:[(0,$.jsx)(tx,{"data-shortcut":Qr(z.goBack),disabled:!rc,onClick:e=>{let t=K.index-1;t<0||(li(e)?Wa(K.history[t]):Ua(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),zt({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(hn,{})}),(0,$.jsx)(tx,{"data-shortcut":Qr(z.goForward),disabled:!ic,onClick:e=>{let t=K.index+1;t>=K.history.length||(li(e)?Wa(K.history[t]):Ua(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),zt({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Et,{})}),(0,$.jsx)(tx,{"data-shortcut":Qr(z.goUp),disabled:!Hr,onClick:e=>{Hr&&(li(e)?Wa(Hr):Q(K.id,Hr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(Uh,{focusToken:Ot===`primary`?at:void 0,onContextMenu:(e,t,n)=>Ut({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Wa(e):void Q(K.id,e),path:zr}),(0,$.jsx)(tx,{onClick:e=>Jo(e,zr,()=>void Q(K.id,zr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(gt,{})}),(0,$.jsx)(tx,{"data-shortcut":Qr(z.find),onClick:$i,title:e(`search`),type:`button`,children:(0,$.jsx)(_t,{})}),qt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(lb,{}),(0,$.jsx)(tx,{onClick:e=>Qo(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(cn,{})})]})]}),ac(K,!0),Ot===`primary`&&oc]}),(0,$.jsx)(sx,{$closing:te,onDoubleClick:()=>E(.5),onPointerDown:qo,title:e(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(ox,{$eased:!ie,$folded:qr,style:{flex:qr?0:1-T},children:[(0,$.jsxs)(ix,{$active:Ot===`secondary`,onPointerDown:()=>At(`secondary`),children:[(0,$.jsx)(tx,{"data-shortcut":Qr(z.goBack),disabled:Ur.index<=0,onClick:e=>{let t=Ur.index-1;t<0||(li(e)?Wa(Ur.history[t]):Ua(Ur.id,Ur.history[t],t))},onContextMenu:e=>{Ur.index<=0||(e.preventDefault(),zt({x:e.clientX,y:e.clientY,tab:Ur,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(hn,{})}),(0,$.jsx)(tx,{"data-shortcut":Qr(z.goForward),disabled:Ur.index>=Ur.history.length-1,onClick:e=>{let t=Ur.index+1;t>=Ur.history.length||(li(e)?Wa(Ur.history[t]):Ua(Ur.id,Ur.history[t],t))},onContextMenu:e=>{Ur.index>=Ur.history.length-1||(e.preventDefault(),zt({x:e.clientX,y:e.clientY,tab:Ur,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Et,{})}),(0,$.jsx)(tx,{"data-shortcut":Qr(z.goUp),disabled:!Xr,onClick:e=>{Xr&&(li(e)?Wa(Xr):Q(Ur.id,Xr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(Uh,{focusToken:Ot===`secondary`?at:void 0,onContextMenu:(e,t,n)=>Ut({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Wa(e):void Q(Ur.id,e),path:Yr}),(0,$.jsx)(tx,{onClick:e=>Jo(e,Yr,()=>void Q(Ur.id,Yr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(gt,{})}),(0,$.jsx)(tx,{"data-shortcut":Qr(z.find),onClick:$i,title:e(`search`),type:`button`,children:(0,$.jsx)(_t,{})}),qt.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(lb,{}),(0,$.jsx)(tx,{onClick:e=>Qo(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(cn,{})})]})]}),ac(Ur,!1),Ot===`secondary`&&oc]})]}):(0,$.jsxs)($.Fragment,{children:[xc,(0,$.jsxs)(cx,{children:[ac(K,!0),oc]})]}):q===`home`?(0,$.jsx)(gb,{platform:fe?.platform,drives:ue,find:Sc,historyVersion:$e,onSearchMatches:Le,homePath:le.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Us,onHistoryChanged:()=>et(e=>e+1),onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Qe,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),settingsVersion:rt,theme:Ze,onOpen:Eo,onLayoutChanged:Vs,onPlacesChanged:A,onRecentCleared:Hs,places:le,recent:Ve,recentLimit:Ge,visibilityVersion:ct}):q===`settings`?(0,$.jsx)(_b,{appInfo:fe,find:Sc,focusSection:ge,onSearchMatches:Le,onSettingsChanged:Vs}):q===`gallery`?(0,$.jsx)(vb,{platform:fe?.platform,toolbarSlot:mn,onStatusChange:Lo,confirmDelete:L?.confirmDelete??En().confirmDelete,find:Sc,onSearchMatches:Le,openOnSingleClick:L?.openOnSingleClick??En().openOnSingleClick,onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Qe,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),shortcuts:z,showCheckboxes:L?.showCheckboxes??En().showCheckboxes,selectMatchesToken:Ee,onPreviewChange:Fo,view:ni}):q===`history`?(0,$.jsx)(bb,{onOpen:(e,t)=>t?Wa(e):Eo(e),onStatusChange:Lo,toolbarSlot:mn}):(0,$.jsx)(yb,{find:Sc,toolbarSlot:mn,columns:Bn,gridSize:or,iconSize:dr,imageStripHeight:hi,mode:$n,onImageStripHeight:Ms,onStatusChange:Lo,onOpenLocation:Eo,onShowDetails:()=>pt(!0),platform:fe?.platform,selectMatchesToken:Ee,showPreview:Kn,onPreviewChange:Io})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,$.jsx)(Ps,{emptyNote:e(`nothing_selected`),info:Bo,onWidth:Mo,onWidthCommit:No,open:dt,platform:fe?.platform,selectionNote:Vo,videoAudio:L?.previewVideoAudio??En().previewVideoAudio,videoAutoplay:L?.previewVideoAutoplay??En().previewVideoAutoplay,width:mt})]}),(0,$.jsxs)(hx,{children:[(0,$.jsx)(`span`,{children:Ho}),(0,$.jsxs)(dx,{children:[!Go&&(0,$.jsx)(mf,{}),Uo&&(0,$.jsx)(Ed,{git:Uo}),Wo?(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`span`,{children:[`v`,Wo.version,` · `,Wo.platform]}),Wo.debug&&(0,$.jsx)(mx,{children:`debug`}),me?.available&&(0,$.jsxs)(fx,{onClick:e=>{_e(`updates`),Ja(`settings`,li(e))},title:e(`version_version_is_available`,{version:me.latest}),type:`button`,children:[(0,$.jsx)(px,{}),e(`update_available`)]})]}):Go?(0,$.jsx)(`span`,{children:e(`browser_preview`)}):null]})]})]})]}),(0,$.jsx)(cl,{clipboardItems:jn,clipboardMove:Ln,currentDirectory:q===`files`?Rr:``,items:Sr,onAdd:e=>void os(e),onClear:us,onClose:()=>br(!1),onCopyToClipboard:e=>void ms(e),onPosition:bs,onPositionCommit:xs,onRemove:ss,onTransfer:Cs,position:Fr,visible:_r}),jt&&(0,$.jsx)(Xa,{creationOnly:!0,directory:jt.directory,menu:{x:jt.x,y:jt.y,paths:[],background:!0},onClose:()=>Nt(null),onCreateFile:e=>void $o(e),onCreateFolder:e=>void $o(null,e),platform:fe?.platform,shortcuts:z}),Bt&&(0,$.jsx)(Xa,{allowCompression:!0,directory:i(Bt.path)??Bt.path,menu:{x:Bt.x,y:Bt.y,paths:[Bt.path]},onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Qe,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),onArchiveCreated:e=>{e&&Ga(i(Bt.path)??Bt.path)},onClose:()=>Ut(null),onCompressTo:(e,t)=>Kt({paths:e,name:t}),onCopy:(e,t)=>void kr(e,t),onDelete:e=>void Ar(e,!1).then(()=>Ga(i(Bt.path)??Bt.path)),onOpen:(e,t)=>t?Wa(e):void Q(K.id,e),onOpenFile:e=>void sr(e),onPaste:e=>void Wr(e).then(t=>{t.ok&&Ga(e)}),onRefresh:()=>Ga(Bt.path),platform:fe?.platform,shortcuts:z,target:{path:Bt.path,isDirectory:!0}}),Wt&&(0,$.jsx)(oo,{initialDirectory:i(Bt?.path??zr)??zr,initialName:Wt.name,onCancel:()=>Kt(null),onCompress:async e=>{let t=await Br(Wt.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Pr(t.error),t.ok)}}),Rt&&(0,$.jsx)(Ii,{items:[{label:Cc(Rt.tab.history[Rt.tab.index]??``),icon:(0,$.jsx)(Jf,{location:Rt.tab.history[Rt.tab.index]??``}),tooltip:Rt.tab.history[Rt.tab.index]??``,disabled:!0,onSelect:()=>void 0},...Rt.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>Rt.direction===`back`?e<Rt.tab.index:e>Rt.tab.index).sort((e,t)=>Rt.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Cc(e),icon:(0,$.jsx)(Jf,{location:e}),tooltip:e,onSelect:()=>{let n=Rt.tab;zt(null),Ua(n.id,e,t)}}))],onClose:()=>zt(null),x:Rt.x,y:Rt.y}),v&&`tab`in v&&(0,$.jsx)(Ii,{items:Co(v.tab),onClose:()=>y(null),x:v.x,y:v.y}),v&&`group`in v&&(0,$.jsx)(Ii,{items:To(v.group),onClose:()=>y(null),x:v.x,y:v.y}),b&&(0,$.jsx)(So,{colors:b.kind===`new-group`?Eb.map((t,n)=>({value:t,label:e(Db[n])})):void 0,confirmLabel:e(`ok`),initial:b.kind===`rename-group`?b.value:e(`group`),initialColor:b.kind===`new-group`?Eb[d.length%Eb.length]:void 0,onCancel:()=>x(null),onConfirm:xo,title:b.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,$.jsx)(sb,{}),Pt&&(0,$.jsx)(Ii,{items:[{label:e(`extract_here`),onSelect:()=>void _c({base:`here`})},{label:e(`extract_here_and_free_the_archive_s_space`),onSelect:()=>void _c({base:`here`,deleteAfter:!0,inPlace:!0})},{label:e(`extract_here_and_unpack_the_inner_archives`),onSelect:()=>void _c({base:`here`,nested:!0})},{label:e(`extract_here_free_the_space_and_unpack_the_inner_archives`),onSelect:()=>void _c({base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:e(`extract_to_a_folder_named_after_the_archive`),separatorBefore:!0,onSelect:()=>void _c({base:`named`})},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void _c({base:`auto`})},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void _c({base:`here`,deleteAfter:!0})},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void _c({base:`named`,deleteAfter:!0})},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void _c({base:`auto`,deleteAfter:!0})},{label:e(`extract_to`),separatorBefore:!0,onSelect:()=>void _c({base:`choose`})}],onClose:()=>Ft(null),x:Pt.x,y:Pt.y}),It&&(0,$.jsx)(Zf,{count:It.count,destination:It.destination,inPlace:It.inPlace||It.deleteAfter,nested:It.nested,onCancel:()=>Lt(null),onExtract:e=>{let t=It.paths;Lt(null),fc(t.map(t=>({archive:o(t),target:e.destination})),{deleteAfter:e.deleteAfter,inPlace:e.inPlace,nested:e.nested})}}),Er&&(0,$.jsx)(dp,{action:Er.prompt.action,delaySeconds:Er.prompt.delaySeconds,hits:Er.prompt.hits,onCancel:()=>{Er.resolve(!1),Mr(null)},onConfirm:()=>{Er.resolve(!0),Mr(null)},permanent:Er.prompt.permanent},Er.id),(0,$.jsx)(Tp,{}),(0,$.jsx)(Ah,{}),(0,$.jsx)(kh,{}),N&&(0,$.jsx)(Mp,{request:N}),ye&&(0,$.jsx)(eh,{conflicts:ye.conflicts,move:ye.move,defaultAction:L?.conflictDefaultAction??En().conflictDefaultAction,remember:L?.conflictRememberChoice??En().conflictRememberChoice,onResolve:e=>{ye.resolve(e),be(null)}}),C&&(0,$.jsx)(Vy,{code:C.code,deviceName:C.deviceName,onAccept:()=>{ui(C.requestId,!0),w(null)},onReject:()=>{ui(C.requestId,!1),w(null)}}),(0,$.jsx)(gy,{}),(0,$.jsx)(rn,{})]})})}var qb=B.div`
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
`,Jb=B.div`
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
`,Yb=B.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Xb=B.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,Zb=B.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,Qb=B.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Ot}
`,$b=B.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${Ct}
`,ex=B.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,tx=cb,nx=B.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,rx=B.span`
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
`,ix=B.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${Ct}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&Pt`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,ax=B.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,ox=B.div`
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
    ${({$folded:e})=>e&&Yt}
`,sx=B.div`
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
`,cx=B.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,lx=B.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,ux=B.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,dx=B.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,fx=B.button`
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
`,px=B.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,mx=B.span`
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
`,hx=B.footer`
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
`;async function gx(){return H.available?await H.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ht()?`dark`:`light`;var _x=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,_x),Le(),I(),window.addEventListener(`pagehide`,ki),Ti();var vx=document.getElementById(`root`),yx=new URLSearchParams(window.location.search).get(`picker`),bx=yx===`folder`||yx===`file`||yx===`save`?(0,X.lazy)(()=>hb(()=>import(`./PickerWindow-CdQHBMtm.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,xx=bx===null?Promise.resolve(null):gx().catch(()=>null);if(vx){let e=e=>{(0,Vi.createRoot)(vx).render((0,$.jsx)(X.StrictMode,{children:(0,$.jsx)(wt,{children:bx===null?(0,$.jsx)(Kb,{}):(0,$.jsx)(X.Suspense,{fallback:null,children:(0,$.jsx)(bx,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:yx===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:yx===`save`})})})}))};Promise.all([yn().catch(()=>null),xx]).then(([t,n])=>{t!==null&&(ai(t.shortcuts),oe(t.timeFormat,t.timeFormatPattern)),e(n)})}export{na as A,yo as C,Ca as D,wa as E,ia as F,ca as I,da as L,ua as M,fa as N,oa as O,aa as P,ra as R,$s as S,Da as T,iu as _,wy as a,bc as b,Ih as c,Op as d,Tp as f,Kf as g,Xf as h,xy as i,sa as j,ea as k,kh as l,Jf as m,cb as n,ig as o,dp as p,lb as r,Uh as s,hb as t,eh as u,$c as v,Xa as w,dc as x,Bc as y,Qi as z};