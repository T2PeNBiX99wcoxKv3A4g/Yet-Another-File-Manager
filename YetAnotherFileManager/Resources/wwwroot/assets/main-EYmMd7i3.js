const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-BxlMn9Ye.js","assets/panel-D5xGElg4.js","assets/files-CWWWkeCW.js","assets/scrollbars-B2Js2pWY.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-_1fXWtDW.js","assets/storage-DQOfUNUN.js","assets/share-jipDYYan.js","assets/grouping-lVbCb8XG.js","assets/dialogs-0wRZUUfL.js","assets/SettingsView-j4-2sHv7.js","assets/GalleryView-BD0YJjOf.js","assets/RecycleView-Ddbllxyg.js","assets/HistoryView-1dMQpe3-.js","assets/PickerWindow-IV8fflBi.js","assets/dialog-DPnkXZXU.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,Bt as i,C as a,Ct as o,D as s,Dt as c,E as l,Et as u,F as d,Ft as f,G as p,Gt as m,H as h,Ht as g,I as _,It as v,J as y,Jt as b,K as x,Kt as S,L as C,Lt as w,M as T,N as E,Nt as ee,O as D,Ot as te,P as ne,Pt as re,R as ie,Rt as ae,St as oe,T as se,U as ce,Ut as O,V as le,Vt as k,W as A,Wt as j,X as ue,Xt as de,Y as M,Yt as N,Z as fe,Zt as pe,_ as me,at as he,b as ge,ct as _e,d as ve,dt as P,et as ye,g as F,gt as be,h as xe,i as Se,it as I,j as Ce,jt as we,k as Te,kt as Ee,lt as De,m as Oe,o as ke,p as Ae,pt as je,q as Me,qt as Ne,r as L,rt as Pe,st as Fe,t as Ie,tt as Le,u as Re,ut as ze,v as Be,vt as Ve,w as He,wt as Ue,x as We,xt as Ge,y as Ke,yt as R,z as qe,zt as z}from"./scrollbars-B2Js2pWY.js";import{$ as Je,$t as Ye,A as Xe,At as Ze,D as Qe,Dt as $e,E as B,Et as et,F as tt,G as nt,H as rt,I as it,It as at,J as ot,K as st,Mt as ct,O as lt,Ot as ut,P as dt,Pt as ft,Q as pt,Qt as mt,St as ht,Tt as gt,Ut as _t,W as vt,Yt as yt,Z as bt,_ as xt,_n as V,a as St,an as Ct,at as wt,b as Tt,bt as Et,c as Dt,d as Ot,dt as kt,f as At,ft as jt,g as Mt,gn as Nt,gt as Pt,h as Ft,ht as It,i as Lt,in as Rt,jt as zt,k as Bt,ln as H,lt as Vt,m as Ht,mn as Ut,mt as Wt,nn as Gt,nt as Kt,o as qt,p as Jt,pn as U,pt as Yt,q as Xt,r as Zt,rn as Qt,rt as $t,s as en,st as W,t as tn,tn as nn,tt as rn,u as an,un as on,ut as sn,v as G,vn as cn,vt as ln,wt as un,x as dn,xn as fn,xt as pn,y as mn,z as hn}from"./panel-D5xGElg4.js";import{C as gn,D as _n,H as vn,I as yn,K as bn,L as xn,M as Sn,N as Cn,Q as wn,R as Tn,T as En,U as Dn,W as On,X as kn,Y as An,_ as jn,_t as Mn,at as Nn,b as Pn,c as Fn,ct as In,dt as Ln,et as Rn,f as zn,ft as Bn,g as Vn,h as Hn,ht as Un,i as Wn,it as Gn,k as Kn,l as qn,lt as Jn,m as Yn,mt as Xn,nt as Zn,ot as Qn,p as $n,pt as er,q as tr,s as nr,st as rr,u as ir,ut as ar,w as or,x as sr,y as cr}from"./files-CWWWkeCW.js";import{A as lr,B as ur,C as dr,D as fr,E as pr,F as mr,I as hr,L as gr,M as _r,N as vr,O as yr,P as br,R as xr,S as Sr,T as Cr,V as wr,_ as Tr,a as Er,b as Dr,c as Or,d as kr,f as Ar,g as jr,h as Mr,i as Nr,j as Pr,k as Fr,l as K,m as Ir,n as q,o as J,p as Lr,r as Rr,s as zr,t as Br,u as Vr,v as Hr,w as Ur,x as Wr,y as Gr,z as Kr}from"./dialogs-0wRZUUfL.js";import{B as qr,C as Jr,D as Yr,F as Xr,G as Zr,H as Qr,I as $r,K as ei,L as ti,N as ni,P as ri,R as ii,T as ai,U as oi,V as si,Z as ci,_ as li,d as ui,m as di,o as fi,q as pi,r as mi,s as hi,t as gi,u as _i,w as vi,y as yi,z as Y}from"./share-jipDYYan.js";import{a as bi,c as xi,i as Si,l as Ci,n as wi,o as Ti,r as Ei,s as Di,t as Oi,u as ki}from"./storage-DQOfUNUN.js";import{c as Ai,i as ji,l as Mi,n as Ni,r as Pi,s as Fi,t as Ii}from"./grouping-lVbCb8XG.js";import{i as Li,n as Ri,r as zi,t as Bi}from"./dialog-DPnkXZXU.js";var X=fn(cn(),1),Vi=de();function Hi(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Ui(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Hi(te(e.name),te(t.name)):Hi(e.name,t.name);return i===0&&n!==`name`&&(i=Hi(e.name,t.name)),r?-i:i}function Wi(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Ui(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Gi(e,t){return[...e].sort((e,n)=>Ui(e,n,t.sort,t.sortDescending))}var Ki=new Map,qi=new Map,Ji=new Set,Yi=new Set,Xi=new Map;async function Zi(e){if(U.available){if(Ji.has(e))Yi.add(e);else{Ji.add(e);try{let t=qi.get(e)??0,n=await U.request(`app.ping.pending`,{type:e,since:t});qi.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Ki.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Ji.delete(e),Yi.delete(e)&&Zi(e)}}}}function Qi(e,t){let n=Ki.get(e);n||(n=new Set,Ki.set(e,n));let r=e=>t(e);return n.add(r),!Xi.has(e)&&U.available&&Xi.set(e,U.on(t=>{t.type===e&&Zi(e)})),n.size===1&&Zi(e),()=>{n.delete(r),n.size>0||(Ki.delete(e),Xi.get(e)?.(),Xi.delete(e))}}var $i=4e3;async function ea(){return U.available?await U.request(`app.info`,void 0,$i):{version:`dev`,platform:`web`,logDirectory:``,rounded:!1,debug:!1}}var ta={managed:0,private:0,workingSet:0,available:0};async function na(){return U.available?await U.request(`app.memory`):ta}async function ra(){return U.available?await U.request(`app.memory.trim`):ta}async function ia(){return U.available?(await U.request(`app.memory.webview`)).ok===!0:!1}async function aa(){U.available&&await U.request(`app.openCrashDumps`)}async function Z(){return U.available?(await U.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var oa={registered:!1,pathMatches:!1,registeredPath:null};async function sa(){return U.available?await U.request(`app.scheme`):oa}async function ca(e){return U.available?await U.request(`app.scheme.set`,{enabled:e}):oa}var la={supported:!1,mode:`none`,active:!1,error:null};async function ua(){return U.available?await U.request(`app.startup`):la}async function da(e){return U.available?await U.request(`app.startup.set`,{mode:e}):la}function fa(e){return Qi(`app.tray.changed`,e)}async function pa(){return U.available?(await U.request(`app.tasks`)).tasks:[]}async function ma(){U.available&&await U.request(`app.tasks.clear`)}async function ha(e){return U.available?(await U.request(`app.tasks.cancel`,{id:e})).ok:!1}async function ga(e,t){return U.available?(await U.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function _a(e,t=null){U.available&&e&&await U.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function va(){return U.available?ya((await U.request(`fs.busy`)).entries??[]):{}}function ya(e){let t={};for(let n of e)t[z(n.path)]=n.kind;return t}function ba(e,t){let n=z(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=i(n);if(r===null)return null;n=z(r)}return null}var xa=(0,X.createContext)({places:{},useIcons:!1}),Sa=xa.Provider;function Ca(){return(0,X.useContext)(xa)}function wa(e,t){return e.places[z(t)]}function Ta(e,t,n){return wa(e,t)?.name||n}var Ea={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Da(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=te(e),o=r(Ea[ti(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var Oa=Date.now(),ka=new Set,Aa=null,Q=()=>{Oa=Date.now();for(let e of ka)e()};function ja(e){return ka.add(e),Aa===null&&(Aa=window.setInterval(Q,1e3)),()=>{ka.delete(e),ka.size===0&&Aa!==null&&(window.clearInterval(Aa),Aa=null)}}function Ma(){return Oa}var $=on();function Na({value:e}){let t=(0,X.useSyncExternalStore)(ja,Ma);return(0,$.jsx)($.Fragment,{children:ee(e,t)})}async function Pa(e,t){if(!U.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await U.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:c(e)}}}async function Fa(e,t=0,n=50){if(!U.available)throw Error(`Git is unavailable in the browser preview.`);return await U.request(`git.log`,{path:e,skip:t,limit:n})}async function Ia(e,t){if(!U.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await U.request(e,t)}catch(e){return{ok:!1,message:c(e)}}}async function La(e){return await Ia(`git.fetch`,{path:e})}async function Ra(e){return await Ia(`git.pull`,{path:e})}async function za(e){return await Ia(`git.push`,{path:e})}async function Ba(e,t,n){return await Ia(`git.commit`,{path:e,message:t,paths:n})}var Va=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Ha=null,Ua=0,Wa=new Set;function Ga(){Ua+=1;for(let e of Wa)e()}function Ka(e){return Wa.add(e),()=>Wa.delete(e)}function qa(){return Ua}function Ja(e){Ha=e,Ga()}function Ya(){return(0,X.useSyncExternalStore)(Ka,qa,qa),Ha}function Xa({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:v=!1,onRefresh:y,onAddToTray:b,onAddFavorite:x,onRemoveFavorite:S,favoritePaths:C,onExtractArchive:w,onOpenAsArchive:T,onAddToStartMenu:E,allowCompression:ee=!1,platform:D,onCompressTo:te,onArchiveCreated:ne,gitEntries:ie,gitRepository:ae,onGitChanged:oe,onGitCommit:se,extraItems:ce}){let O=H(),le=Ya(),k=re(t),A=new Set((0,X.useSyncExternalStore)(kn,On)?.contextMenuHidden??[]),j=D===`windows`,[ue,de]=(0,X.useState)({verbs:[],covered:0,total:0,loading:!1}),[M,N]=(0,X.useState)({recommended:[],other:[],loading:!1}),[fe,pe]=(0,X.useState)(null),me=(0,X.useRef)(0),he=(0,X.useRef)(0),ge=e?.paths.length===1,_e=e?.background?t?[t]:[]:e?.paths??[],ve=e?.background?t||null:ge&&n?.isDirectory?n.path:null;if((0,X.useEffect)(()=>{if(!e){de({verbs:[],covered:0,total:0,loading:!1}),N({recommended:[],other:[],loading:!1});return}let t=++me.current,r=j&&!k?J(_e):null;de(r?{...r,loading:!1}:{verbs:[],covered:0,total:0,loading:j&&_e.length>0&&!k}),!r&&j&&_e.length>0&&!k&&Hr(_e).then(e=>{me.current===t&&de({...e,loading:!1})},()=>{me.current===t&&de({verbs:[],covered:0,total:0,loading:!1})});let i=++he.current;!k&&ge&&n&&!n.isDirectory&&j?(N({recommended:[],other:[],loading:!0}),Tr(n.path).then(e=>{he.current===i&&N({...e,loading:!1})},()=>{he.current===i&&N({recommended:[],other:[],loading:!1})})):N({recommended:[],other:[],loading:!1})},[e,ge,n?.path,n?.isDirectory,_e.length,k,j]),(0,X.useEffect)(()=>{if(!e||k||!j||!ve){pe(null);return}let t=!0;return jr(ve).then(e=>{t&&pe(e)},()=>{t&&pe(null)}),()=>{t=!1}},[e,ve,k,j]),!e)return null;let P=[],ye=[],F=()=>v||l?P:ni(P,A),be=new Set((C??[]).map(z)),xe=e.background?t?[t]:[]:e.paths,Se=xe.length>0&&xe.every(e=>be.has(z(e))),I=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&f(e.path)).map(e=>e.path),Ce=()=>n?we(n.path,n.isDirectory):`Archive`,we=(e,t)=>{let n=Ue(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Te=async(e,n=Ce())=>{let r=await zr(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ne?.(r.path,!0):Nr(r.error??O(`could_not_create_the_archive`)))},Ee=e=>Ai(e.join(`
`)),De=new Map(Object.entries(ie??{}).map(([e,t])=>[e.toLowerCase(),t])),Oe=e=>De.get(Ue(e).toLowerCase())??null,ke=async(e,t)=>{let n=await Pa(e,t);n.ok?oe?.():Nr(n.error??O(`git_index_change_failed`))},Ae=async e=>{let t=await e;t.ok?oe?.():Nr(t.message??O(`git_operation_failed`))},je=e=>{let n=[],r=[];for(let t of e){let e=Oe(t);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(t),e!==`??`&&e[0]!==`.`&&n.push(t))}let i=[{label:O(`git_commit`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>se?.(e)},{label:O(`git_fetch`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(La(t))},{label:O(`git_pull`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void Ae(Ra(t))},{label:O(`git_push`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void Ae(za(t))}];return r.length>0&&i.push({label:O(`git_stage`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void ke(r,!1)}),n.length>0&&i.push({label:O(`git_unstage`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:r.length===0,onSelect:()=>void ke(n,!0)}),i},Me=async()=>{if(!ve||fe===null)return;let e=await fr(ve,!fe);e.ok?(pe(e.enabled),y?.()):Nr(e.error??O(`could_not_change_the_case_sensitivity`))},Ne=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=n.includes(`\\`)?`\\`:`/`,s=e=>`${a}${o}${e}`,c=await K(e,t,s(r));if(!i&&!c.ok&&/exist/i.test(c.error??``))for(let n=1;n<=9&&(c=await K(e,t,s(Qa(r,n))),!c.ok&&/exist/i.test(c.error??``));n++);c.ok?y?.():Nr(c.error??O(`could_not_create_the_link`))},L=async e=>{if(!n)return;let r=await Xr(t);r&&await Ne(e,n.path,r,Ue(n.path),e.endsWith(`-copy`))},Pe=async e=>{let n=le?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=z(a)===z(t);await Ne(n,r.path,t,Ue(r.path),i&&!o)}},Fe=async e=>{let t=null;for(let n of e)t??=(await Vr(n)).error;t?Nr(t):y?.()},Ie=async e=>{let n=e===`file`?await ri():await Xr();if(!n)return;let r=await Vr(n,t);r.ok?y?.():Nr(r.error??O(`could_not_create_the_shortcut`))},Le=async()=>{let t=(await Ir(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Ja({paths:t})},Re=()=>{let e=le?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:O(`cancel_selected_link`),icon:(0,$.jsx)(tt,{size:14}),onSelect:()=>Ja(null)},...t?[{label:O(`hard_link`),icon:(0,$.jsx)(Xt,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`hard`)}]:[],{label:O(`symbolic_link`),icon:(0,$.jsx)(Xt,{size:14}),separatorBefore:!t,onSelect:()=>void Pe(`symbolic-file`)},...n?[...j?[{label:O(`directory_junction`),icon:(0,$.jsx)(ot,{size:14}),onSelect:()=>void Pe(`junction`)}]:[],{label:O(`smart_copy`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`smart-copy`)},{label:O(`smart_mirror`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void Pe(`smart-mirror`)},{label:O(`multi_version_smart_copy`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void Pe(`multi-version-smart-copy`)},{label:O(`hardlink_copy`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`hard-copy`)},{label:O(`symbolic_link_copy`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void Pe(`symbolic-copy`)}]:[]]};if(e.background){if(g&&ye.push({label:O(`new_folder`),icon:(0,$.jsx)(ht,{size:16}),shortcut:Zr(i.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:O(`folder`),icon:(0,$.jsx)(ot,{size:14}),onSelect:()=>g(!1)}),!k&&j&&e.push({label:O(`case_sensitive_folder`),icon:(0,$.jsx)(B,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...Va.map((e,t)=>({label:`${O(e.label)} (${e.extension})`,icon:(0,$.jsx)(Xt,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!k&&j&&e.push({label:O(`shortcut_to_a_file`),icon:(0,$.jsx)($e,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`file`)},{label:O(`shortcut_to_a_folder`),icon:(0,$.jsx)(ot,{size:14}),onSelect:()=>void Ie(`folder`)}),P.push({id:`new`,label:O(`new`),icon:(0,$.jsx)(ht,{size:14}),children:e,onSelect:()=>void 0})}if(k||P.push({id:`create_link`,label:O(`create_link`),icon:(0,$.jsx)($e,{size:14}),disabled:!le,children:Re(),onSelect:()=>void 0}),v)return(0,$.jsx)(Fi,{items:F(),onClose:o,quick:ye,x:e.x,y:e.y});!k&&s&&P.push({id:`open_in_new_tab`,label:O(`open_in_new_tab`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>s(t,!0)}),P.push({id:`copy_as_path`,label:O(`copy_as_path`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void Ee([t])}),b&&P.push({id:`add_to_file_tray`,label:O(`add_to_file_tray`),icon:(0,$.jsx)(Yt,{size:14}),onSelect:()=>b([t])}),!k&&(Se?S:x)&&P.push({id:`add_to_favorites`,label:O(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,$.jsx)(Kt,{size:14}):(0,$.jsx)(rn,{size:14}),onSelect:()=>Se?S?.([t]):x?.([t])}),!k&&j&&fe!==null&&P.push({id:`case_sensitive_names`,label:O(`case_sensitive_names`),icon:(0,$.jsx)(B,{size:14}),checked:fe,onSelect:()=>void Me()}),!k&&oe&&ae&&P.push({id:`git`,label:O(`git`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,children:je([]),onSelect:()=>void 0}),!k&&ee&&(P.push({id:`open_in_terminal`,label:O(`open_in_terminal`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void Wr(t)}),P.push({id:`show_in_explorer`,label:O(j?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(ot,{size:14}),separatorBefore:!0,onSelect:()=>void Fr(t)})),h&&ye.push({label:O(`paste`),icon:(0,$.jsx)(Pt,{size:16}),disabled:!a,shortcut:Zr(i.paste),onSelect:()=>h(t)}),k||ye.push({label:O(`properties`),icon:(0,$.jsx)(bt,{size:16}),shortcut:Zr(i.properties),onSelect:()=>void lr([t])})}else{if(l&&P.push({label:O(`choose`),icon:(0,$.jsx)(Qe,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&P.push({id:`open`,label:O(`open`),icon:(0,$.jsx)(Tt,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&P.push({id:`open_in_new_tab`,label:O(`open_in_new_tab`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>s(n.path,!0)}),h&&P.push({id:`paste_into_folder`,label:O(`paste_into_folder`),icon:(0,$.jsx)(Pt,{size:14}),disabled:!a,onSelect:()=>h(n.path)}),k||P.push({id:`open_in_terminal`,label:O(`open_in_terminal`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void Wr(n.path)})),!k&&ge&&n&&!n.isDirectory&&T&&P.push({id:`open_as_archive`,label:O(`open_as_archive`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>T(n.path)}),!k&&oe&&ae&&P.push({id:`git`,label:O(`git`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,children:je(e.paths),onSelect:()=>void 0}),!k&&I.length>0&&w&&P.push({id:`extract_archive`,label:O(`extract_archive`),icon:(0,$.jsx)(G,{size:14}),separatorBefore:!0,children:[{label:O(`extract_here`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>w(I,{base:`here`})},{label:O(`extract_here_and_free_the_archive_s_space`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>w(I,{base:`here`,deleteAfter:!0,inPlace:!0})},{label:O(`extract_here_and_unpack_the_inner_archives`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>w(I,{base:`here`,nested:!0})},{label:O(`extract_here_free_the_space_and_unpack_the_inner_archives`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>w(I,{base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:O(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(G,{size:14}),separatorBefore:!0,onSelect:()=>w(I,{base:`named`})},{label:O(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>w(I,{base:`auto`})},{label:O(`extract_here_and_delete`),icon:(0,$.jsx)(G,{size:14}),separatorBefore:!0,onSelect:()=>w(I,{base:`here`,deleteAfter:!0})},{label:O(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>w(I,{base:`named`,deleteAfter:!0})},{label:O(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>w(I,{base:`auto`,deleteAfter:!0})},{label:O(`extract_to`),icon:(0,$.jsx)(ot,{size:14}),separatorBefore:!0,onSelect:()=>w(I,{base:`choose`})}],onSelect:()=>void 0}),j&&!k&&ge&&n&&E&&P.push({id:`add_to_start_menu`,label:O(`add_to_start_menu`),icon:(0,$.jsx)(Ze,{size:14}),separatorBefore:!0,children:[{label:O(`add_to_user_start_menu`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>E(n.path,`user`,!1)},{label:O(`pin_to_user_start_menu`),icon:(0,$.jsx)(Et,{size:14}),onSelect:()=>E(n.path,`user`,!0)},{label:O(`add_to_global_start_menu`),icon:(0,$.jsx)(Je,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`machine`,!1)},{label:O(`pin_to_global_start_menu`),icon:(0,$.jsx)(Et,{size:14}),onSelect:()=>E(n.path,`machine`,!0)}],onSelect:()=>void 0}),!k&&j&&ge&&n&&!n.isDirectory){let e=[];if(M.loading)e.push({label:O(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of M.recommended)e.push({label:t.name,group:O(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(vt,{size:14}),onSelect:()=>void dr(n.path,t.path).then(e=>{e||Sr(n.path)})});for(let t of M.other)e.push({label:t.name,group:O(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(vt,{size:14}),onSelect:()=>void dr(n.path,t.path).then(e=>{e||Sr(n.path)})})}e.push({label:O(`choose_another_app`),icon:(0,$.jsx)(vt,{size:14}),separatorBefore:!0,onSelect:()=>void Sr(n.path)}),P.push({id:`open_with_2`,label:O(`open_with_2`),icon:(0,$.jsx)(vt,{size:14}),children:e,onSelect:()=>void Sr(n.path)})}if(!k&&j&&e.paths.length>0&&P.push({id:`share`,label:O(`share`),icon:(0,$.jsx)($e,{size:14}),separatorBefore:!0,onSelect:()=>void yr(e.paths).then(e=>{e.ok||Nr(e.error??O(`could_not_open_the_share_sheet`))})}),k||P.push({id:`compress`,label:O(`compress`),icon:(0,$.jsx)(G,{size:14}),separatorBefore:!0,children:[{label:O(`compress_to_zip`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>void Te(e.paths)},{label:O(`compress_to`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>te?.(e.paths,Ce())}],onSelect:()=>void 0}),!k&&(e?.paths.length??0)>0){let e=[{label:O(`select_link_source`),icon:(0,$.jsx)($e,{size:14}),onSelect:()=>void Le()},...le?[{label:O(`cancel_selected_link`),icon:(0,$.jsx)(tt,{size:14}),onSelect:()=>Ja(null)}]:[],...ge&&n?n.isDirectory?[{label:O(`symbolic_link`),icon:(0,$.jsx)(ot,{size:14}),separatorBefore:!0,onSelect:()=>void L(`symbolic-folder`)},...j?[{label:O(`directory_junction`),icon:(0,$.jsx)(ot,{size:14}),onSelect:()=>void L(`junction`)}]:[],{label:O(`smart_copy`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`smart-copy`)},{label:O(`smart_mirror`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void L(`smart-mirror`)},{label:O(`multi_version_smart_copy`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void L(`multi-version-smart-copy`)},{label:O(`hardlink_copy`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard-copy`)},{label:O(`symbolic_link_copy`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void L(`symbolic-copy`)}]:[{label:O(`symbolic_link`),icon:(0,$.jsx)(Xt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`symbolic-file`)},{label:O(`hard_link`),icon:(0,$.jsx)(Xt,{size:14}),onSelect:()=>void L(`hard`)}]:[]];P.push({id:`create_link`,label:O(`create_link`),icon:(0,$.jsx)($e,{size:14}),children:e,onSelect:()=>void 0})}!k&&j&&e.paths.length>0&&P.push({id:`create_shortcut`,label:O(`create_shortcut`),icon:(0,$.jsx)($e,{size:14}),onSelect:()=>void Fe(e.paths)}),!k&&j&&n?.isDirectory&&fe!==null&&P.push({id:`case_sensitive_names`,label:O(`case_sensitive_names`),icon:(0,$.jsx)(B,{size:14}),checked:fe,onSelect:()=>void Me()}),P.push({id:`copy_as_path`,label:O(`copy_as_path`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void Ee(e.paths)}),b&&P.push({id:`add_to_file_tray`,label:O(`add_to_file_tray`),icon:(0,$.jsx)(Yt,{size:14}),onSelect:()=>b(e.paths)}),!k&&(Se?S:x)&&P.push({id:`add_to_favorites`,label:O(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,$.jsx)(Kt,{size:14}):(0,$.jsx)(rn,{size:14}),onSelect:()=>Se?S?.(xe):x?.(xe)}),ce?.length&&P.push(...ce),k||P.push({id:`show_in_explorer`,label:O(j?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(ot,{size:14}),separatorBefore:!0,onSelect:()=>void Fr(xe[0])}),m&&ye.push({label:O(`cut`),icon:(0,$.jsx)(it,{size:16}),shortcut:Zr(i.cut),onSelect:()=>m(e.paths,!0)},{label:O(`copy`),icon:(0,$.jsx)(dt,{size:16}),shortcut:Zr(i.copy),onSelect:()=>m(e.paths,!1)}),ge&&n&&d&&ye.push({label:O(`rename`),icon:(0,$.jsx)(ln,{size:16}),shortcut:Zr(i.rename),onSelect:()=>d(n.path)}),p&&ye.push({label:O(`delete`),icon:(0,$.jsx)(at,{size:16}),danger:!0,shortcut:Zr(i.delete),onSelect:()=>p(e.paths)}),k||ye.push({label:O(`properties`),icon:(0,$.jsx)(bt,{size:16}),shortcut:Zr(i.properties),onSelect:()=>void lr(e.paths)})}if(j&&ue.loading)P.push({id:`more_actions`,label:O(`more_actions`),icon:(0,$.jsx)(vt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(j&&ue.verbs.length>0){let e={items:[],children:new Map};for(let t of ue.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(Za,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Mr(_e,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(Za,{source:t(r)}),children:n(r),onSelect:()=>void 0}))],r=ue.total>ue.covered?` (${ue.covered}/${ue.total})`:``;P.push({id:`more_actions`,label:`${O(`more_actions`)}${r}`,icon:(0,$.jsx)(vt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(Fi,{items:F(),onClose:o,quick:ye,x:e.x,y:e.y})}function Za({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(Tt,{size:14});case`document`:return(0,$.jsx)(hn,{size:14});case`cut`:return(0,$.jsx)(it,{size:14});case`copy`:return(0,$.jsx)(dt,{size:14});case`paste`:return(0,$.jsx)(Pt,{size:14});case`trash`:return(0,$.jsx)(at,{size:14});case`pencil`:return(0,$.jsx)(ln,{size:14});case`gear`:return(0,$.jsx)(bt,{size:14});case`star`:return(0,$.jsx)(Ze,{size:14});case`pin`:return(0,$.jsx)(Et,{size:14});case`executable`:return(0,$.jsx)(vt,{size:14});case`share`:return(0,$.jsx)($e,{size:14});case`arrow`:return(0,$.jsx)(Tt,{size:14});default:return(0,$.jsx)(xt,{size:14})}}function Qa(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var $a=pe();function eo({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,X.useRef)(e);a.current=e;let o=(0,X.useRef)(t);o.current=t;let s=t!==void 0;(0,X.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var to=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],no=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],ro=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],io=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],ao=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function oo({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=H(),a=(0,X.useRef)(null),[o,s]=(0,X.useState)(e),[c,l]=(0,X.useState)(t),[u,d]=(0,X.useState)(`zip`),[f,m]=(0,X.useState)(`5`),[h,g]=(0,X.useState)(`default`),[_,v]=(0,X.useState)(`none`),[y,b]=(0,X.useState)(``),[x,S]=(0,X.useState)(`0`),[C,w]=(0,X.useState)(!1);eo({onCancel:n,initialFocus:a}),(0,X.useEffect)(()=>{a.current?.select()},[]);let T=to.find(e=>e.value===u)??to[0],E=u===`zip`||u===`zipx`,ee=_!==`none`,D=E||u===`7z`,te=u===`zip`||u===`7z`,ne=async()=>{if(C||!c.trim()||!o||ee&&y.length===0)return;w(!0);let e=r({directory:o,name:c.trim(),format:u,level:T.level?Number(f):0,method:E?h:null,encryption:D?_:`none`,password:ee?y:void 0,splitSize:te?Number(x):0});n(),await e};return(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,$.jsxs)(so,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(co,{children:i(`compress_to`)}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`archive_name`)}),(0,$.jsx)(fo,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ne()}}),(0,$.jsx)(po,{children:T.extension})]}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`format`)}),(0,$.jsx)(p,{onChange:e=>d(e),options:to.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`method`)}),(0,$.jsx)(p,{disabled:!E,onChange:g,options:no.map(e=>({...e,label:i(e.label)})),value:E?h:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`encryption`)}),(0,$.jsx)(p,{disabled:!D,onChange:e=>{v(e),e===`none`&&b(``)},options:ro.map(e=>({...e,label:i(e.label)})),value:D?_:`none`,width:236,zIndex:3700})]}),ee&&(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`password`)}),(0,$.jsx)(fo,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`split_volumes`)}),(0,$.jsx)(p,{disabled:!te,onChange:S,options:io.map(e=>({...e,label:i(e.label)})),value:te?x:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(lo,{children:[(0,$.jsx)(uo,{children:i(`compression_level`)}),(0,$.jsx)(p,{disabled:!T.level,onChange:m,options:ao.map(e=>({...e,label:i(e.label)})),value:T.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(lo,{$stack:!0,children:[(0,$.jsx)(uo,{children:i(`destination`)}),(0,$.jsxs)(mo,{children:[(0,$.jsx)(ho,{title:o,children:o}),(0,$.jsx)(_o,{disabled:C,onClick:()=>void Xr(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(go,{children:[(0,$.jsx)(_o,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(vo,{disabled:C||!c.trim()||ee&&y.length===0,onClick:()=>void ne(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var so=V(Ri)`
    width: min(490px, 100%);
    padding: 18px;
`,co=V(Li)`
    margin: 0 0 18px;
`,lo=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,uo=V.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,fo=V(M)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,po=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,mo=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,ho=V.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,go=V(Bi)`
    margin-top: 20px;
`,_o=V(I)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,vo=V(Le)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function yo({open:t,title:n,message:r,confirmLabel:i,danger:a=!1,onConfirm:o,onCancel:s}){let c=H(),l=(0,X.useRef)(null);if(eo({onCancel:s,initialFocus:l,open:t}),!t)return null;let u=a?e:I;return(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s()},children:(0,$.jsxs)(bo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Li,{children:n}),(0,$.jsx)(xo,{children:r}),(0,$.jsxs)(Bi,{children:[(0,$.jsx)(I,{onClick:s,type:`button`,children:c(`cancel`)}),(0,$.jsx)(u,{onClick:o,ref:l,type:`button`,children:i})]})]})}),document.body)}var bo=V(Ri)`
    width: min(420px, 100%);
`,xo=V.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function So({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=H(),[c,l]=(0,X.useState)(t),[u,d]=(0,X.useState)(i??r?.[0]?.value),f=(0,X.useRef)(null);eo({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,X.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(Co,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(wo,{as:`h3`,children:e}),(0,$.jsx)(To,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,$.jsx)(Eo,{children:r.map(e=>(0,$.jsx)(Do,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,$.jsxs)(Oo,{children:[(0,$.jsx)(ye,{onClick:a,type:`button`,children:s(`cancel`)}),(0,$.jsx)(ko,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var Co=V(Ri)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,wo=V(Li)`
    margin-bottom: 14px;
    font-size: 13px;
`,To=V(Me)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,Eo=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Do=V.button`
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
`,Oo=V(Bi)`
    margin-top: 18px;
`,ko=V(Le)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Ao({programs:t,message:n,confirmLabel:r,onCancel:i,onConfirm:a}){let o=H(),s=(0,X.useRef)(null);return eo({onCancel:i,initialFocus:s}),(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(Mo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Li,{children:o(`the_program_is_running`)}),(0,$.jsx)(No,{children:n}),(0,$.jsx)(Po,{children:t.map(e=>(0,$.jsx)(jo,{program:e,title:o(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(Bi,{children:[(0,$.jsx)(I,{onClick:i,ref:s,type:`button`,children:o(a?`cancel`:`ok`)}),a&&(0,$.jsx)(e,{onClick:a,type:`button`,children:r??o(`delete`)})]})]})}),document.body)}function jo({program:e,title:t}){let n=rr(e.path,!1,!0);return(0,$.jsxs)(Fo,{title:e.path,children:[(0,$.jsx)(Io,{children:n?(0,$.jsx)(Lo,{alt:``,src:n}):(0,$.jsx)(Ro,{})}),(0,$.jsxs)(zo,{children:[(0,$.jsx)(Bo,{children:e.name}),(0,$.jsx)(Vo,{children:t})]})]})}var Mo=V(Ri)`
    width: min(520px, 100%);
`,No=V.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Po=V.div`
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
`,Fo=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Io=V.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Lo=V.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Ro=V.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,zo=V.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Bo=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vo=V.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;function Ho(e){return Number.isFinite(e)&&e>0?e:0}function Uo(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function Wo(e,t){e.volume=t,e.muted=t<=0}function Go(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=Ho(t);return r>0?Math.min(n,r):n}var Ko=.05;function qo(e,t,n,r){let i=Ho(r);return e||t&&i>0&&n>=i-Ko?`replay`:t?`play`:`pause`}function Jo(e,t,n,r){return qo(e,t,n,r)}function Yo(e){if(e.byteLength<3)return null;let t=new DataView(e),n=t.getUint8(0);if(n===1){if(e.byteLength<25)return null;let n=t.getInt32(17,!0),r=t.getInt32(21,!0),i=n*r*4;return n<=0||r<=0||e.byteLength<25+i?null:{kind:`frame`,epoch:Number(t.getBigInt64(1,!0)),ptsMs:Number(t.getBigInt64(9,!0)),width:n,height:r,offset:25,byteLength:i}}if(n===2){if(e.byteLength<21)return null;let n=t.getInt32(17,!0);return n<=0||e.byteLength<21+n?null:{kind:`audio`,epoch:Number(t.getBigInt64(1,!0)),ptsMs:Number(t.getBigInt64(9,!0)),byteLength:n,offset:21}}return null}var Xo=`yafm.preview.volume`,Zo=`yafm.preview.volume.audible`,Qo=null,$o=null,es=new Set;function ts(){return Qo??=Uo(Si(Xo,1)),Qo}function ns(){if($o===null){let e=ts(),t=e>0?e:Uo(Si(Zo,1));$o=t>0?t:1}return $o}function rs(e){let t=Uo(e),n=t!==ts();if(t>0&&t!==ns()&&($o=t,Ti(Zo,t)),n){Qo=t,Ti(Xo,t);for(let e of es)e()}}function is(e){return es.add(e),()=>{es.delete(e)}}function as(){return(0,X.useSyncExternalStore)(is,ts,ts)}function os(){let e=as();return{volume:e,changeVolume:e=>rs(e),toggleMute:()=>rs(e>0?0:ns())}}function ss(e,t,n){let r=as(),[i,a]=(0,X.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,X.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{rs(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:ns())}}var cs={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function ls(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var us=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??cs,this.durationMs=n.durationMs??160,this.level=ls(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=ls(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=ls(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},ds=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new us(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=Uo(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=Uo(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),Wo(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),Wo(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),Wo(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||Wo(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),Wo(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function fs(e,t,n,r=!0){let i=(0,X.useRef)(null);i.current??=new ds;let a=i.current;return(0,X.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,X.useEffect)(()=>()=>a.dispose(),[a]),a}function ps({size:e=16,...t}){return(0,$.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,$.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,$.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,$.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function ms({size:e=16,...t}){return(0,$.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,$.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,$.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function hs(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var gs=V.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,_s=V(gs)`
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
`,vs=V.button`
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
`,ys=V.div`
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
`,bs=V.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,xs=V.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Ss=V.button`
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
`,Cs=V.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function ws({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,$.jsxs)(Cs,{"data-media-volume":``,onClick:Oi,onKeyUp:Oi,onPointerUp:Oi,children:[(0,$.jsx)(Ss,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,$.jsx)(ms,{size:15}):(0,$.jsx)(ps,{size:15})}),(0,$.jsx)(ue,{$fill:fe(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Ts=V.div`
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
`,Es=V.span`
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
`;function Ds({src:e,autoplay:t}){let n=H(),r=(0,X.useRef)(null),i=(0,X.useRef)(!1),[a,o]=(0,X.useState)(!1),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(0),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(!1),{volume:h,changeVolume:g,toggleMute:_}=os(),v=fs(r,h,e,!p);(0,X.useEffect)(()=>{i.current=!1,o(!1),c(!1),u(0),f(0),m(!1)},[e]);let y=()=>{let e=r.current;if(!e)return;let t=v.isPausing()?`play`:qo(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(o(!1),v.pause(e)):(t===`replay`&&(e.currentTime=0,f(0)),o(!0),v.play(e,()=>{r.current===e&&o(!1)}))};return p?(0,$.jsxs)(Ts,{children:[(0,$.jsx)(ks,{"aria-hidden":!0,children:(0,$.jsx)(kt,{size:76})}),(0,$.jsx)(Es,{children:n(`cannot_play_this_format_here`)})]}):(0,$.jsxs)(Os,{onClick:y,onPointerEnter:()=>c(!0),onPointerLeave:()=>c(!1),children:[(0,$.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;o(!0),v.play(n,()=>{r.current===n&&o(!1)})},onDurationChange:e=>u(Ho(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;v.handleEnded(t),o(!1),f(Ho(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(o(!1),m(!0))},onLoadedMetadata:e=>{u(Ho(e.currentTarget.duration)),f(e.currentTarget.currentTime)},onPause:e=>{v.handlePause(e.currentTarget),o(!1)},onPlay:e=>{v.handlePlay(e.currentTarget),o(!0)},onSeeked:e=>{f(e.currentTarget.currentTime),o(!e.currentTarget.paused&&!v.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||f(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,$.jsx)(ks,{"aria-hidden":!0,children:(0,$.jsx)(kt,{size:76})}),!a&&(0,$.jsx)(vs,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),y()},title:n(`play`),type:`button`,children:(0,$.jsx)(pn,{size:28})}),(0,$.jsxs)(ys,{$visible:s,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(bs,{children:[(0,$.jsx)(`span`,{children:hs(d)}),(0,$.jsx)(`span`,{children:hs(l)})]}),(0,$.jsxs)(xs,{children:[(0,$.jsx)(ue,{$fill:fe(d,0,l),"aria-label":n(`seek`),max:l,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=Go(Number(e.target.value),Ho(t.duration));t.currentTime=n,f(n)},step:.1,type:`range`,value:Math.min(d,l)}),(0,$.jsx)(ws,{muteLabel:n(`mute`),onToggleMute:_,onVolumeChange:g,unmuteLabel:n(`unmute`),volume:h,volumeLabel:n(`volume`)})]})]})]})}var Os=V(gs)`
    cursor: pointer;
`,ks=V.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,As=.08,js=24;function Ms({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=H(),[a,o]=(0,X.useState)(`connecting`),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(!1),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(0),[h,g]=(0,X.useState)(!1),{volume:_,changeVolume:v,toggleMute:y}=ss(n,r,e),b=(0,X.useRef)(null),x=(0,X.useRef)(null),S=(0,X.useRef)(null),C=(0,X.useRef)(null),w=(0,X.useRef)(!1),T=(0,X.useRef)(!1),E=(0,X.useRef)(!1),ee=(0,X.useRef)(0),D=(0,X.useRef)(0),te=(0,X.useRef)(r),ne=(0,X.useRef)(_),re=(0,X.useRef)(null),ie=(0,X.useRef)(null),ae=(0,X.useRef)([]),oe=(0,X.useRef)(0),se=(0,X.useRef)(null),ce=(0,X.useRef)(!1),O=(0,X.useRef)([]),le=(0,X.useRef)(null),k=(0,X.useRef)(0),A=(0,X.useRef)(!1),j=(0,X.useRef)(!1),de=(0,X.useRef)(null),M=de.current??=new us(e=>{let t=ie.current;t&&(t.gain.value=e)},0);te.current=r,ne.current=_;let N=()=>{O.current=[],le.current=null;let e=ae.current;ae.current=[];for(let t of e){try{t.stop()}catch{}try{t.disconnect()}catch{}}oe.current=0},pe=()=>{let e=re.current;if(!e){try{e=new AudioContext}catch{return null}let t=e.createGain();t.gain.value=M.currentLevel,t.connect(e.destination),re.current=e,ie.current=t}return e.state===`suspended`&&e.resume().catch(()=>void 0),e},me=(e,t)=>{if(!A.current||ne.current<=0||e.length===0)return;let n=pe(),r=ie.current;if(!n||!r||n.state!==`running`)return;let i=n.createBuffer(2,e.length,48e3);i.getChannelData(0).set(e),i.getChannelData(1).set(t);let a=n.createBufferSource();a.buffer=i,a.connect(r);let o=Math.max(n.currentTime+As,oe.current);a.start(o),oe.current=o+i.duration,ae.current.push(a),a.onended=()=>{ae.current=ae.current.filter(e=>e!==a)}},he=e=>{if(!A.current||ne.current<=0)return;let t=Math.floor(e.byteLength/4);if(t<=0)return;let n=new DataView(e),r=new Float32Array(t),i=new Float32Array(t);for(let e=0;e<t;e++){let t=e*4;r[e]=n.getInt16(t,!0)/32768,i[e]=n.getInt16(t+2,!0)/32768}me(r,i)},ge=e=>{ce.current=!0,le.current=null;let t=se.current;se.current=null,t&&(t.onmessage=null,t.onerror=null,t.terminate());let n=e?[e,...O.current]:O.current;O.current=[];for(let e of n)he(e.buffer)},_e=()=>{let e=se.current;if(!e||le.current)return;let t=O.current.shift();if(!t)return;let n=++k.current,r={id:n,buffer:t.buffer};try{e.postMessage(r,[t.buffer]),le.current={id:n,ptsMs:t.ptsMs}}catch{ge(t)}},ve=e=>{let t=le.current;t&&t.id===e.id&&(le.current=null,me(e.left,e.right),_e())},P=()=>{if(ce.current)return null;if(se.current)return se.current;if(typeof Worker>`u`)return ce.current=!0,null;let e;try{e=new Worker(new URL(`/assets/pcm.worker-B5PFQG7z.js`,``+import.meta.url),{type:`module`})}catch{return ce.current=!0,null}return e.onmessage=e=>ve(e.data),e.onerror=()=>ge(),se.current=e,e},ye=(e,t)=>{if(!A.current||ne.current<=0)return;if(!P()){he(e);return}let n=O.current;n.length>=js&&n.shift(),n.push({buffer:e,ptsMs:t}),_e()},F=e=>{let t=S.current;if(t&&t.readyState===WebSocket.OPEN)try{t.send(JSON.stringify(e))}catch{}},be=()=>{j.current&&(j.current=!1,A.current=!1,F({type:`pause`}),N(),M.snap(ne.current))};(0,X.useLayoutEffect)(()=>{if(!j.current){if(!s)M.snap(_),_<=0&&N();else if(_<=0){if(M.currentLevel<=0){N();return}M.fadeTo(0,{onComplete:()=>{!j.current&&ne.current<=0&&N()}})}else pe(),M.fadeTo(_)}},[_]),(0,X.useEffect)(()=>()=>{j.current=!1,M.cancel();let e=se.current;se.current=null,O.current=[],le.current=null,e&&(e.onmessage=null,e.onerror=null,e.terminate())},[]),(0,X.useEffect)(()=>{let t=!0;o(`connecting`),c(!1),u(!1),f(0),m(0),g(!1),w.current=!1,T.current=!1,E.current=!1,ee.current=0,D.current=0,C.current=null,j.current=!1,A.current=!1,M.cancel(),M.snap(0),N();let n=()=>S.current,r=b.current?.getBoundingClientRect(),i=Math.max(64,Math.min(640,Math.round(r?.width||320))),a=Math.max(48,Math.min(640,Math.round(r?.height||210))),s=()=>{if(!t||T.current)return;T.current=!0,j.current=!1,A.current=!1,M.cancel(),c(!1),o(`error`),N(),M.snap(0);let e=S.current;if(S.current=null,e)try{e.close()}catch{}},l=0,d=null,p=null,h=()=>{l=0;let e=d;if(d=null,!t||!e||e.epoch!==ee.current)return;let n=x.current;if(!n)return;let{width:r,height:i}=e;(n.width!==r||n.height!==i)&&(n.width=r,n.height=i,C.current=new ImageData(r,i));let a=C.current??=new ImageData(r,i);a.data.set(new Uint8Array(e.buffer,e.offset,e.byteLength)),p??=n.getContext(`2d`),p?.putImageData(a,0,0),w.current||(w.current=!0,g(!0)),E.current||m(e.ptsMs/1e3)},_=e=>{let t=Yo(e);t&&t.epoch===ee.current&&(t.kind===`frame`?(d={...t,buffer:e},l===0&&(l=requestAnimationFrame(h))):ye(e.slice(t.offset,t.offset+t.byteLength),t.ptsMs))},v=e=>{let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case`ready`:{let e=typeof t.width==`number`?t.width:0,n=typeof t.height==`number`?t.height:0,r=x.current;r&&e>0&&n>0&&(r.width=e,r.height=n,C.current=new ImageData(e,n));let i=Ho(t.duration??0);D.current=i,f(i),o(`ready`),te.current&&(E.current=!1,j.current=!1,M.snap(0),A.current=!0,ne.current>0&&pe(),F({type:`play`}),c(!0),ne.current>0&&M.fadeTo(ne.current));break}case`end`:if(typeof t.epoch==`number`&&t.epoch!==ee.current)break;E.current=!0,j.current=!1,A.current=!1,M.cancel(),l!==0&&(cancelAnimationFrame(l),l=0),d=null,c(!1),m(D.current),N(),M.snap(ne.current);break;case`error`:s()}};return(async()=>{let n=await gn();if(!t)return;if(!n){s();return}let r;try{r=new WebSocket(`${n}/video?path=${encodeURIComponent(e)}&width=${i}&height=${a}`)}catch{s();return}r.binaryType=`arraybuffer`,S.current=r,r.onmessage=e=>{t&&(typeof e.data==`string`?v(e.data):e.data instanceof ArrayBuffer&&_(e.data))},r.onerror=()=>s(),r.onclose=()=>s()})(),()=>{t=!1,j.current=!1,A.current=!1,M.cancel(),l!==0&&(cancelAnimationFrame(l),l=0),d=null;let e=n();if(S.current=null,e){if(e.readyState===WebSocket.OPEN)try{e.send(JSON.stringify({type:`close`}))}catch{}try{e.close()}catch{}}N(),M.snap(0);let r=re.current;re.current=null,ie.current=null,r&&r.close().catch(()=>void 0)}},[e]);let xe=()=>{if(a===`ready`){if(j.current)j.current=!1,A.current=!0,c(!0),ne.current>0&&pe(),M.fadeTo(ne.current);else if(s&&!E.current)c(!1),j.current=!0,M.currentLevel>0?M.fadeTo(0,{onComplete:be}):be();else{if(E.current){E.current=!1;let e=++ee.current;m(0),N(),F({type:`seek`,t:0,epoch:e})}j.current=!1,M.snap(0),A.current=!0,ne.current>0&&pe(),F({type:`play`}),c(!0),ne.current>0&&M.fadeTo(ne.current)}}},Se=e=>{if(a!==`ready`)return;let t=Go(e,D.current),n=++ee.current;E.current=!1,m(t),N(),A.current=s&&!j.current,F({type:`seek`,t,epoch:n})};return a===`error`?(0,$.jsxs)(Ts,{children:[t?(0,$.jsx)(`img`,{alt:``,src:t}):(0,$.jsx)(Xt,{size:64}),(0,$.jsx)(Es,{children:i(`cannot_play_this_format_here`)})]}):(0,$.jsxs)(_s,{onClick:xe,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),ref:b,children:[!h&&(t?(0,$.jsx)(Ts,{children:(0,$.jsx)(`img`,{alt:``,src:t})}):(0,$.jsx)(Xt,{size:64})),(0,$.jsx)(`canvas`,{ref:x}),a===`ready`&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(vs,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),xe()},title:i(`play`),type:`button`,children:(0,$.jsx)(pn,{size:28})}),(0,$.jsxs)(ys,{$visible:l,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(bs,{children:[(0,$.jsx)(`span`,{children:hs(p)}),(0,$.jsx)(`span`,{children:hs(d)})]}),(0,$.jsxs)(xs,{children:[(0,$.jsx)(ue,{$fill:fe(p,0,d||0),"aria-label":i(`seek`),max:d||0,min:0,onChange:e=>Se(Number(e.target.value)),step:.1,type:`range`,value:Math.min(p,d||0)}),(0,$.jsx)(ws,{muteLabel:i(`mute`),onToggleMute:y,onVolumeChange:v,unmuteLabel:i(`unmute`),volume:_,volumeLabel:i(`volume`)})]})]})]})]})}var Ns=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Ps=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Fs=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Is=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Ls=new Set([...Fs,...Is]),Rs=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function zs({info:e,width:t,onWidth:n,onWidthCommit:r,open:i=!0,platform:a,videoAudio:o,videoAutoplay:s,selectionNote:c,emptyNote:l}){let u=H(),d=(0,X.useSyncExternalStore)(kn,On,On)?.previewAudioAutoplay??!1,[f,p]=(0,X.useState)(null),[m,h]=(0,X.useState)(!1),g=a===`windows`,[_,v]=(0,X.useState)(!1),[y,b]=(0,X.useState)(!1),[x,S]=(0,X.useState)(0),[C,w]=(0,X.useState)(0),[T,E]=(0,X.useState)(null),[ee,D]=(0,X.useState)(!1),[te,ne]=(0,X.useState)(!1),ie=(0,X.useRef)(null),ae=(0,X.useRef)(null),oe=(0,X.useRef)(null),se=(0,X.useRef)(null),ce=(0,X.useRef)(n);ce.current=n;let O=(0,X.useRef)(r);O.current=r;let[le,k]=(0,X.useState)(()=>{let e=Si(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,X.useEffect)(()=>()=>{oe.current?.frame&&cancelAnimationFrame(oe.current.frame),se.current?.frame&&cancelAnimationFrame(se.current.frame),oe.current=null,se.current=null},[]);let A=i?e?.path??null:null,j=Qn(A),de=A?re(A)?j:A:null,M=e?Bs(e.name):``,N=!!e&&!e.isDirectory&&Ns.has(M),pe=!!e&&!e.isDirectory&&Ps.has(M),me=!!e&&!e.isDirectory&&Ls.has(M),he=!!e&&!e.isDirectory&&Rs.has(M),ge=!!e&&!e.isDirectory&&M===`pdf`,_e=Ln(N?de:null,512,e?.modified??0),ve=me&&Fs.has(M),P=Ln(me&&!ve?de:null,1024,e?.modified??0),ye=Jn(ve?de:null,e?.modified??0,M),F=Jn(N||pe?de:null,e?.modified??0,M),be=ar(ge?de:null,e?.modified??0),xe=rr(!N&&!pe&&!me&&!he&&!ge?de:null,e?.isDirectory??!1,!0),Se=Math.max(40,Math.min(le-56,160)),{volume:I,changeVolume:Ce,toggleMute:we}=ss(o,s,F),Te=fs(ie,I,F,!!(N&&F&&!m&&f!==F));if((0,X.useEffect)(()=>{p(null),h(!1),v(!1),b(!1),S(0),w(0)},[F]),(0,X.useEffect)(()=>{p(null),h(!1),ne(!1)},[A,o,a]),(0,X.useEffect)(()=>{if(!de||!he){E(null),D(!1);return}let e=!0;return D(!0),E(null),En(de).then(t=>{e&&(E(t),D(!1))},()=>{e&&(E({text:null,truncated:!1,error:u(`could_not_read_this_file`)}),D(!1))}),()=>{e=!1}},[de,he]),!e&&!l)return null;let Ee=()=>{n(320),r?.(320)},De=e=>{let n=ae.current?.getBoundingClientRect().width??t;oe.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Oe=e=>{let t=oe.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,ce.current(t.latest))})))},ke=e=>{let t=oe.current;oe.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,ce.current(t.latest)),t.moved&&O.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Ae=e=>{se.current={y:e.clientY,height:le,latest:le,applied:le,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},je=e=>{let t=se.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,k(t.latest))})))},Me=e=>{let t=se.current;se.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,k(t.latest)),t.moved&&Ti(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(Vs,{$open:i,children:[i&&(0,$.jsx)(Hs,{onPointerDown:De,onPointerMove:Oe,onPointerUp:ke,onDoubleClick:Ee,title:u(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(Us,{$open:i,ref:ae,style:{width:i?t:0},children:(0,$.jsxs)(Ws,{children:[(0,$.jsx)(ot,{size:56}),(0,$.jsx)(`span`,{children:l})]})})]});let Ne=()=>{let e=ie.current;if(!e)return;let t=Te.isPausing()?`play`:Jo(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(v(!1),Te.pause(e)):(t===`replay`&&(e.currentTime=0,w(0)),v(!0),Te.play(e,()=>{ie.current===e&&v(!1)}))};return(0,$.jsxs)(Vs,{$open:i,children:[i&&(0,$.jsx)(Hs,{onPointerDown:De,onPointerMove:Oe,onPointerUp:ke,onDoubleClick:Ee,title:u(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Us,{$open:i,ref:ae,style:{width:i?t:0},children:[(0,$.jsx)(Gs,{style:{height:le},children:N?F?m?_e?(0,$.jsx)(`img`,{alt:``,src:_e}):(0,$.jsx)(Xt,{size:64}):f===F?(0,$.jsx)(Ms,{path:de,poster:_e,videoAudio:o,videoAutoplay:s},F):(0,$.jsxs)(_s,{onPointerEnter:()=>b(!0),onPointerLeave:()=>b(!1),children:[(0,$.jsx)(`video`,{autoPlay:s,controls:!1,onClick:Ne,onDurationChange:e=>S(Ho(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Te.handleEnded(t),v(!1),w(Ho(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Te.handleEnded(e.currentTarget),v(!1),g?p(F):h(!0))},onLoadedMetadata:e=>{S(Ho(e.currentTarget.duration)),w(e.currentTarget.currentTime)},onPause:e=>{Te.handlePause(e.currentTarget),v(!1)},onPlay:e=>{Te.handlePlay(e.currentTarget),v(!0)},onSeeked:e=>{w(e.currentTarget.currentTime),v(!e.currentTarget.paused&&!Te.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||w(e.currentTarget.currentTime)},playsInline:!0,poster:_e??void 0,preload:`metadata`,ref:ie,src:F},F),(0,$.jsx)(vs,{$play:!0,$visible:!_,onClick:Ne,title:u(`play`),type:`button`,children:(0,$.jsx)(pn,{size:28})}),(0,$.jsxs)(ys,{$visible:y,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(bs,{children:[(0,$.jsx)(`span`,{children:hs(C)}),(0,$.jsx)(`span`,{children:hs(x)})]}),(0,$.jsxs)(xs,{children:[(0,$.jsx)(ue,{$fill:fe(C,0,x||0),"aria-label":u(`seek`),max:x||0,min:0,onChange:e=>{let t=ie.current;if(!t)return;let n=Go(Number(e.target.value),Ho(t.duration));t.currentTime=n,w(n)},step:.1,type:`range`,value:Math.min(C,x||0)}),(0,$.jsx)(ws,{muteLabel:u(`mute`),onToggleMute:we,onVolumeChange:Ce,unmuteLabel:u(`unmute`),volume:I,volumeLabel:u(`volume`)})]})]})]}):_e?(0,$.jsx)(`img`,{alt:``,src:_e}):(0,$.jsx)(Xt,{size:64}):pe?F?(0,$.jsx)(Ds,{autoplay:d,src:F}):(0,$.jsx)(Xt,{size:64}):me&&(ye??P)?(0,$.jsx)(Ks,{children:(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ye??P})}):ge&&be&&!te?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ne(!0),src:be}):ge?(0,$.jsx)(Xt,{size:64}):he?(0,$.jsx)(Js,{children:ee||!T?(0,$.jsx)(Xs,{children:u(`loading`)}):T.error?(0,$.jsx)(Xs,{children:T.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ys,{children:T.text}),T.truncated&&(0,$.jsx)(Xs,{children:u(`showing_the_first_256_kb`)})]})}):xe?(0,$.jsx)(`img`,{alt:``,height:Se,src:xe,width:Se}):e.isDirectory?(0,$.jsx)(ot,{size:Se}):(0,$.jsx)($r,{name:ti(e.name),size:Se})}),(0,$.jsx)(qs,{onDoubleClick:()=>{k(210),Ti(`yafm.preview.media.height`,210)},onPointerDown:Ae,onPointerMove:je,onPointerUp:Me,title:u(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Zs,{children:[(0,$.jsx)(Qs,{title:e.path,children:e.name}),c&&(0,$.jsx)($s,{children:c}),(0,$.jsx)(ec,{children:e.fields.map(e=>(0,$.jsxs)(tc,{children:[(0,$.jsx)(nc,{children:e.label}),(0,$.jsx)(rc,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(Na,{value:e.time})})]},e.label))})]})]})]})}function Bs(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var Vs=V.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Hs=V.div`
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
`,Us=V.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${Lt}
    /* Keep the vertical gap while closing so the card's top edge stays put; only the right gap
       follows the width collapse. */
    margin: 8px ${({$open:e})=>e?`8px`:`0`} 8px 0;
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1),
        margin-right 180ms cubic-bezier(0.22, 1, 0.36, 1),
        border-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Ws=V.div`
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
`,Gs=V.div`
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
`,Ks=V.div`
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
`,qs=V.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Js=V.div`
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
`,Ys=V.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Xs=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Zs=V.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Qs=V.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,$s=V.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,ec=V.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,tc=V.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,nc=V.span`
    color: var(--text-muted);
`,rc=V.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function ic({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=In(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&vi[e.icon]?(0,$.jsx)($.Fragment,{children:vi[e.icon](t)}):(0,$.jsx)(ot,{size:t})}var ac=`yafm.colors.saved`,oc=`yafm.colors.history`,sc=24,cc=16,lc=0,uc=new Set;function dc(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function fc(e,t){let n=Ei(e),r=new Set,i=[];for(let e of n??[]){let n=dc(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function pc(){return fc(ac,sc)}function mc(){return fc(oc,cc)}function hc(){lc+=1;for(let e of uc)e()}function gc(e){let t=dc(e);if(!t)return;let n=[t,...mc().filter(e=>e!==t)].slice(0,cc);bi(oc,n),hc()}function _c(e){let t=dc(e);if(!t)return;let n=[t,...pc().filter(e=>e!==t)].slice(0,sc);bi(ac,n),hc()}function vc(e){let t=dc(e);t&&(bi(ac,pc().filter(e=>e!==t)),hc())}function yc(e){return uc.add(e),()=>{uc.delete(e)}}function bc(){let e=(0,X.useSyncExternalStore)(yc,()=>lc);return(0,X.useMemo)(()=>({saved:pc(),history:mc()}),[e])}function xc(e){let t=dc(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Sc({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Cc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function wc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Tc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=H(),s=(0,X.useRef)(null),c=(0,X.useRef)(null),l=(0,X.useRef)(null),u=(0,X.useRef)(!1),d=(0,X.useRef)(!1),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(null),g=xc(e)??{r:0,g:0,b:0},[_,v]=(0,X.useState)(()=>Cc(g)),[y,b]=(0,X.useState)(e),{saved:x,history:S}=bc(),C=Sc(wc(_)),w=wc(_),[T,E]=(0,X.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),ee=(0,X.useRef)(C);ee.current=C;let D=(0,X.useCallback)(()=>{p(!1),d.current&&=(gc(ee.current),!1)},[]),te=e=>{v(e);let n=Sc(wc(e));b(n),d.current=!0,t(n)},ne=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||te(Cc({...w,[e]:n}))},re=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,X.useEffect)(()=>{if(f)return;let t=xc(e);t&&(v(Cc(t)),b(e))},[e,f]),(0,X.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,X.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,X.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||D()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),D())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,D),window.addEventListener(`resize`,D),document.addEventListener(`scroll`,D,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,D),window.removeEventListener(`resize`,D),document.removeEventListener(`scroll`,D,!0)}},[f,D]);let ie=()=>{if(n)return;if(f){D();return}let t=xc(e);t&&(v(Cc(t)),b(e)),p(!0)},ae=(0,X.useRef)(0),oe=(0,X.useRef)(null),se=(0,X.useRef)(te);se.current=te;let ce=(e,t,n)=>{let r=l.current?.getBoundingClientRect();if(!r)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(t-r.top)/r.height));se.current({h:n,s:i,v:a})},O=e=>{oe.current={x:e.clientX,y:e.clientY,h:_.h},ae.current===0&&(ae.current=requestAnimationFrame(()=>{ae.current=0;let e=oe.current;oe.current=null,e&&ce(e.x,e.y,e.h)}))},le=()=>{ae.current!==0&&(cancelAnimationFrame(ae.current),ae.current=0);let e=oe.current;oe.current=null,e&&ce(e.x,e.y,e.h)};(0,X.useEffect)(()=>()=>{ae.current!==0&&cancelAnimationFrame(ae.current),ae.current=0,oe.current=null},[]);let k=e=>{let n=xc(e);n&&(v(Cc(n)),b(e),ee.current=e,d.current=!1,t(e),gc(e),p(!1))},A=dc(e)??C;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ec,{$variant:a,"aria-label":i??r,disabled:n,onClick:ie,ref:s,title:r,type:`button`,children:(0,$.jsx)(Dc,{$color:A})}),f&&m&&(0,$a.createPortal)((0,$.jsxs)(Oc,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(kc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,O(e)},onPointerMove:e=>{u.current&&O(e)},onPointerUp:e=>{u.current=!1,le(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},onPointerCancel:e=>{u.current=!1,le(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)(Ac,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:A}})}),(0,$.jsx)(jc,{$fill:fe(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>te({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(Mc,{children:[(0,$.jsx)(Nc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=dc(n),i=r?xc(r):null;i&&(v(Cc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,$.jsx)(Rc,{onClick:()=>_c(C),title:o(`save_color`),type:`button`,children:(0,$.jsx)(ht,{size:11})})]}),(0,$.jsx)(Pc,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(Fc,{children:[(0,$.jsx)(Ic,{children:e.toUpperCase()}),(0,$.jsx)(Lc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>re(e),onChange:t=>ne(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,$.jsxs)(zc,{children:[(0,$.jsx)(Bc,{children:o(`saved_colors`)}),(0,$.jsx)(Vc,{children:x.map(e=>(0,$.jsxs)(Hc,{children:[(0,$.jsx)(Uc,{$color:e,onClick:()=>k(e),title:e,type:`button`}),(0,$.jsx)(Wc,{onClick:t=>{t.stopPropagation(),vc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(tt,{size:8})})]},e))})]}),S.length>0&&(0,$.jsxs)(zc,{children:[(0,$.jsx)(Bc,{children:o(`color_history`)}),(0,$.jsx)(Vc,{children:S.map(e=>(0,$.jsx)(Uc,{$color:e,onClick:()=>k(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Ec=V.button`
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
`,Dc=V.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Oc=V.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Zt}
    ${an}
`,kc=V.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Ac=V.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,jc=V(ue)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,Mc=V.div`
    display: flex;
    gap: 5px;
`,Nc=V(M)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Pc=V.div`
    display: flex;
    gap: 5px;
`,Fc=V.label`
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
`,Ic=V.span`
    color: var(--text-muted);
    font-size: 9px;
`,Lc=V.input`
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
`,Rc=V.button`    display: grid;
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
`,zc=V.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Bc=V.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Vc=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Hc=V.div`
    position: relative;
`,Uc=V.button`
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
`,Wc=V.button`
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

    ${Hc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Gc=`#64748b`;function Kc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function qc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=H(),[c,l]=(0,X.useState)(``),[u,d]=(0,X.useState)(`#2dd4bf`),f=(0,X.useRef)(null);je(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,$a.createPortal)((0,$.jsxs)(Jc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(Yc,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(Xc,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(tt,{size:11})})]}),(0,$.jsxs)(Zc,{children:[p.length===0&&(0,$.jsx)(el,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)(Qc,{children:[(0,$.jsx)(Tc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)($c,{$color:t,$ink:Kc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)(Qe,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(tl,{children:[(0,$.jsx)(Tc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)(nl,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(rl,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Jc=V.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${an}
`,Yc=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Xc=V.button`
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
`,Zc=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Qc=V.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,$c=V.button`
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
`,el=V.span`
    font-size: 11px;
    color: var(--text-muted);
`,tl=V.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,nl=V(M)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,rl=V.button`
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
`;function il({path:e,name:t,isDirectory:n,size:r=18}){let i=rr(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(ot,{size:r}):(0,$.jsx)($r,{name:ti(t),size:r})}var al=`application/x-yafm-paths`,ol=[al,`text/uri-list`];function sl(e){return e?.types.some(e=>ol.includes(e.toLowerCase()))??!1}function cl(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(al);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(ul).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var ll=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function ul(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return ll?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function dl(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function fl(e,t,n=!0){e.dataTransfer.setData(al,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(dl).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function pl({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:i,currentDirectory:a,onPosition:o,onPositionCommit:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=H(),[h,g]=(0,X.useState)(()=>new Set),[_,v]=(0,X.useState)(!1),y=(0,X.useRef)(null),b=(0,X.useRef)(0),x=(0,X.useRef)(null),S=(0,X.useMemo)(()=>e.filter(e=>h.has(e.path)),[e,h]),C=(0,X.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),w=(0,X.useRef)(null);if((0,X.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=w.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&sl(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=cl(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,c]),(0,X.useEffect)(()=>()=>{b.current!==0&&cancelAnimationFrame(b.current),b.current=0,x.current=null},[]),!r)return null;let T=new Set([...e,...t].map(e=>e.path)),E=T.size>0&&[...T].every(e=>h.has(e)),ee=T.size,D=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},te=()=>{g(E?new Set:T)},ne=e=>{y.current={x:e.clientX,y:e.clientY,left:i.x,top:i.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},re=e=>{let t=y.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));x.current={x:n,y:r},b.current===0&&(b.current=requestAnimationFrame(()=>{b.current=0,x.current&&o(x.current)}))},ie=e=>{if(y.current){if(y.current=null,b.current!==0&&(cancelAnimationFrame(b.current),b.current=0),x.current){let e=x.current;x.current=null,o(e),s?.(e)}v(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},ae=()=>{let e=S.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},oe=()=>{let e=S.map(e=>e.path);e.length!==0&&f(e)},se=()=>{let e=new Map;for(let t of S)e.set(t.path,!0);for(let t of C)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,a,!0),r.length>0&&p(r,a,!1),g(new Set)},ce=(e,t)=>{let n=h.has(e.path);return(0,$.jsxs)(wl,{$checked:n,draggable:!0,onClick:()=>D(e.path),onDragStart:r=>{fl(r,n&&h.size>0?[...new Set([...S,...C].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,$.jsx)(Tl,{$checked:n,onClick:t=>{t.stopPropagation(),D(e.path)},type:`button`,children:n&&(0,$.jsx)(Qe,{size:8})}),(0,$.jsx)(il,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,$.jsxs)(El,{children:[(0,$.jsx)(Dl,{children:e.name}),(0,$.jsx)(Ol,{children:k(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},O=e=>{sl(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(ml,{$dragging:_,"data-tray":`true`,ref:w,style:{left:i.x,top:i.y},onDragEnter:O,onDragOver:O,onDrop:e=>{let{paths:t}=cl(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,$.jsxs)(hl,{onPointerDown:ne,onPointerMove:re,onPointerUp:ie,children:[(0,$.jsxs)(gl,{children:[(0,$.jsx)(Yt,{size:12}),m(`tray`),(0,$.jsx)(he,{filled:!0,padding:`0 5px`,tone:`count`,children:ee})]}),(0,$.jsxs)(_l,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(vl,{onClick:te,title:m(E?`select_none`:`select_all`),type:`button`,children:m(E?`none`:`all`)}),(0,$.jsx)(vl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,$.jsx)(yl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]})]}),(0,$.jsxs)(bl,{children:[(0,$.jsxs)(Sl,{children:[m(`in_this_app`),(0,$.jsx)(he,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,$.jsx)(xl,{children:m(`drag_files_or_folders_here`)}),e.map(e=>ce(e,!0)),t.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Sl,{$clipboard:!0,children:[m(`clipboard`),(0,$.jsx)(he,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,$.jsx)(Cl,{children:m(`cut`)})]}),t.map(e=>ce(e,n))]})]}),(0,$.jsxs)(kl,{children:[(0,$.jsx)(Al,{$plain:!0,disabled:S.length===0,onClick:oe,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,$.jsx)(Al,{disabled:h.size===0||!a,onClick:se,type:`button`,children:m(`move_here`)}),(0,$.jsx)(Al,{$danger:!0,disabled:S.length===0,onClick:ae,type:`button`,children:m(`remove`)})]})]})}var ml=V.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Zt}
    ${an}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,hl=V.div`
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
`,gl=V.span`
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
`,_l=V.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,vl=V.button`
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
`,yl=V.button`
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
`,bl=V.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,xl=V.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Sl=V.div`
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
`,Cl=V.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,wl=V.div`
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
`,Tl=V.button`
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
`,El=V.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Dl=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ol=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kl=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Al=V.button`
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
`,jl=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Ml(e,t){return Ci(e,t)}function Nl(e,t){return!!e&&(t===`modified`||t===`created`)}function Pl(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function Fl(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:jl.compare(String(t),String(r));return i?-a:a}function Il(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function Ll(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function Rl(e){return{labels:e.labels,fields:Ll(e)}}function zl(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function Bl(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!Ml(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(Nl(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=Pl(t,o,n.sort));s.sort((t,r)=>Fl(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function Vl(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!Ml(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(Nl(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=Pl(t,r,i.sort)}for(let e of l)d[e]=Pl(t,e,i.sort);l.sort((e,t)=>Fl(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];Fl(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function Hl(e,t){return e.isDirectory?Ta(t,e.fullPath,e.name):e.name}function Ul(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return Wl(a,e,0,e.length,t,n,r,i),a}function Wl(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?Ta(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Da(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function Gl(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=Hl(e[r],t);return n}function Kl(e,t,n,r,i){for(let a=n;a<r;a++)e.push(Hl(t[a],i))}var ql=null,Jl=!1,Yl=1,Xl=new Map;function Zl(){return!Jl&&typeof Worker<`u`}function Ql(){Jl=!0;let e=ql;if(ql=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Xl.values()];Xl.clear();for(let e of t)e.onFailed()}function $l(){if(ql)return ql;if(Jl||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-CR0E55-Z.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Xl.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Xl.delete(t.client),n.onFailed()))},e.onerror=()=>Ql(),e.onmessageerror=()=>Ql(),ql=e,e}catch{return Jl=!0,null}}function eu(e,t){if(!$l())return null;let n=Yl++;Xl.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{ql?.postMessage(e)}catch{Ql()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Xl.delete(n),ql)){let e={type:`dispose`,client:n};try{ql.postMessage(e)}catch{}}}}}var tu=200,nu=3e3,ru=new Set,iu={},au=`yafm.columnWidths`,ou=64,su=720,cu=160;function lu({listing:e,loading:n,error:r,find:i=xi,view:o,showImages:s,imageStripHeight:c=190,onImageStripHeight:l,onSort:u,onSetTags:f,onOpen:p,onOpenFile:m,onSelectEntry:h,onOpenExternally:_,showCheckboxes:v=!0,openOnSingleClick:y=!1,shortcuts:b=si(),enableShortcuts:x=!0,refreshToken:C=0,onRefresh:w,onRename:ee,onClipboardChanged:D,cutPaths:te=ru,onTransfer:re,onAddToTray:ie,platform:ae,onAddFavorite:oe,onRemoveFavorite:se,favoritePaths:O,onExtractArchive:le,onOpenAsArchive:k,onAddToStartMenu:A,onPaste:ue,confirmDelete:de=!1,previewVideoAudio:M=!1,previewVideoAutoplay:N=!0,showDetails:fe=!0,onPreviewInfo:pe,onActivate:me,groupOf:he,onGridScroll:_e,gridFooter:ve,allowBackgroundMenu:P=!0,readOnly:ye=!1,onSelectionChange:F,onSelectionCountChange:be,selectionMenuRequest:xe,selectionMenuId:Se,singleSelect:I=!1,pendingRename:Ce=null,pendingRenameToken:De=0,selectMatchesToken:Oe=0,selectRequest:ke=null,onLoadMore:Ae,onLoadRest:je,onEnsureComplete:Me,busyPaths:Ne=iu}){let L=H(),Pe=Ca(),Fe=(0,X.useRef)(null),Ie=(0,X.useRef)(null),Le=(0,X.useRef)(null),Re=(0,X.useRef)(0),ze=(0,X.useRef)(null),Be=(0,X.useRef)(null),Ve=(0,X.useRef)(0),Ge=(0,X.useRef)(null),[R,qe]=(0,X.useState)({top:0,height:640}),z=(0,X.useRef)(null),Je=(0,X.useRef)(!1),Ye=(0,X.useRef)(!1),Xe=(0,X.useRef)(null),Ze=(0,X.useRef)(null),[$e,B]=(0,X.useState)(null),et=We(c,l),[tt,nt]=(0,X.useState)(tu),[rt,it]=(0,X.useState)(()=>new Set),[at,ot]=(0,X.useState)(()=>Ei(au)??{}),st=(0,X.useRef)(rt),ct=(0,X.useRef)([]);st.current=rt,(0,X.useEffect)(()=>F?.([...rt]),[rt,F]),(0,X.useEffect)(()=>be?.(rt.size),[rt,be]),(0,X.useEffect)(()=>{let e=xe;if(!e||e.token===dt.current)return;dt.current=e.token;let t=[...st.current].filter(e=>!ba(Ne,e));t.length!==0&&(ut({x:e.x,y:e.y,paths:t,background:!1}),Lr().then(Dt,()=>Dt(!1)))},[Ne,xe]);let[lt,ut]=(0,X.useState)(null),dt=(0,X.useRef)(0),[ft,pt]=(0,X.useState)(null),[mt,ht]=(0,X.useState)(null),[gt,_t]=(0,X.useState)(null),[vt,yt]=(0,X.useState)(null),bt=(0,X.useRef)(vt);bt.current=vt;let xt=(0,X.useRef)(0),V=(0,X.useRef)(me);V.current=me;let[St,Ct]=(0,X.useState)(()=>{let e=Si(`yafm.preview.width`,320);return e>=220?e:320}),wt=(0,X.useCallback)(e=>{Ct(e)},[]),Tt=(0,X.useCallback)(e=>{Ti(`yafm.preview.width`,e)},[]),[Et,Dt]=(0,X.useState)(!1),Ot=(0,X.useCallback)((e,t)=>{let n=[...st.current];n.length!==0&&(ut({x:e,y:t,paths:n,background:!1}),Lr().then(Dt,()=>Dt(!1)))},[]);(0,X.useEffect)(()=>{if(Se)return ji(Se,rt.size>0?Ot:null),()=>ji(Se,null)},[Se,rt,Ot]),(0,X.useEffect)(()=>{it(new Set),yt(null),ut(null),z.current=null},[e?.path]),(0,X.useEffect)(()=>{it(new Set),yt(null),z.current=null},[C]);let kt=i.query.length>0,At=(0,X.useMemo)(()=>ge.filter(e=>o.columns?.includes(e.id)),[o.columns]),jt=o.columns?.includes(`linkTarget`)??!1,Mt=(0,X.useCallback)(e=>Math.min(su,Math.max(ou,at[e.id]??e.width)),[at]),Nt=(0,X.useMemo)(()=>`minmax(160px, 1fr) ${At.map(e=>`${Mt(e)}px`).join(` `)}`.trim(),[At,Mt]),Pt=(0,X.useRef)(null),Ft=(0,X.useRef)(null),It=()=>Math.floor(Ft.current?.getBoundingClientRect().width??cu),Lt=e=>{let t=At[0];t&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:t.id,start:Mt(t)},startX:e.clientX,nameStart:It()})},Rt=(e,t)=>{let n=At[t],r=At[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:n.id,start:Mt(n)},right:{id:r.id,start:Mt(r)},startX:e.clientX,nameStart:0})},zt=e=>ot(t=>{let n={...t};return delete n[e],bi(au,n),n});(0,X.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Pt.current;if(!n)return;let r=t-n.startX;ot(e=>{if(!n.right){let t=Math.max(0,n.nameStart-cu),i=Math.min(Math.min(su,n.left.start+t),Math.max(ou,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(su,Math.max(ou,n.left.start+r)),a=Math.min(Math.min(su,t-ou),Math.max(Math.max(ou,t-su),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Pt.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Pt.current&&(e!==0&&(cancelAnimationFrame(e),n()),Pt.current=null,ot(e=>(bi(au,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,X.useEffect)(()=>{let e=()=>ot(()=>(bi(au,{}),{}));return window.addEventListener(Ke,e),()=>window.removeEventListener(Ke,e)},[]);let Bt=(0,X.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Vt=i?.mode??`dim`,Ht=(0,X.useDeferredValue)(Bt),Ut=(0,X.useMemo)(()=>({searching:kt,query:Ht,mode:Vt,sort:o.sort,descending:o.sortDescending,ordered:e?.ordered??!1}),[kt,Ht,Vt,o.sort,o.sortDescending,e?.ordered]),Wt=(0,X.useMemo)(()=>Il(Ut),[Ut]),[Gt,Kt]=(0,X.useState)(!1),[qt,Jt]=(0,X.useState)(null),U=(0,X.useRef)(null),Yt=(0,X.useRef)(0),Xt=(0,X.useRef)(``),Zt=(0,X.useRef)(null),Qt=(0,X.useRef)(0),$t=(0,X.useRef)(null),en=(e?.entries.length??0)>8e3&&!Gt&&Zl(),W=(0,X.useMemo)(()=>{if(!e)return null;let t=o.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,Pe,L],r=$t.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),a=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&a&&(!t||r.types))return e.entries.length>r.entries.length&&Wl(r.data,e.entries,r.entries.length,e.entries.length,e,Pe,L,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let s=t||(r?.types??!1),c=Ul(e.entries,e,Pe,L,s),l=++Qt.current;return $t.current={shape:n,entries:e.entries,data:c,generation:l,types:s},{data:c,generation:l,count:e.entries.length,types:s}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,o.sort===`type`,Pe,L]),tn=(0,X.useRef)(W);tn.current=W,(0,X.useEffect)(()=>{if(!en||U.current)return;let e=eu(e=>{e.generation===tn.current?.generation&&e.request===Yt.current&&Jt({...e,specKey:Xt.current})},()=>Kt(!0));e?(U.current=e,Zt.current=null,Jt(null)):Kt(!0)},[en]),(0,X.useEffect)(()=>{let e=U.current;if(!en||!e||!W)return;let t=Zt.current;!t||t.generation!==W.generation?(e.snapshot(W.generation,Rl(W.data)),Zt.current={generation:W.generation,length:W.count}):t.length<W.count?(e.append(W.generation,zl(W.data,t.length,W.count)),Zt.current={generation:W.generation,length:W.count}):t.length>W.count&&(e.snapshot(W.generation,Rl(W.data)),Zt.current={generation:W.generation,length:W.count})},[en,W?.generation,W?.count]),(0,X.useEffect)(()=>{let e=U.current;if(!en||!e||!W)return;let t=++Yt.current;Xt.current=Wt,e.query(W.generation,t,Ut)},[en,W?.generation,W?.count,Ut,Wt]),(0,X.useEffect)(()=>()=>{U.current?.dispose(),U.current=null,Zt.current=null},[]);let nn=(0,X.useRef)(null),rn=(0,X.useMemo)(()=>{if(!W||en)return null;let e=nn.current,t=W.data;if(e&&e.generation===W.generation&&e.specKey===Wt&&e.matched.length<=W.count){if(e.matched.length<W.count){let n=Vl(t.labels,t,e,e.matched.length,Ut);return nn.current={generation:W.generation,specKey:Wt,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=Bl(t.labels,t,Ut);return nn.current={generation:W.generation,specKey:Wt,order:n.order,matched:n.matched},n},[W,en,Ut,Wt]),an=en&&!(qt&&W&&qt.generation===W.generation&&qt.specKey===Wt&&qt.matched.length===W.count),on=(0,X.useRef)(null),sn=(0,X.useRef)(!1),G=(0,X.useMemo)(()=>{if(!e||!W)return sn.current=!1,[];let t=qt,n=en&&t!==null&&t.generation===W.generation&&t.specKey===Wt&&t.matched.length===W.count;if(en&&!n){let t=on.current,n=t!==null&&t.path===e.path&&t.entries.length<=e.entries.length&&(t.entries===e.entries||t.entries.length===0||t.entries[0]===e.entries[0]&&t.entries[t.entries.length-1]===e.entries[t.entries.length-1]);return sn.current=!n,n&&t?t.rows:[]}let r=en?t===null?null:{order:t.order,matched:t.matched}:rn;if(!r)return sn.current=!1,[];sn.current=!1;let i=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,a=e.repositories?new Set(e.repositories):null,o=[e.path,e.signature,e.tags,e.git,e.repositories,Pe,te,Ut.searching,Ut.query],s=(t,n)=>{let o=t.isDirectory?wa(Pe,t.fullPath):void 0,s=o?.name||t.name;return{entry:t,place:o,label:s,ranges:Ut.searching&&r.matched[n]===1?ki(s,Ut.query):null,tags:e.tags[t.name]??[],git:i?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(a?.has(t.name)??!1),cut:te.has(t.fullPath)}},c=on.current,l=c!==null&&o.length===c.shape.length&&o.every((e,t)=>e===c.shape[t]),u=c!==null&&l&&c.entries.length<=e.entries.length&&(c.entries.length===0||c.entries[0]===e.entries[0]&&c.entries[c.entries.length-1]===e.entries[c.entries.length-1]),d=c&&u?c.byIndex:Array(e.entries.length),f=Array(r.order.length);for(let t=0;t<r.order.length;t++){let n=r.order[t],i=d[n];i||(i=s(e.entries[n],n),d[n]=i),f[t]=i}return on.current={shape:o,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,Pe,te,Ut,Wt,W,en,qt,rn]),cn=sn.current,ln=n&&!e||cn;ct.current=G,(0,X.useEffect)(()=>{Oe!==0&&it(new Set(ct.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Oe]);let un=Math.max(40,o.iconSize+20),dn=(Ae!==void 0||je!==void 0)&&!kt?Math.max(G.length,e?.total??0):G.length,fn=Math.min(Math.max(0,Math.floor(R.top/un)-4),dn),pn=Math.min(dn,fn+Math.ceil(R.height/un)+10),mn=Math.min(pn,G.length),hn=(0,X.useMemo)(()=>G.slice(Math.min(fn,G.length),mn),[G,fn,mn]),gn=Math.max(0,pn-Math.max(fn,G.length));(0,X.useEffect)(()=>{an||G.length===0||dn<=G.length||(fn>=G.length?je?je():Ae?.():pn>=G.length&&Ae?.())},[Ae,je,G.length,dn,fn,pn,an]),(0,X.useEffect)(()=>{let e=Be.current;if(!e||o.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),qe({top:0,height:e.clientHeight});let t=()=>qe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[o.mode]),(0,X.useEffect)(()=>{qe(e=>({...e,top:0})),Be.current&&Be.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{if(i.currentPath){if(o.mode===`list`){let e=G.findIndex(e=>e.entry.fullPath===i.currentPath),t=Be.current;if(e<0||!t)return;let n=e*un;(n<t.scrollTop||n+un>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Fe.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,o.mode,G,un]);let[_n,vn]=(0,X.useState)({section:0,line:0}),[yn,bn]=(0,X.useState)({columns:0,header:44,gap:10,margin:22}),xn=(0,X.useRef)(null),Sn=o.mode===`grid`,Cn=(0,X.useMemo)(()=>{if(!Sn)return[];if(!he)return Pi(G,Ii,e=>e.entry);let e=[];for(let t of G){let n=he(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[G,Sn,he]);(0,X.useLayoutEffect)(()=>{let e=Xe.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:yn.margin;bn(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,wn]=(0,X.useState)(0);(0,X.useEffect)(()=>{let e=Xe.current;if(!e||o.mode!==`grid`)return;let t=new ResizeObserver(()=>wn(e=>e+1));return t.observe(e),()=>t.disconnect()},[o.mode]);let Tn=(0,X.useMemo)(()=>{let e=o.gridSize,t=Math.max(1,yn.columns),{header:n,gap:r,margin:i}=yn,a=0;return{items:Cn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===Cn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[Cn,yn,o.gridSize]),En=(0,X.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Tn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(_n.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(_n.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Tn,_n]),Dn=(0,X.useRef)(null);(0,X.useLayoutEffect)(()=>{let e=Xe.current,t=xn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Tu(Tn,Math.max(0,r-e.clientHeight/2));vn(e=>e.section===i.section&&e.line===i.line?e:i)},[Tn.columns,Tn.tile,Tn.header,Tn.gap,Tn.margin]),(0,X.useLayoutEffect)(()=>{let e=Dn.current,t=Xe.current,n=xn.current;if(Dn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[_n]);let On=(0,X.useRef)(0),kn=(0,X.useCallback)(e=>{On.current===0&&(On.current=requestAnimationFrame(()=>{On.current=0;let t=xn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=En;if(r<a-2||r+i*1.5>a+o){let e=Tu(Tn,Math.max(0,r-i));vn(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Ae?.()}))},[Tn,En,Ae]);(0,X.useEffect)(()=>()=>{Ve.current!==0&&cancelAnimationFrame(Ve.current),On.current!==0&&cancelAnimationFrame(On.current)},[]);let An=(0,X.useCallback)(e=>{for(let t=0;t<Tn.items.length;t++){let n=Tn.items[t].section.items.findIndex(t=>j(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Tn.columns),i=Tn.items[t].start+(r>0?Tn.header+r*(Tn.tile+Tn.gap):0);return Dn.current={top:i},vn({section:t,line:r}),!0}return!1},[Tn]),jn=(0,X.useCallback)(e=>{let t=e.filter(e=>G.some(t=>j(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=G.findIndex(e=>j(e.entry.fullPath,n));return it(new Set(t)),z.current=n,o.mode===`list`&&Be.current&&r>=0?Be.current.scrollTo({top:Math.max(0,r*un-Be.current.clientHeight/2),behavior:`instant`}):An(n),!0},[G,un,o.mode,An]);(0,X.useEffect)(()=>{let e=Ie.current;e&&e.length!==0&&jn(e)&&(Ie.current=null)},[jn]);let Mn=(0,X.useRef)(0);(0,X.useEffect)(()=>{ke&&j(ke.directory,e?.path??``)&&ke.token!==Mn.current&&jn(ke.paths)&&(Mn.current=ke.token)},[ke,e?.path,jn]),(0,X.useEffect)(()=>{Dn.current=null,vn({section:0,line:0}),Xe.current&&Xe.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{_n.section<Cn.length||(Dn.current=null,vn({section:0,line:0}),Xe.current&&Xe.current.scrollTo({top:0,behavior:`instant`}))},[Cn.length,_n.section]),(0,X.useEffect)(()=>{i.currentPath&&o.mode===`grid`&&An(i.currentPath)},[i.currentPath,An,o.mode]);let Nn=(0,X.useMemo)(()=>s?G.filter(e=>!e.entry.isDirectory&&Mi(e.entry.name)):[],[G,s]),Pn=Nn.length,Fn=(0,X.useMemo)(()=>Nn.map(e=>e.entry.fullPath),[Nn]),In=(0,X.useMemo)(()=>Nn.slice(0,tt),[Nn,tt]),Ln=(0,X.useMemo)(()=>s?Pi(In,Ni,e=>e.entry):[],[In,s]),Rn=(0,X.useMemo)(()=>Ln.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Ln]),zn=Fn.filter(e=>rt.has(e)).length,Bn=Fn.length>0&&zn===Fn.length,Vn=zn>0&&!Bn;(0,X.useEffect)(()=>{nt(tu),Le.current=null,window.clearTimeout(Re.current)},[e?.path]),(0,X.useEffect)(()=>{s&&o.mode===`list`||(Je.current=!1)},[s,o.mode]);let Hn=(0,X.useMemo)(()=>G.map(e=>e.entry.fullPath),[G]),Un=(0,X.useMemo)(()=>Sn?Cn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Hn,[Hn,Sn,Cn]),Wn=G.length>0&&rt.size>=G.length,Gn=rt.size>0&&!Wn,Kn=!Me||kt||(e?.entries.length??0)>=(e?.total??0),qn=e=>{if(I)return;if(!Kn){Le.current=e,Me?.(),window.clearTimeout(Re.current),Re.current=window.setTimeout(()=>{Le.current&&(Le.current=null,it(new Set(ct.current.map(e=>e.entry.fullPath))))},nu);return}let t=e===`rows`?Hn:Fn;window.clearTimeout(Re.current),Le.current=null,it(new Set(t)),z.current=t[0]??null};(0,X.useEffect)(()=>{let e=Le.current;if(!e||!Kn)return;window.clearTimeout(Re.current),Le.current=null;let t=e===`rows`?G.map(e=>e.entry.fullPath):Fn;it(new Set(t)),z.current=t[0]??null},[Fn,G,Kn]);let Jn=()=>{I||(Wn?tr():qn(`rows`))},Yn=(0,X.useCallback)((e,t)=>{I||e.length===0||(it(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(z.current=e[0]??null))},[I]),Xn=e?.path??``,Zn=(0,X.useCallback)((e,t)=>{if(I){z.current=t,it(new Set([t]));return}let n=e.ctrlKey||e.metaKey;it(r=>{if(e.shiftKey&&z.current!==null){let e=Hn.indexOf(z.current),i=Hn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Hn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),z.current=t,e}return z.current=t,new Set([t])})},[Hn,I]),Qn=(0,X.useCallback)((e,t)=>{Ye.current=!1,Zn(e,t)},[Zn]),$n=(0,X.useCallback)((e,t)=>{Ye.current=!0,Zn(e,t)},[Zn]),er=(0,X.useCallback)(e=>{I?(z.current=e,it(new Set([e]))):(z.current=e,it(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[I]),tr=(0,X.useCallback)(()=>{z.current=null,Ye.current=!1,Le.current=null,window.clearTimeout(Re.current),it(new Set)},[]);(0,X.useEffect)(()=>{if(De===0||!Ce||xt.current===De||!e?.entries.some(e=>e.fullPath===Ce))return;xt.current=De,z.current=Ce,it(new Set([Ce])),yt({path:Ce,value:Ue(Ce)});let t=G.findIndex(e=>e.entry.fullPath===Ce),n=Be.current;if(!(t<0||!n)){if(o.mode===`list`){let e=t*un;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Ce)}"]`)?.scrollIntoView({block:`nearest`})})}},[Be,e,Ce,De,un,G,o.mode]),(0,X.useEffect)(()=>{if(!vt)return;let e=G.findIndex(e=>e.entry.fullPath===vt.path),t=Be.current;if(!(e<0||!t)){if(o.mode===`list`){let n=e*un;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(vt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Be,vt,un,G,o.mode]);let nr=(0,X.useCallback)(()=>ut(null),[]),rr=(0,X.useCallback)((e,t)=>{ba(Ne,e.fullPath)||(e.isDirectory?p(e.fullPath,ci(t)):m?.(e.fullPath,ci(t)))},[Ne,p,m]),ir=(0,X.useCallback)((e,t,n)=>{ba(Ne,e.fullPath)||B({entry:e,x:t,y:n})},[Ne]),ar=(0,X.useRef)(null),or=(0,X.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=rt.has(n)?[...rt]:[n];r.some(e=>ba(Ne,e))?e.preventDefault():fl(e,r)},[Ne,rt]),sr=(0,X.useCallback)(e=>{if(!sl(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);ar.current=t?.dataset.directory===`true`?t.dataset.path??Xn:Xn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Xn]),cr=(0,X.useCallback)(e=>{if(ye)return;let{paths:t,move:n}=cl(e),r=ar.current??Xn;ar.current=null,t.length!==0&&re&&(e.preventDefault(),re(t,r,!e.ctrlKey&&n))},[Xn,re,ye]),ur=(0,X.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),ye||ba(Ne,t??Xn)||!t&&!P||t&&ba(Ne,t))return;let n=st.current;t&&!n.has(t)&&it(new Set([t])),t&&(z.current=t);let r=t?n.has(t)?[...n]:[t]:[];ut({x:e.clientX,y:e.clientY,paths:r,background:!t}),Lr().then(Dt,()=>Dt(!1))},[P,Ne,Xn]),dr=(0,X.useCallback)(()=>w?.(),[w]),fr=(e,t)=>{z.current=e,it(new Set([e])),t&&yt({path:e,value:Ue(e)}),dr()},mr=ft&&(0,$.jsx)(oo,{initialDirectory:Xn,initialName:ft.name,onCancel:()=>pt(null),onCompress:async e=>{let t=await zr(ft.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Nr(t.error??L(`could_not_create_the_archive`)),!1):(fr(t.path,!1),!0)}}),hr=mt&&(0,$.jsx)(So,{confirmLabel:L(`git_commit`),initial:``,onCancel:()=>ht(null),onConfirm:e=>{let t=mt;ht(null),Ba(Xn,e,t).then(e=>{e.ok?dr():Nr(e.message??L(`git_operation_failed`))})},title:L(`git_commit_message`)}),gr=async(e,t=!1)=>{let n=e.filter(e=>!ba(Ne,e));if(n.length===0)return;let r=t;if(e.some(S)){let t=[];for(let n of e)if(!S(n))t.push(n);else{if(ct.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Nr(L(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await mi(n))}catch(e){Nr(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Or(n,r)&&(Dt(!0),D?.())},vr=async e=>{if(!e||ba(Ne,e))return;let t=await Ur(e);t.cancelled||(t.ok?(Ie.current=t.created,dr(),ue?.()):Nr(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},yr=async(e,t=!1)=>{if(!Xn)return;let n=e===null?await Dr(Xn,t):await Gr(Xn,e);!n.ok||n.path===null?Nr(n.error??L(`could_not_create_the_item`)):(z.current=n.path,it(new Set([n.path])),yt({path:n.path,value:Ue(n.path)}),dr())},br=e=>{ba(Ne,e.fullPath)||(it(new Set([e.fullPath])),z.current=e.fullPath,yt({path:e.fullPath,value:e.name}))},xr=(0,X.useCallback)(e=>yt(t=>t&&{...t,value:e}),[]),Sr=(0,X.useCallback)(()=>yt(null),[]),Cr=(0,X.useCallback)(async()=>{let e=bt.current;if(yt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=ct.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||ba(Ne,e.path))return;let r=await pr(e.path,t);r.ok?(tr(),r.path&&ee?.(e.path,r.path),dr(),window.setTimeout(()=>dr(),250)):Nr(r.error??L(`could_not_rename_the_entry`))},[Ne,tr,ee,dr,L]),wr=async(e,t=!1)=>{let n=e.filter(e=>!ba(Ne,e));if(n.length===0||(t||de)&&!await Tr(n,t))return;let r=t,i=await kr(n,r);if(!i.ok&&i.needsPermanent){if(!await Tr(n,!0))return;r=!0,i=await kr(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Er(n,r,i.running??[],!1))return;i=await kr(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Er(n,r,i.running??[],!0);else if(i.ok)tr(),dr();else{if(i.cancelled){dr();return}Nr(i.error??L(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Tr=(0,X.useCallback)((e,t)=>new Promise(n=>_t({paths:e,permanent:t,resolve:n})),[]),Er=(0,X.useCallback)((e,t,n,r)=>new Promise(i=>_t({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Ar=(0,X.useCallback)(e=>{_t(t=>(t?.resolve(e),null))},[]),jr=(0,X.useCallback)(()=>Ye.current&&Ze.current!==null,[]),Mr=(0,X.useCallback)(()=>jr()?Rn:Un,[jr,Rn,Un]),Pr=(0,X.useCallback)(e=>{let t=jr(),n=t?Ze.current:o.mode===`grid`?Xe.current:Be.current;if(!n||!t&&o.mode===`list`&&(e===`left`||e===`right`))return;let r=Mr();if(r.length===0)return;let i=z.current&&r.includes(z.current)?z.current:rt.size===1?[...rt][0]:null,a=[...n.querySelectorAll(`[data-path]`)],s=i?a.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:du(a,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(it(new Set([u])),z.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Mr,rt,jr,o.mode]);(0,X.useEffect)(()=>{if(!x||lt)return;let e=e=>{if(oi(e.target))return;V.current?.();let t=qr(e),n=[...rt],r=n.length===1?G.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Pr(t.slice(5));else if(t===`home`||t===`end`){let n=Mr();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];it(new Set([r])),z.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else Y(b,`copy`,t)&&i(()=>{n.length>0&&gr(n)}),!ye&&Y(b,`duplicate`,t)&&i(()=>{n.length!==0&&Xn&&_r(n,Xn,!1).then(e=>{e.ok&&(e.created.length>0&&it(new Set(e.created)),dr())})}),Y(b,`cut`,t)&&i(()=>{n.length>0&&gr(n,!0)}),!ye&&Y(b,`paste`,t)&&i(()=>void vr(Xn)),!ye&&Y(b,`delete`,t)&&i(()=>{n.length>0&&wr(n)}),!ye&&Y(b,`deletePermanently`,t)&&i(()=>{n.length>0&&wr(n,!0)}),Y(b,`selectAll`,t)&&i(()=>{qn(Je.current&&s&&Fn.length>0?`previews`:`rows`)}),Y(b,`invertSelection`,t)&&i(()=>{it(new Set(Hn.filter(e=>!rt.has(e)))),z.current=Hn[0]??null}),!ye&&Y(b,`rename`,t)&&r&&i(()=>void br(r)),Y(b,`open`,t)&&r&&!ba(Ne,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):m?.(r.fullPath)}),!ye&&Y(b,`newFolder`,t)&&i(()=>void yr(null)),!ye&&Y(b,`terminal`,t)&&i(()=>void Wr(Xn)),!ye&&Y(b,`properties`,t)&&i(()=>void lr(n.length>0?n:Xn?[Xn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Hn,Ne,gr,yr,Xn,x,lt,p,m,Mr,vr,Fn,ye,wr,br,G,rt,b,s,Pr]);let Fr=gt?.running?(0,$.jsx)(Ao,{confirmLabel:gt.permanent?L(`delete`):L(`move`),message:gt.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:Ou(gt.programs),target:gt.paths.length===1?L(`this_item`):L(`count_items`,{count:gt.paths.length})}):L(`programs_are_using_target_continue`,{programs:Ou(gt.programs),target:gt.paths.length===1?L(`this_item`):L(`count_items`,{count:gt.paths.length})}),onCancel:()=>Ar(!1),onConfirm:gt.blocked?void 0:()=>Ar(!0),programs:gt.programs??[]}):gt?(0,$.jsx)(yo,{confirmLabel:gt.permanent?L(`delete`):L(`move`),danger:gt.permanent,message:gt.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:gt.paths.length===1?L(`this_item`):L(`count_items`,{count:gt.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:gt.paths.length===1?L(`this_item`):L(`count_items`,{count:gt.paths.length})}),onCancel:()=>Ar(!1),onConfirm:()=>Ar(!0),open:!0,title:gt.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,K=(0,X.useMemo)(()=>{if(!e||rt.size===0)return null;let t=Hn.find(e=>rt.has(e));return t?G.find(e=>e.entry.fullPath===t)?.entry??null:null},[Hn,e,G,rt]),Ir=(0,X.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:Ue(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:Ee(t)},{label:L(`items`),value:g(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),q=(0,X.useMemo)(()=>{if(!K||!e)return null;let t=K.isDirectory?e.folderSizes[K.name]:void 0,n=e.tags[K.name]??[],r=K.name.lastIndexOf(`.`),i=r>0&&r<K.name.length-1?K.name.slice(r+1).toUpperCase():`—`;return{name:K.name,path:K.fullPath,isDirectory:K.isDirectory,size:K.size,modified:K.modified,created:K.created,fields:[{label:L(`type`),value:Da(K.name,K.isDirectory,K.linkTarget,L)},...K.isDirectory&&e.repositories?.includes(K.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...K.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:K.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:K.fullPath},{label:L(`size`),value:K.isDirectory?t===void 0?`—`:Ee(t):Ee(K.size)},...K.isDirectory?[{label:L(`items`),value:`${e.counts[K.name]??`—`}`}]:[],{label:L(`modified`),value:we(K.modified),time:K.modified},{label:L(`created`),value:we(K.created),time:K.created},{label:L(`link_status`),value:K.linkTarget==null?K.linkCount>1?L(`hard_link`):`—`:K.linkValid?`ok`:L(`broken`)},...K.linkTarget?[{label:L(`target`),value:K.linkTarget}]:[],...K.linkCount>1?[{label:L(`links`),value:String(K.linkCount)}]:[],{label:L(`attributes`),value:[K.isHidden?L(`hidden`):``,K.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,K,L]),J=lt?.paths.length===1?lt.paths[0]:null,Rr=J?G.find(e=>e.entry.fullPath===J)?.entry:void 0,Br=Rr?{path:Rr.fullPath,isDirectory:Rr.isDirectory}:null,Vr=(0,X.useMemo)(()=>{let e=new Map(G.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(lt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[lt,G]),Hr=q??Ir,Kr=(0,X.useRef)(pe);Kr.current=pe,(0,X.useEffect)(()=>{Kr.current?.(Hr)},[pe,Hr]);let Jr=fe&&Hr&&(0,$.jsx)(zs,{info:Hr,onWidth:wt,onWidthCommit:Tt,platform:ae,selectionNote:rt.size>1?g(L,rt.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:M,videoAutoplay:N,width:St});return r&&!e?(0,$.jsx)(wd,{children:(0,$.jsx)(mu,{error:r,t:L})}):!e&&!n?(0,$.jsx)(Sd,{children:(0,$.jsx)(Cd,{children:L(`nothing_selected`)})}):o.mode===`grid`?(0,$.jsxs)(Gu,{onPointerDown:me,children:[(0,$.jsxs)(Ku,{children:[(0,$.jsxs)(He,{ref:Xe,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||tr()},onContextMenu:e=>ur(e),onDragOver:sr,onDragStart:or,onDrop:cr,onScroll:e=>{let t=e.currentTarget;_e?.(t),kn(t)},children:[v&&G.length>0&&(0,$.jsxs)(Te,{children:[(0,$.jsx)(t,{$checked:!I&&Wn,$partial:!I&&Gn,"aria-label":L(Wn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Jn()},title:L(Wn?`select_none`:`select_all`),type:`button`,children:Wn?(0,$.jsx)(Qe,{size:10}):Gn?(0,$.jsx)(a,{}):null}),(0,$.jsx)(`span`,{children:L(Wn?`select_none`:`select_all`)})]}),ln?(0,$.jsx)(ce,{$size:o.gridSize,children:(0,$.jsx)(Nu,{size:o.gridSize})}):(0,$.jsxs)(`div`,{ref:xn,children:[(0,$.jsx)(Xu,{"aria-hidden":`true`,style:{height:En.top}}),(0,$.jsx)(Fu,{busyPaths:Ne,counts:e?.counts,currentPath:kt?i.currentPath:null,groups:En.parts,gridSize:o.gridSize,innerRef:Fe,onContextMenu:ur,onOpen:p,onOpenFile:m,onRenameCancel:Sr,onRenameChange:xr,onRenameCommit:Cr,onSelect:Qn,onToggle:er,onTogglePaths:I?void 0:Yn,openOnSingleClick:y,renaming:vt,searching:kt,selected:rt,showCheckboxes:v,showTarget:jt}),(0,$.jsx)(Xu,{"aria-hidden":`true`,style:{height:Math.max(0,En.total-En.top-En.height)}})]}),!n&&!cn&&e&&G.length===0&&(r?(0,$.jsx)(wd,{children:(0,$.jsx)(mu,{error:r,t:L})}):(0,$.jsx)(xd,{children:(0,$.jsx)(Cd,{children:kt&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`)})})),ve]}),lt&&(0,$.jsx)(Xa,{canPaste:Et,directory:Xn,platform:ae,allowCompression:!0,menu:lt,onAddToTray:ie,onAddFavorite:oe,onRemoveFavorite:se,favoritePaths:O,onExtractArchive:le,onOpenAsArchive:k,onAddToStartMenu:A,onArchiveCreated:fr,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:dr,onGitCommit:ht,onClose:nr,onCompressTo:(e,t)=>pt({paths:e,name:t}),onCopy:gr,onCreateFile:e=>void yr(e),onCreateFolder:e=>void yr(null,e),onDelete:wr,onOpen:p,onOpenFile:m,onPaste:vr,onRefresh:dr,onRename:e=>{let t=G.find(t=>t.entry.fullPath===e)?.entry;t&&br(t)},shortcuts:b,target:Br,targets:Vr}),mr,hr,Fr]}),Jr]}):(0,$.jsxs)(Gu,{onPointerDown:me,children:[(0,$.jsxs)(Ku,{children:[(0,$.jsxs)(qu,{"data-scrollbar":`none`,onScroll:e=>{Be.current&&Be.current.scrollLeft!==e.currentTarget.scrollLeft&&(Be.current.scrollLeft=e.currentTarget.scrollLeft)},ref:ze,style:{gridTemplateColumns:Nt},children:[(0,$.jsxs)(Bu,{ref:Ft,children:[v&&(0,$.jsx)(t,{$checked:!I&&Wn,$partial:!I&&Gn,"aria-label":L(Wn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Jn()},title:L(Wn?`select_none`:`select_all`),type:`button`,children:Wn?(0,$.jsx)(Qe,{size:10}):Gn?(0,$.jsx)(a,{}):null}),(0,$.jsxs)(Ju,{onClick:()=>u(`name`),type:`button`,children:[L(`name`),uu(o,`name`)]}),(0,$.jsx)(Hu,{"aria-label":L(`resize_column`),onDoubleClick:()=>At[0]&&zt(At[0].id),onPointerDown:Lt,role:`separator`})]}),At.map((e,t)=>(0,$.jsxs)(Vu,{children:[(0,$.jsxs)(Ju,{onClick:()=>u(e.id),type:`button`,children:[L(e.label),uu(o,e.id)]}),t<At.length-1&&(0,$.jsx)(Hu,{"aria-label":L(`resize_column`),onDoubleClick:()=>zt(e.id),onPointerDown:e=>Rt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(Yu,{onClick:e=>{e.target===e.currentTarget&&tr()},onContextMenu:e=>ur(e),onDragOver:sr,onDragStart:or,onDrop:cr,onScroll:e=>{let t=e.currentTarget;ze.current&&ze.current.scrollLeft!==t.scrollLeft&&(ze.current.scrollLeft=t.scrollLeft),Ge.current=t,Ve.current===0&&(Ve.current=requestAnimationFrame(()=>{Ve.current=0;let e=Ge.current;e&&qe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Be,children:[ln?(0,$.jsx)(ju,{template:Nt,columns:At.length}):(0,$.jsxs)($.Fragment,{children:[fn>0&&(0,$.jsx)(`div`,{style:{height:fn*un}}),hn.map(t=>{let n=t.entry.fullPath;return(0,$.jsx)(Lu,{busy:ba(Ne,n),current:kt&&n===i.currentPath,dim:kt&&t.ranges===null,height:un,iconSize:o.iconSize,innerRef:Fe,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:ur,onOpen:rr,onRenameCancel:Sr,onRenameChange:xr,onRenameCommit:Cr,onSelect:Qn,onTagEdit:ir,onToggle:er,openOnSingleClick:y,renaming:vt?.path===n?{value:vt.value}:null,row:t,selected:rt.has(n),showCheckboxes:v,showTarget:jt,template:Nt,visible:At},n)}),gn>0&&Array.from({length:gn},(e,t)=>(0,$.jsx)(Mu,{height:un},`pending-${t}`)),pn<dn&&(0,$.jsx)(`div`,{style:{height:(dn-pn)*un}})]}),!n&&!cn&&e&&G.length===0&&(r?(0,$.jsx)(wd,{children:(0,$.jsx)(mu,{error:r,t:L})}):(0,$.jsx)(Sd,{children:(0,$.jsx)(Cd,{children:kt&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`)})}))]}),s&&Nn.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(T,{onDoubleClick:et.reset,onPointerDown:et.onPointerDown,onPointerMove:et.onPointerMove,onPointerUp:et.onPointerUp,title:L(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(E,{onPointerEnter:()=>{Je.current=!0},onPointerLeave:()=>{Je.current=!1},style:{height:et.height},children:[(0,$.jsxs)(d,{children:[v&&!I&&Fn.length>0&&(0,$.jsx)(t,{$checked:Bn,$partial:Vn,"aria-label":L(Bn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Bn?(Le.current=null,Yn(Fn,!1)):qn(`previews`)},title:L(Bn?`select_none`:`select_all`),type:`button`,children:Bn?(0,$.jsx)(Qe,{size:10}):Vn?(0,$.jsx)(a,{}):null}),L(`preview`),(0,$.jsx)(ne,{children:Pn>tt?`${In.length} / ${Pn}`:Pn})]}),(0,$.jsx)(He,{ref:Ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||tr()},onContextMenu:e=>ur(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||nt(e=>e<Pn?Math.min(Pn,e+tu):e)},children:(0,$.jsx)(Fu,{busyPaths:Ne,counts:e?.counts,currentPath:kt?i.currentPath:null,groups:Ln,gridSize:o.gridSize,onContextMenu:ur,onOpen:p,onOpenFile:m,onSelect:$n,onToggle:er,onTogglePaths:I?void 0:Yn,openOnSingleClick:y,searching:kt,selected:rt,showCheckboxes:v,showTarget:jt})})]})]}),$e&&e&&(0,$.jsx)(qc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.($e.entry.name,e,t),onClose:()=>B(null),tags:e.tags[$e.entry.name]??[],x:$e.x,y:$e.y}),lt&&(0,$.jsx)(Xa,{canPaste:Et,directory:Xn,platform:ae,allowCompression:!0,menu:lt,onAddToTray:ie,onAddFavorite:oe,onRemoveFavorite:se,favoritePaths:O,onExtractArchive:le,onOpenAsArchive:k,onAddToStartMenu:A,onArchiveCreated:fr,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:dr,onGitCommit:ht,onClose:nr,onCompressTo:(e,t)=>pt({paths:e,name:t}),onCopy:gr,onCreateFile:e=>void yr(e),onCreateFolder:e=>void yr(null,e),onDelete:wr,onOpen:p,onOpenExternally:_,onOpenFile:m,onSelectEntry:h,onPaste:vr,onRefresh:dr,onRename:e=>{let t=G.find(t=>t.entry.fullPath===e)?.entry;t&&br(t)},shortcuts:b,target:Br,targets:Vr}),mr,hr,Fr]}),Jr]})}function uu(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function du(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function fu(e,t){return e(t===`move`?`moving`:`deleting`)}function pu(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function mu({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,$.jsxs)(Td,{role:`alert`,children:[(0,$.jsx)(Ed,{children:t(`could_not_open_this_folder`)}),(0,$.jsx)(Dd,{children:n.trim()}),i.length>0&&(0,$.jsx)(Od,{children:i})]})}function hu(e,t,n,r,i){switch(e){case`type`:return Da(t.name,t.isDirectory,t.linkTarget,i);case`size`:return ku(t,n);case`modified`:return we(t.modified);case`created`:return we(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function gu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function _u(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(gu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function vu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function yu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function bu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(gu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${yu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${yu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function xu(e,t){return`${e(`git_changes_inside`)}\n${bu(e,t)}`}function Su({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(bd,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var Cu=new Map;function wu(e){let t=Cu.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},Cu.set(e,t)}return t}function Tu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Eu(e,t,n){let r=wu(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function Du(e,t,n){return Eu(e,e=>{e&&t()},n)}function Ou(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function ku(e,t){if(!e.isDirectory)return Ee(e.size);let n=t[e.name];return n===void 0?`—`:Ee(n)}function Au({entry:e,size:t=18}){let n=H(),r=(0,X.useRef)(null),[i,a]=(0,X.useState)(!1),o=t>32||Gn(e.fullPath)?`0px`:`250px`;(0,X.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Du(e,()=>a(!0),o)}},[i,o]);let s=rr(i?e.fullPath:null,e.isDirectory,t>32),c=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,l=In(c);return(0,$.jsxs)(Ru,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)($r,{name:e.iconSource.slice(5),size:t}):l?(0,$.jsx)(`img`,{alt:``,height:t,src:l,width:t}):s?(0,$.jsx)(`img`,{alt:``,height:t,src:s,width:t}):e.isDirectory?(0,$.jsx)(ot,{size:t}):(0,$.jsx)($r,{name:ti(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(zu,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(Vt,{size:Math.max(8,Math.round(t*.52))})})]})}function ju({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(Zu,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(td,{children:[(0,$.jsx)($u,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)($u,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)($u,{style:{width:t%2==0?44:92}},t))]},r))})}function Mu({height:e}){return(0,$.jsxs)(Qu,{style:{height:e},children:[(0,$.jsx)($u,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)($u,{style:{width:`34%`}})]})}function Nu({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,$.jsxs)(_,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(qe,{children:(0,$.jsx)($u,{style:{height:e,width:e}})}),(0,$.jsx)(C,{children:(0,$.jsx)($u,{style:{height:9,width:`${t}%`}})})]},n))})}var Pu=(0,X.memo)(function({row:e,busy:t,current:n,dim:i,iconSize:a,itemCount:o,showTarget:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,renaming:f,onRenameChange:p,onRenameCommit:m,onRenameCancel:g,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onOpenFile:S}){let C=H(),w=Ca(),T=!e.entry.isDirectory&&Mi(e.entry.name),E=(0,X.useRef)(null),[ee,D]=(0,X.useState)(!1),[te,ne]=(0,X.useState)(!1);(0,X.useEffect)(()=>{if(!T)return;let e=E.current;if(!e)return;if(!(`IntersectionObserver`in window)){D(!0),ne(!0);return}let t=Eu(e,D,`300px`),n=Eu(e,ne,`0px`);return()=>{t(),n()}},[T]);let re=Ln(T&&ee?e.entry.fullPath:null,192,e.entry.modified,+!te),[ae,oe]=(0,X.useState)(null),[se,ce]=(0,X.useState)(null);(0,X.useEffect)(()=>{ee||(oe(null),ce(null))},[ee]);let O=T?re:null,k=O!==null&&ae!==O&&se===O,A=e.entry.fullPath,j=n=>{t||(e.entry.isDirectory?x(A,ci(n)):S?.(A,ci(n)))};return(0,$.jsxs)(_,{$busy:t!==null,$current:n,$dim:i,$image:k,$selected:l,onClick:e=>{v(e,A),d&&j(e)},onContextMenu:e=>b(e,A),onDoubleClick:e=>{d||j(e)},ref:e=>{E.current=e,n&&c&&(c.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!f&&!t,children:[u&&(0,$.jsx)(Uu,{$checked:l,onClick:e=>{e.stopPropagation(),y(A)},onDoubleClick:e=>e.stopPropagation(),title:C(l?`deselect`:`select`),type:`button`,children:l&&(0,$.jsx)(Qe,{size:10})}),(0,$.jsxs)(qe,{children:[O!==null&&ae!==O&&(0,$.jsx)(h,{$shown:k,alt:``,decoding:`async`,onError:()=>oe(O),onLoad:()=>ce(O),src:O}),!k&&(0,$.jsx)(ie,{children:e.place&&w.useIcons?(0,$.jsx)(ic,{place:e.place,size:a}):(0,$.jsx)(Au,{entry:e.entry,size:a})}),e.git&&(0,$.jsx)(cd,{code:e.git,mark:!0,title:e.entry.isDirectory?xu(C,e.git):bu(C,e.git)}),e.repository&&(0,$.jsx)(id,{title:C(`git_repository`),children:(0,$.jsx)(pt,{size:9})})]}),(0,$.jsxs)(Wu,{children:[f?(0,$.jsx)(Iu,{onCancel:()=>g?.(),onChange:e=>p?.(e),onCommit:()=>m?.(),value:f.value}):(0,$.jsx)(le,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)(Su,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Fe,{tone:`amber`,title:C(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Vt,{size:9}),C(`encrypted`)]}),t&&(0,$.jsxs)(Fe,{gap:4,tone:`danger`,title:pu(C,t),children:[(0,$.jsx)(rd,{}),fu(C,t)]}),e.cut&&(0,$.jsxs)(fd,{tone:`accent`,title:C(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(it,{size:9}),C(`cut`)]}),(0,$.jsx)(r,{children:e.entry.isDirectory?o===void 0?Da(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C):C(`type_count_items`,{type:Da(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),count:o}):C(`type_size`,{type:Da(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),size:Ee(e.entry.size)})}),s&&e.entry.linkTarget&&(0,$.jsxs)(md,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(W,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Fu({busyPaths:e,groups:n,gridSize:r,counts:i,showTarget:o,searching:c,currentPath:u,innerRef:d,selected:f,showCheckboxes:p,openOnSingleClick:m,renaming:h,onSelect:g,onToggle:_,onTogglePaths:v,onContextMenu:y,onOpen:b,onOpenFile:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=H();return(0,$.jsx)($.Fragment,{children:n.map(n=>{let E=n.items.map(e=>e.entry.fullPath),ee=E.filter(e=>f.has(e)).length,te=E.length>0&&ee===E.length,ne=ee>0&&!te,re=n.total!==void 0&&n.items.length<n.total;return(0,$.jsxs)(D,{children:[n.headerShown!==!1&&(0,$.jsxs)(l,{children:[p&&v&&!re&&E.length>0&&(0,$.jsx)(t,{$checked:te,$partial:ne,"aria-label":T(te?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),v(E,!te)},title:T(te?`select_none`:`select_all`),type:`button`,children:te?(0,$.jsx)(Qe,{size:10}):ne?(0,$.jsx)(a,{}):null}),T(n.label),(0,$.jsx)(se,{children:n.total??n.items.length}),(0,$.jsx)(s,{})]}),(0,$.jsx)(ce,{$size:r,children:n.items.map(t=>(0,$.jsx)(Pu,{busy:ba(e,t.entry.fullPath),current:c&&t.entry.fullPath===u,dim:c&&t.ranges===null,iconSize:A(r),innerRef:d,itemCount:i?.[t.entry.name],onContextMenu:y,onOpen:b,onOpenFile:x,onSelect:g,onToggle:_,openOnSingleClick:m,onRenameCancel:w,onRenameChange:S,onRenameCommit:C,renaming:h?.path===t.entry.fullPath?h:null,row:t,selected:f.has(t.entry.fullPath),showCheckboxes:p,showTarget:o},t.entry.fullPath))})]},n.id)})})}function Iu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,X.useRef)(null);return(0,X.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(pd,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Lu=(0,X.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=H(),E=Ca(),ee=e.entry.fullPath;return(0,$.jsxs)(ed,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,ee),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,ee),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":ee,draggable:!g&&!t,children:[(0,$.jsxs)(td,{children:[a&&(0,$.jsx)(Ce,{$checked:i,onClick:e=>{e.stopPropagation(),v(ee)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,$.jsx)(Qe,{size:10})}),e.place&&E.useIcons?(0,$.jsx)(Ru,{children:(0,$.jsx)(ic,{place:e.place,size:c})}):(0,$.jsx)(Au,{entry:e.entry,size:c}),g?(0,$.jsx)(Iu,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,$.jsx)(nd,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)(Su,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Fe,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Vt,{size:9}),T(`encrypted`)]}),t&&(0,$.jsxs)(Fe,{gap:4,tone:`danger`,title:pu(T,t),children:[(0,$.jsx)(rd,{}),fu(T,t)]}),e.git&&(0,$.jsx)(cd,{code:e.git,title:e.entry.isDirectory?xu(T,e.git):bu(T,e.git)}),e.repository&&(0,$.jsxs)(Fe,{tone:`violet`,title:T(`git_repository`),children:[(0,$.jsx)(pt,{size:9}),T(`git`)]}),e.cut&&(0,$.jsxs)(fd,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(it,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,$.jsxs)(md,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(W,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,$.jsx)(hd,{children:t.id===`tags`?(0,$.jsx)(gd,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,$.jsx)(_d,{$color:t,$ink:Kc(t),children:e},e)}):(0,$.jsx)(vd,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(yd,{children:T(`broken`)}):t.id===`modified`?(0,$.jsx)(Na,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(Na,{value:e.entry.created}):hu(t.id,e.entry,f,p,T)},t.id))]})}),Ru=V.span`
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
`,zu=V.span`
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
`,Bu=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Vu=V.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Hu=V.span`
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
`,Uu=V(Ce)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Wu=V(C)`
    user-select: none;
`,Gu=V.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ku=V.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,qu=V.div`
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
`,Ju=V.button`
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
`,Yu=V.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Xu=V.div`
    flex: none;
`,Zu=V.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Qu=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,$u=V.span`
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
`,ed=V.div`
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
`,td=V.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,nd=V.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function rd(){return(0,$.jsx)(De,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var id=V.span`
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
`;function ad(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function od(e){return`color-mix(in srgb, ${ad(e)} 62%, var(--text-primary))`}function sd(e,t){return`color-mix(in srgb, ${ad(e)} ${t}%, transparent)`}function cd({code:e,title:t,mark:n=!1}){let r=n?dd:ud;return(0,$.jsx)(ld,{$mark:n,title:t,children:_u(e).map(t=>(0,$.jsx)(r,{$tone:vu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var ld=V.span`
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
`,ud=V.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>sd(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>sd(e,12)};
    color: ${({$tone:e})=>od(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,dd=V.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>sd(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>sd(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>od(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,fd=V(Fe)`
    opacity: 0.85;
`,pd=V.input`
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
`,md=V.span`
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
`,hd=V.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,gd=V.button`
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
`,_d=V.span`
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
`,vd=V.span`
    color: var(--text-muted);
    font-size: 11px;
`,yd=V.span`
    color: #fca5a5;
`,bd=V.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,xd=V.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Sd=V.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Cd=V.p`
    font-size: 13px;
    color: var(--text-muted);
`,wd=V.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,Td=V.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${Zt}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,Ed=V.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,Dd=V.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,Od=V.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`,kd=50,Ad=160;function jd({git:e}){let t=H(),n=(0,X.useRef)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(0),a=(0,X.useRef)(!1),[o,s]=(0,X.useState)(!1),[c,l]=(0,X.useState)(null),[u,d]=(0,X.useState)([]),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(!1),[_,v]=(0,X.useState)(null),y=Md(e),b=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,X.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),v(null);try{let t=await Fa(e,n,kd);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&v(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,X.useCallback)(()=>s(!1),[]),w=(0,X.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);je(n,C,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,X.useEffect)(()=>{s(!1)},[e.root]),(0,X.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=y===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(y===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(zd,{$open:o,$state:y,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[b,T,e.changed>0?g(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)(pt,{size:11}),(0,$.jsx)(Bd,{children:b}),y===`synced`&&(0,$.jsx)(Hd,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)(Qe,{size:9})}),y===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(Hd,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(Hd,{$state:`pending`,children:[`↓`,e.behind]})]}),y===`local`&&(0,$.jsx)(Vd,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(Ud,{children:e.changed})]}),o&&c&&(0,$a.createPortal)((0,$.jsxs)(Wd,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Gd,{children:[(0,$.jsxs)(me,{children:[(0,$.jsx)(pt,{size:12}),t(`git`)]}),(0,$.jsx)(Oe,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),(0,$.jsx)(Kd,{title:e.root,children:e.root}),(0,$.jsxs)(qd,{children:[(0,$.jsxs)(Jd,{title:b,children:[(0,$.jsx)(pt,{size:10}),b]}),e.upstream&&(0,$.jsxs)(Yd,{children:[`→ `,e.upstream]}),(0,$.jsxs)(Xd,{$state:y,children:[y===`synced`&&(0,$.jsx)(Qe,{size:9}),T]})]}),e.changed>0&&(0,$.jsxs)(Zd,{children:[(0,$.jsx)(Qd,{}),g(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)($d,{children:[t(`commits`),u.length>0&&(0,$.jsxs)(ef,{children:[u.length,f?`+`:``]})]}),(0,$.jsxs)(tf,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-Ad&&w()},ref:r,children:[u.length===0&&!_&&(0,$.jsx)(ff,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,$.jsx)(Pd,{commit:e},e.hash)),m&&u.length>0&&(0,$.jsx)(hf,{children:t(`git_loading_commits`)}),_&&(0,$.jsxs)(pf,{children:[(0,$.jsx)(`span`,{children:_}),(0,$.jsx)(mf,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Md(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Nd(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function Pd({commit:e}){let t=Nd(e),n=t.slice(0,2);return(0,$.jsxs)(nf,{children:[(0,$.jsxs)(rf,{children:[(0,$.jsx)(af,{title:e.hash,children:e.short}),(0,$.jsx)(of,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(sf,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(cf,{children:`·`}),(0,$.jsx)(Na,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(lf,{children:[n.map(e=>(0,$.jsx)(uf,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(df,{children:[`+`,t.length-n.length]})]})]})]})}function Fd(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Id(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Ld=`#58c982`,Rd=`#e7b341`,zd=V.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Id(Ld,50):Id(Rd,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Id(Ld,10):Id(Rd,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Fd(e===`synced`?Ld:Rd)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Id(Ld,70):Id(Rd,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Bd=V.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vd=V.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Fd(Rd)};
`,Hd=V.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Fd(e===`synced`?Ld:Rd)};
`,Ud=V.span`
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
`,Wd=V(F)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Gd=V(xe)`
    gap: 10px;
    padding: 10px 12px;
`,Kd=V.div`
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
`,qd=V.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Jd=V.span`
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
`,Yd=V.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xd=V.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Id(Ld,50):Id(Rd,55)};
    background: ${({$state:e})=>e===`synced`?Id(Ld,10):Id(Rd,12)};
    color: ${({$state:e})=>Fd(e===`synced`?Ld:Rd)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Zd=V.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Qd=V.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,$d=V.div`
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
`,ef=V.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,tf=V(Ae)`
    flex: 1;
    padding: 0 6px;
`,nf=V.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,rf=V.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,af=V.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,of=V.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sf=V.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,cf=V.span`
    opacity: 0.6;
`,lf=V.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,uf=V.span`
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
`,df=V.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,ff=V.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,pf=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,mf=V.button`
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
`,hf=V.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,gf=1500,_f=40;function vf(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function yf(){let e=H(),t=(0,X.useRef)(null),[n,r]=(0,X.useState)(null),[i,a]=(0,X.useState)(!1),[o,s]=(0,X.useState)(null);(0,X.useEffect)(()=>{let e=!0,t=()=>{document.hidden||zn().then(t=>{e&&r(t)},()=>{e&&r(null)})};t();let n=window.setInterval(t,gf);return document.addEventListener(`visibilitychange`,t),()=>{e=!1,window.clearInterval(n),document.removeEventListener(`visibilitychange`,t)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,X.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,X.useCallback)(()=>a(!1),[]);return je(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Cf,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)(wf,{$busy:f.length>0,children:(0,$.jsx)(zt,{size:11})}),(0,$.jsx)(Tf,{children:h>9?`9+`:h})]}),i&&o&&(0,$a.createPortal)((0,$.jsxs)(Ef,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)(xe,{children:[(0,$.jsxs)(me,{children:[(0,$.jsx)(zt,{size:12}),e(`background_tasks`),(0,$.jsx)(he,{filled:!0,tone:`count`,children:h})]}),(0,$.jsx)(Oe,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),(0,$.jsxs)(Ae,{$gap:`8px`,$padding:`10px 12px 12px`,children:[(0,$.jsx)(bf,{busy:!0,glyph:(0,$.jsx)(jf,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,$.jsx)(bf,{glyph:(0,$.jsx)(ot,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,$.jsx)(bf,{glyph:(0,$.jsx)(ot,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,$.jsx)(bf,{glyph:(0,$.jsx)(zt,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,$.jsx)(bf,{glyph:(0,$.jsx)(Bt,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,$.jsx)(If,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function bf({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,$.jsxs)(Df,{children:[(0,$.jsxs)(Of,{children:[(0,$.jsxs)(kf,{$active:r===`active`,children:[n,e]}),(0,$.jsx)(Af,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,_f).map(e=>(0,$.jsx)(xf,{busy:i,path:e},e)),t.length>_f&&(0,$.jsxs)(Ff,{children:[`+`,t.length-_f]})]})}function xf({path:e,busy:t=!1}){let{name:n,parent:r}=vf(e);return(0,$.jsxs)(Mf,{$busy:t,title:e,children:[(0,$.jsx)(Nf,{children:n}),r&&(0,$.jsx)(Pf,{children:r})]})}var Sf=Ut`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,Cf=V.button`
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
`,wf=V.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,Tf=V.span`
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
`,Ef=V(F)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,Df=V.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${tn}
`,Of=V.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,kf=V(_e)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Af=V(he)`
    margin-left: auto;
`,jf=V.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${Sf} 1.35s ease-in-out infinite;
`,Mf=V.div`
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
`,Nf=V.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pf=V.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ff=V.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,If=V.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Lf={},Rf=!1,zf=new Set;function Bf(e){Lf=e;for(let e of zf)e()}async function Vf(){let e=await fi(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Bf(t)}function Hf(){Rf||(Rf=!0,Vf().catch(()=>void 0),U.on(e=>{e.type===`share.peers`&&Vf().catch(()=>void 0)}))}function Uf(e){return Hf(),zf.add(e),()=>{zf.delete(e)}}var Wf=()=>Lf;function Gf(){return(0,X.useSyncExternalStore)(Uf,Wf)}var Kf={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},qf=`yafm://`,Jf={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Yf(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Xf(e){return`${qf}${e===`home`?`overview`:e}`}function Zf(e){return Yf(e)?Jf[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Qf(e){let t=e.trim();if(t.length===0)return null;if(!Yf(t))return t;let n=Jf[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Xf(n):null}function $f({location:e,size:t=13}){switch(Zf(e)){case`home`:return(0,$.jsx)($t,{size:t});case`settings`:return(0,$.jsx)(bt,{size:t});case`recycle`:return(0,$.jsx)(at,{size:t});case`gallery`:return(0,$.jsx)(ot,{size:t});default:return re(e)?(0,$.jsx)(G,{size:t}):(0,$.jsx)(ot,{size:t})}}function ep(e){return Ue(e)}function tp(){let e=H(),t=Gf();return n=>{let r=Zf(n);return r?e(Kf[r]):N(n,t)??ep(n)}}function np({destination:e,count:t,inPlace:n,nested:r,onCancel:i,onExtract:a}){let o=H(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(e),[u,d]=(0,X.useState)(n),[f,p]=(0,X.useState)(r);eo({onCancel:i,initialFocus:s,stopOtherKeys:!1}),(0,X.useEffect)(()=>{s.current?.select()},[]);let m=c.trim(),h=()=>{m.length!==0&&a({destination:m,deleteAfter:u,inPlace:u,nested:f})};return(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(rp,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Li,{children:o(`extract_archive`)}),t>1&&(0,$.jsx)(dp,{children:o(`the_destination_is_used_for_every_selected_archive`)}),(0,$.jsxs)(ip,{children:[(0,$.jsx)(ap,{children:o(`destination`)}),(0,$.jsxs)(op,{children:[(0,$.jsx)(sp,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),h())},ref:s,spellCheck:!1,value:c}),(0,$.jsx)(pp,{onClick:()=>void Xr(m).then(e=>{e&&l(e)}),type:`button`,children:o(`choose_folder`)})]})]}),(0,$.jsxs)(cp,{children:[(0,$.jsx)(`input`,{checked:u,onChange:e=>d(e.target.checked),type:`checkbox`}),(0,$.jsxs)(lp,{children:[(0,$.jsx)(`span`,{children:o(`free_the_archive_s_space_while_extracting`)}),(0,$.jsx)(up,{children:o(`the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted`)})]})]}),(0,$.jsxs)(cp,{children:[(0,$.jsx)(`input`,{checked:f,onChange:e=>p(e.target.checked),type:`checkbox`}),(0,$.jsxs)(lp,{children:[(0,$.jsx)(`span`,{children:o(`also_unpack_the_archives_inside`)}),(0,$.jsx)(up,{children:o(`unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only`)})]})]}),(0,$.jsxs)(fp,{children:[(0,$.jsx)(pp,{onClick:i,type:`button`,children:o(`cancel`)}),(0,$.jsx)(mp,{disabled:m.length===0,onClick:h,type:`button`,children:o(`extract`)})]})]})}),document.body)}var rp=V(Ri)`
    width: min(520px, 100%);
    padding: 18px;
`,ip=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,ap=V.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,op=V.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`,sp=V(Me)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,cp=V.label`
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
`,lp=V.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`,up=V.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,dp=V.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,fp=V(Bi)`
    margin-top: 18px;
`,pp=V(I)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,mp=V(Le)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function hp({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):v(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Jn(i),o=n?.startsWith(`builtin:`)?Re(n,t):r??a,s=r===null?i===null?n!==null&&ve(n):w(i):w(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=e?.backgroundBlur??Tn().backgroundBlur,l=e?.backgroundSaturation??Tn().backgroundSaturation,u=e?.backgroundBrightness??Tn().backgroundBrightness;return(0,$.jsx)(ke,{blur:c,brightness:u,saturation:l,url:o,video:s})}function gp({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=H(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return eo({onCancel:i,initialFocus:s}),(0,X.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(bp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Li,{children:o(`protected_folder`)}),(0,$.jsx)(xp,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(Sp,{children:t.map(e=>(0,$.jsxs)(Cp,{children:[(0,$.jsx)(wp,{children:e.path}),(0,$.jsx)(Tp,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(Ep,{children:_p(o,u,r??!1)}),(0,$.jsx)(Dp,{children:vp(o,u)}),(0,$.jsx)(Op,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(Bi,{children:[(0,$.jsx)(I,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)(kp,{disabled:c>0,onClick:a,type:`button`,children:c>0?yp(o,u,c):yp(o,u,0)})]})]})}),document.body)}function _p(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function vp(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function yp(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var bp=V(Ri)`
    width: min(560px, 100%);
`,xp=V.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Sp=V.div`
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
`,Cp=V.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,wp=V.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Tp=V.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Ep=V.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Dp=V.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Op=V.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,kp=V(e)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function Ap(){let e=H(),[t,n]=(0,X.useState)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(null);(0,X.useEffect)(()=>(q(e=>new Promise(t=>{r.current=t,n(e)})),()=>q(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return eo({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(jp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Li,{children:e(`notice`)}),(0,$.jsx)(Mp,{children:t}),(0,$.jsx)(Bi,{children:(0,$.jsx)(I,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var jp=V(Ri)`
    width: min(440px, 100%);
`,Mp=V.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Np({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=H(),a=(0,X.useRef)(null),o=(0,X.useRef)(null),[s,c]=(0,X.useState)(null);return(0,X.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,X.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,X.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,$a.createPortal)((0,$.jsxs)(Pp,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(vi).map(n=>(0,$.jsx)(Fp,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:vi[n](16)},n)),(0,$.jsx)(Fp,{onClick:async()=>{let e=await ri(R);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(ht,{size:13})}),r&&(0,$.jsx)(Fp,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(tt,{size:12})})]}),document.body)]})}var Pp=V.div`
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
`,Fp=V.button`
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
`,Ip=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Lp({request:e}){let t=H(),n=(0,X.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,X.useState)(`general`),[s,c]=(0,X.useState)(e.items[0]),[l,u]=(0,X.useState)(s.name),[d,f]=(0,X.useState)(Jp(s,`ReadOnly`)),[p,m]=(0,X.useState)(Jp(s,`Hidden`)),[h,g]=(0,X.useState)(Jp(s,`Archive`)),[_,v]=(0,X.useState)(s.unixModeValue??0),[y,b]=(0,X.useState)(!1),[x,S]=(0,X.useState)(null),[C,w]=(0,X.useState)(null),[T,E]=(0,X.useState)(!1),ee=(0,X.useRef)(!1),[D,te]=(0,X.useState)(null),[ne,re]=(0,X.useState)(0),[ie,ae]=(0,X.useState)(``),[oe,se]=(0,X.useState)([]),[ce,O]=(0,X.useState)({}),[le,k]=(0,X.useState)(!1),[A,j]=(0,X.useState)(!1),[ue,de]=(0,X.useState)(!1),M=(0,X.useRef)(!1),N=r&&!s.error,fe=r&&!s.directory&&!s.error,pe=N&&l.trim()!==s.name,me=N&&i&&(d!==Jp(s,`ReadOnly`)||p!==Jp(s,`Hidden`)||!s.directory&&h!==Jp(s,`Archive`)),he=N&&!i&&_!==(s.unixModeValue??0),ge=N&&!i&&(he||le&&s.directory),_e=D!==null&&!Up(oe,D.tags),ve=D!==null&&ne!==D.rating,P=D!==null&&ie!==(D.comment??``),ye=D!==null&&!Wp(ce,D.colors),F=_e||ve||P||ye,be=pe||me||ge||F,xe=e=>{c(e),u(e.name),f(Jp(e,`ReadOnly`)),m(Jp(e,`Hidden`)),g(Jp(e,`Archive`)),v(e.unixModeValue??0)},Se=async()=>{if(!be||y)return!0;b(!0),S(null);try{let e=s.path;if(pe){let n=await pr(e,l.trim());if(!n.ok)return S(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(me||ge){let n=await mr({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?h:void 0,unixMode:i?void 0:_,recursive:!i&&s.directory?le:void 0});if(!n.ok)return S(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(xe(n.info),e=n.info.path)}if(F){if(!await ur({path:e,tags:_e?oe:void 0,rating:ve?ne:void 0,comment:P?ie:void 0,colors:ye?ce:void 0}))return S(t(`could_not_change_the_properties`)),!1;te({tags:[...oe],rating:ne,comment:ie.length>0?ie:null,editable:!0,allTags:(D?.allTags??[]).map(e=>({...e,color:ce[e.name]??e.color})),colors:{...ce}})}if(pe&&!me&&!he){let t=await Kr(e);t&&xe(t)}return!0}finally{b(!1)}},I=()=>hr(),Ce=async()=>{await Se()&&I()};(0,X.useEffect)(()=>{a===`hashes`&&!ee.current&&fe&&(ee.current=!0,E(!0),xr(s.path).then(e=>w(e),()=>w({items:[]})).finally(()=>E(!1)))},[a,fe,s.path]),(0,X.useEffect)(()=>{a===`details`&&!M.current&&r&&(M.current=!0,gr(s.path).then(e=>{e&&(te(e),re(e.rating),ae(e.comment??``),se(e.tags),O(e.colors))},()=>void 0))},[a,r,s.path]);let we=async()=>{let e=await Kr(s.path);e&&xe(e)},Te=async e=>{if(de(!1),!N)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=Ue(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await An(n,r,i)?(c(e=>({...e,iconSource:i})),Zn()):S(t(`could_not_change_the_properties`))};return eo({onCancel:hr,initialFocus:n}),(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&I()},children:(0,$.jsxs)(Xp,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(Zp,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)($p,{disabled:!N,onClick:()=>de(e=>!e),title:N?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(qp,{info:s})}),ue&&(0,$.jsx)(Np,{allowDefault:!0,onClose:()=>de(!1),onPick:e=>void Te(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,$.jsxs)(em,{children:[(0,$.jsx)(nm,{"aria-label":t(`name`),disabled:!N,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ce()},spellCheck:!1,value:l}),(0,$.jsx)(rm,{children:Da(s.name,s.directory,s.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)($p,{children:(0,$.jsx)(ot,{size:30})}),(0,$.jsxs)(em,{children:[(0,$.jsx)(tm,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(rm,{children:t(`selection`)})]})]})}),(0,$.jsx)(im,{}),r&&(0,$.jsxs)(am,{role:`tablist`,children:[(0,$.jsx)(om,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(om,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),fe&&(0,$.jsx)(om,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(om,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(sm,{children:[r?s.error?(0,$.jsx)(Qm,{children:s.error}):a===`general`?(0,$.jsx)(Rp,{info:s,readOnly:d,hidden:p,archive:h,windows:i,editable:N,onRefresh:()=>void we(),onReadOnly:f,onHidden:m,onArchive:g}):a===`details`?(0,$.jsx)(zp,{info:s,editable:N&&D!==null,allTags:D?.allTags??[],tags:oe,colors:ce,rating:ne,comment:ie,onTags:se,onColors:O,onRating:re,onComment:ae}):a===`hashes`?(0,$.jsx)(Bp,{hashes:C,hashing:T}):(0,$.jsx)(Vp,{info:s,mode:_,recursive:le,advanced:A,onAdvanced:j,onRecursive:k,onChange:v}):(0,$.jsx)(Jm,{children:e.items.map(e=>(0,$.jsxs)(Ym,{children:[(0,$.jsx)(Xm,{title:e.path,children:e.name}),(0,$.jsx)(Zm,{children:e.error?e.error:e.directory?t(`folder`):Ee(e.size)})]},e.path))}),x&&(0,$.jsx)(Qm,{children:x})]}),(0,$.jsx)(im,{}),(0,$.jsxs)($m,{children:[i&&(0,$.jsx)(th,{onClick:()=>void Pr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(eh,{}),(0,$.jsx)(nh,{disabled:y,onClick:()=>void Ce(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(nh,{disabled:y,onClick:I,type:`button`,children:t(`cancel`)}),(0,$.jsx)(nh,{disabled:y||!be,onClick:()=>void Se(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Rp({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=H(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return(0,$.jsxs)(lm,{children:[(0,$.jsxs)(um,{children:[(0,$.jsx)(dm,{children:u(`general`)}),(0,$.jsx)(fm,{onClick:o,title:u(`refresh`),type:`button`,children:(0,$.jsx)(un,{size:12})})]}),(0,$.jsxs)(cm,{children:[(0,$.jsx)(Gp,{label:u(`type`),value:Da(e.name,e.directory,e.linkTarget,u)}),(0,$.jsx)(Gp,{label:u(`location`),value:d,wrap:!0}),(0,$.jsx)(Gp,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:Ee(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,$.jsx)(Gp,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,$.jsx)(Gp,{label:u(`size_on_disk`),value:Ee(e.sizeOnDisk)}),e.fileSystem&&(0,$.jsx)(Gp,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,$.jsx)(Gp,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,$.jsx)(Gp,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,$.jsx)(Gp,{label:u(`attributes`),value:(0,$.jsxs)(Lm,{children:[(0,$.jsx)(Kp,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),(0,$.jsx)(Kp,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&(0,$.jsx)(Kp,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):(0,$.jsx)(Gp,{label:u(`attributes`),value:e.attributes.map(e=>Yp(u,e)).join(`, `)||`—`}),(0,$.jsx)(Gp,{label:u(`created`),value:(0,$.jsx)(Hp,{value:e.created})}),(0,$.jsx)(Gp,{label:u(`modified`),value:(0,$.jsx)(Hp,{value:e.modified})}),(0,$.jsx)(Gp,{label:u(`accessed`),value:(0,$.jsx)(Hp,{value:e.accessed})})]}),e.volumeTotal>0&&(0,$.jsxs)(mm,{children:[(0,$.jsxs)(hm,{children:[(0,$.jsx)(`span`,{children:u(`free_space`)}),(0,$.jsxs)(`span`,{children:[Ee(e.volumeFree),` / `,Ee(e.volumeTotal)]})]}),(0,$.jsx)(ze,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:m(p),track:`var(--bg-input)`}),(0,$.jsxs)(gm,{children:[Math.round((1-p)*100),`%`]})]})]})}function zp({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=H(),[f,p]=(0,X.useState)(``),[m,h]=(0,X.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(lm,{children:[(0,$.jsx)(um,{children:(0,$.jsx)(dm,{children:d(`details`)})}),(0,$.jsxs)(cm,{children:[(0,$.jsx)(Gp,{label:d(`type`),value:Da(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(Gp,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(Gp,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(Gp,{label:d(`permissions`),value:(0,$.jsx)(zm,{children:e.unixMode})})]}),(0,$.jsxs)(_m,{children:[(0,$.jsx)(vm,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(bm,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)(xm,{children:[(0,$.jsx)(Tc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(Sm,{$color:n,$ink:Kc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)(Qe,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(ym,{children:[(0,$.jsx)(Tc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(Cm,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(wm,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(ht,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(_m,{children:[(0,$.jsx)(vm,{children:d(`rating`)}),(0,$.jsx)(Tm,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(Em,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(Ze,{size:16})},e))})]}),(0,$.jsxs)(_m,{children:[(0,$.jsx)(vm,{children:d(`comment`)}),(0,$.jsx)(Dm,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Bp({hashes:e,hashing:t}){let n=H(),[r,i]=(0,X.useState)(``);if(t||!e)return(0,$.jsxs)(Bm,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(Qm,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(cm,{children:a.map(e=>(0,$.jsx)(Gp,{label:e.name,value:(0,$.jsxs)(Vm,{children:[(0,$.jsx)(Hm,{children:e.value}),(0,$.jsx)(Um,{onClick:()=>void Ai(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(dt,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(Wm,{children:[(0,$.jsx)(Gm,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)(Km,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(qm,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Vp({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=H(),c=(0,X.useMemo)(()=>Ip.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Ip.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Ip.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(lm,{children:[(0,$.jsx)(um,{children:(0,$.jsx)(dm,{children:s(`permissions`)})}),(0,$.jsxs)(cm,{children:[(0,$.jsx)(Gp,{label:s(`permissions`),value:(0,$.jsx)(zm,{children:c})}),e.owner&&(0,$.jsx)(Gp,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(Gp,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(_m,{children:[(0,$.jsx)(vm,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Om,{children:[(0,$.jsx)(km,{children:s(e)}),(0,$.jsx)(Am,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(_m,{children:[(0,$.jsxs)(jm,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(Mm,{children:[(0,$.jsx)(Pm,{}),(0,$.jsx)(Pm,{children:s(`read`)}),(0,$.jsx)(Pm,{children:s(`write`)}),(0,$.jsx)(Pm,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Nm,{children:[(0,$.jsx)(Pm,{children:s(e)}),Ip.filter(t=>t.group===e).map(e=>(0,$.jsx)(Pm,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(_m,{children:(0,$.jsx)(Kp,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Hp({value:e}){let t=(0,X.useSyncExternalStore)(ja,Ma),n=we(e),r=ee(e,t);return(0,$.jsxs)(`span`,{children:[n,r!==n&&(0,$.jsxs)(pm,{children:[` · `,r]})]})}function Up(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Wp(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Gp({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Fm,{children:e}),(0,$.jsx)(Im,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Kp({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(Rm,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function qp({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=In(n),i=rr(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)($r,{name:t.slice(5),size:30}):r?(0,$.jsx)(Qp,{alt:``,src:r}):i?(0,$.jsx)(Qp,{alt:``,src:i}):e.directory?(0,$.jsx)(ot,{size:30}):(0,$.jsx)(Xt,{size:30})}function Jp(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Yp(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Xp=V(Ri)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,Zp=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Qp=V.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,$p=V.button`    display: grid;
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
`,em=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,tm=V.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nm=V(M)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,rm=V.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,im=V.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,am=V.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,om=V.button`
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
`,sm=V.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,cm=V.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,lm=V.div`
    display: flex;
    flex-direction: column;
`,um=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,dm=V.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,fm=V.button`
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
`,pm=V.span`
    color: var(--text-muted);
`,mm=V.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,hm=V.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,gm=V.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,_m=V.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,vm=V.div`
    color: var(--text-muted);
    font-size: 11px;
`,ym=V.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,bm=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,xm=V.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Sm=V.button`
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
`,Cm=V(M)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,wm=V(Pe)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,Tm=V.div`
    display: flex;
    gap: 2px;
`,Em=V.button`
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
`,Dm=V.textarea`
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
`,Om=V.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,km=V.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Am=V.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,jm=V.button`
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
`,Mm=V.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Nm=V.div`
    display: contents;
`,Pm=V.div`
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
`,Fm=V.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Im=V.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Lm=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Rm=V.label`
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
`,zm=V.span`
    font-family: var(--font-mono);
`,Bm=V.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Vm=V.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Hm=V.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Um=V.button`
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
`,Wm=V.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Gm=V.span`
    color: var(--text-muted);
    font-size: 11px;
`,Km=V(M)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,qm=V.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Jm=V.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Ym=V.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Xm=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zm=V.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Qm=V.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,$m=V(Bi)`
    align-items: center;
    padding: 10px 14px;
`,eh=V.div`
    flex: 1;
`,th=V.button`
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
`,nh=V(I)`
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
`,rh=`yafm.conflicts.last`;function ih(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function ah({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=H(),c=(r?ih(Ei(rh)):null)??ih(n),[l,u]=(0,X.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,X.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return eo({onCancel:()=>i(null),initialFocus:d}),(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,$.jsxs)(sh,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(ch,{children:[(0,$.jsx)(lh,{children:a??s(`copy_conflicts`)}),(0,$.jsx)(uh,{children:o??(0,$.jsxs)($.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)(gh,{children:[(0,$.jsx)(_h,{children:s(`apply_to_all`)}),(0,$.jsx)(Eh,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(Eh,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,$.jsx)(Eh,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,$.jsx)(dh,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)(fh,{children:[(0,$.jsxs)(ph,{children:[(0,$.jsxs)(mh,{title:e.source,children:[(0,$.jsx)(oh,{directory:e.directory,path:e.source}),(0,$.jsx)(vh,{children:e.name})]}),(0,$.jsx)(hh,{children:`→`}),(0,$.jsxs)(mh,{title:e.destination,children:[(0,$.jsx)(oh,{directory:e.directory,path:e.destination}),(0,$.jsx)(vh,{children:e.name})]}),e.samePath?(0,$.jsx)(bh,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(yh,{$older:!1,$newer:!1}):(0,$.jsx)(yh,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(xh,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(Sh,{children:s(`source`)}),(0,$.jsx)(Sh,{children:s(`destination`)}),(0,$.jsxs)(Ch,{children:[s(`modified`),n&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(wh,{$new:a,children:we(e.sourceModified)}),(0,$.jsx)(wh,{$new:i,children:e.targetModified>0?we(e.targetModified):`—`}),(0,$.jsxs)(Ch,{children:[s(`created`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(wh,{$new:o,children:we(e.sourceCreated)}),(0,$.jsx)(wh,{$new:c,children:e.targetCreated>0?we(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ch,{children:s(`size`)}),(0,$.jsx)(wh,{$new:e.sourceSize>e.targetSize,children:Ee(e.sourceSize)}),(0,$.jsx)(wh,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?Ee(e.targetSize):`—`})]})]}),(0,$.jsxs)(Th,{children:[(0,$.jsx)(Eh,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(Eh,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,$.jsx)(Eh,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(Dh,{children:[(0,$.jsx)(Oh,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)(kh,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)(bh,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(Ah,{children:[(0,$.jsx)(jh,{}),(0,$.jsx)(Mh,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,$.jsx)(Nh,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];bi(rh,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function oh({path:e,directory:t}){let n=rr(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(ot,{size:22}):(0,$.jsx)(Xt,{size:22})}var sh=V(Ri)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,ch=V.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,lh=V.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,uh=V.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,dh=V.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,fh=V.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,ph=V.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,mh=V.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,hh=V.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,gh=V.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,_h=V.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,vh=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yh=V.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,bh=V.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,xh=V.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Sh=V.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Ch=V.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,wh=V.span`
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
`,Th=V.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Eh=V.button`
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
`,Dh=V.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,Oh=V(M)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,kh=V(Pe)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Ah=V(Bi)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,jh=V.div`
    flex: 1;
`,Mh=V(I)`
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
`,Nh=V(Mh)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function Ph(){let e=H(),[t,n]=(0,X.useState)(null);(0,X.useEffect)(()=>Qi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&U.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(yo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Fh(){let e=H(),[t,n]=(0,X.useState)(null),[r,i]=(0,X.useState)(``),a=(0,X.useRef)(null),o=(0,X.useRef)(null);(0,X.useEffect)(()=>(Rr((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Rr(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(eo({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,$.jsxs)(Ih,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Li,{children:e(`archive_password`)}),(0,$.jsx)(Lh,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(Rh,{title:t.archive,children:t.archive}),(0,$.jsx)(zh,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,$.jsxs)(Bh,{children:[(0,$.jsx)(I,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,$.jsx)(Le,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Ih=V(Ri)`
    width: min(430px, 100%);
`,Lh=V.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Rh=V.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zh=V(Me)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Bh=V(Bi)`
    margin-top: 16px;
`;function Vh({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=H(),v=(0,X.useRef)(null),y=c??_(`search_this_folder`);(0,X.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)(Hh,{children:[(0,$.jsx)(gt,{}),(0,$.jsx)(Uh,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Wh,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(Gh,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)(Qe,{size:12})}),(0,$.jsx)(Gh,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(lt,{size:12})}),(0,$.jsx)(Gh,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(lt,{size:12})})]}),(0,$.jsx)(Kh,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)(Kh,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(qh,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(st,{size:12}):(0,$.jsx)(nt,{size:12})}),(0,$.jsx)(Gh,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(tt,{size:12})})]})}var Hh=V.div`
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
    ${At}
`,Uh=V.input`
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
`,Wh=V.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Gh=V.button`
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
`,Kh=V.button`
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
`,qh=V(Kh)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Jh({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=H(),s=Ca(),[c,l]=(0,X.useState)(!1),[u,d]=(0,X.useState)(``),[f,p]=(0,X.useState)([]),[m,h]=(0,X.useState)(0),[g,_]=(0,X.useState)(null),[v,y]=(0,X.useState)(null),b=Gf(),S=(0,X.useRef)(null),C=(0,X.useRef)(null),w=(0,X.useRef)(0),T=Ne(e),E=T?b[`${T.deviceId}/${T.shareId}`]??null:null;(0,X.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,X.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,X.useEffect)(()=>{c&&S.current?.select()},[c]),(0,X.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let ee=()=>{d(e.replace(/\\/g,`/`)),l(!0)},D=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,X.useEffect)(()=>{if(!c){p([]);return}let e=Qh(u);if(!e){p([]);return}let t=new AbortController,n=window.setTimeout(()=>{jn(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));p(i),h(0)},()=>{t.signal.aborted||p([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[u,c]);let te=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,X.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,$.jsxs)(ig,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,$.jsxs)(cg,{children:[(0,$.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?te(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):D(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,$.jsx)(x,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(tt,{size:12})}),(0,$.jsx)(x,{$apply:!0,onClick:D,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)(Qe,{size:14})})]}),f.length>0&&g&&(0,$a.createPortal)((0,$.jsx)(ag,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,$.jsxs)(og,{$active:t===m,onClick:t=>te(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,$.jsx)(il,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(sg,{children:e.name})]},e.path))}),document.body)]});let ne=t?[{label:t,path:e,icon:n}]:Yh(e,E)??Zh(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)($h,{onClick:ee,title:o(`click_to_type_a_path`),children:ne.map((t,n)=>(0,$.jsxs)(eg,{$last:n===ne.length-1,children:[n>0&&(0,$.jsx)(ng,{children:(0,$.jsx)(lt,{size:9})}),(0,$.jsxs)(rg,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(tg,{children:(0,$.jsx)(ic,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(tg,{children:t.icon}),t.label]})]},t.path))}),v&&(0,$.jsx)(Fi,{items:[{label:o(`open`),icon:(0,$.jsx)(Tt,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void Ai(v.path)},...Yf(v.path)?[]:[{label:o(`properties`),icon:(0,$.jsx)(bt,{size:14}),onSelect:()=>void lr([v.path])}]],onClose:()=>y(null),x:v.x,y:v.y})]})}function Yh(e,t){let n=Ne(e);if(!n)return null;let r=b(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(et,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function Xh(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Zh(e,t){let n=Xh(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>j(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function Qh(e){if(Yf(e)||S(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var $h=V.div`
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
`,eg=V.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,tg=V.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,ng=V.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,rg=V.button`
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
`,ig=V.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,ag=V.div`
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
`,og=V.button`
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
`,sg=V.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cg=V(y)`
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
`;function lg({editing:e=!1,renaming:t=!1}={}){return!e&&!t}function ug(e,t,n){return[{label:e(`open`),icon:(0,$.jsx)(Tt,{size:14}),onSelect:t},{label:e(`open_in_new_tab`),icon:(0,$.jsx)(ht,{size:14}),onSelect:n}]}function dg(e,t){let n=t.local??!0,r=[{label:e(`open`),icon:(0,$.jsx)(Tt,{size:14}),onSelect:t.onOpen}];return t.onOpenInNewTab&&r.push({label:e(`open_in_new_tab`),icon:(0,$.jsx)(ht,{size:14}),onSelect:t.onOpenInNewTab}),n&&(r.push({label:e(`copy_as_path`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void Ai(t.path)}),t.isDirectory&&r.push({label:e(`open_in_terminal`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void Wr(t.path)}),t.favorite&&r.push({label:e(t.favorite.active?`remove_from_favorites`:`add_to_favorites`),icon:t.favorite.active?(0,$.jsx)(Kt,{size:14}):(0,$.jsx)(rn,{size:14}),onSelect:t.favorite.onSelect})),t.remove&&r.push({label:e(t.remove.label),icon:(0,$.jsx)(tt,{size:14}),onSelect:t.remove.onSelect}),n&&r.push({label:e(t.platform===`windows`?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(ot,{size:14}),separatorBefore:!0,onSelect:()=>void Fr(t.path)},{label:e(`properties`),icon:(0,$.jsx)(bt,{size:14}),onSelect:()=>void lr([t.path])}),r}function fg(e,t,n,r){if(t.id===`quick`){let t=e.quickAccess??r,i=t.filter(e=>!j(e,n));return i.length===t.length?e:{...e,quickAccess:i}}let i=e.panelPlaces?.[t.id]??t.places??[],a=i.filter(e=>!j(e,n));return a.length===i.length?e:{...e,panelPlaces:{...e.panelPlaces,[t.id]:a}}}var pg=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function mg(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{pg(t)&&e(t)}}}function hg(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}function gg({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:o=``,version:s=0,historyVersion:c=0,hiddenViews:l=[],hiddenPanels:d=[],asideRef:f,platform:p,favoritePaths:h=[],onAddFavorite:g,onRemoveFavorite:_,onSettingsChanged:v,onNavigate:y,onOpenView:b}){let[x,S]=(0,X.useState)([]),[C,w]=(0,X.useState)(null),T=H(),[E,ee]=(0,X.useState)(null),D=(0,X.useRef)(null),te=(0,X.useRef)(0),ne=(0,X.useRef)(Promise.resolve()),re=Ca(),ie=(0,X.useMemo)(()=>new Set(h.map(z)),[h]);(0,X.useEffect)(()=>{let e=!0,t=te.current;return Dn().then(n=>{e&&te.current===t&&(D.current=n,ee(n),S(ai(n,o).filter(e=>e.pinned)))},()=>{e&&te.current===t&&(D.current=null,ee(null),S([]))}),()=>{e=!1}},[s,o]),(0,X.useEffect)(()=>{if(!U.available)return;let e=x.filter(e=>e.kind===`folder`).map(e=>e.path||o).filter(e=>e.length>0);return U.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>U.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[x,o]);let ae=a===`files`,oe=(e,t)=>{w({...hg(e),items:t})},se=(e,t)=>{oe(e,ug(T,()=>b(t,!1),()=>b(t,!0)))},ce=(e,t,n,r)=>{let i=ie.has(z(t)),a=r.favorite!==!1&&(i?_:g)?{active:i,onSelect:()=>i?_?.([t]):g?.([t])}:void 0;oe(e,dg(T,{path:t,isDirectory:n,local:r.local,platform:p,onOpen:r.onOpen,onOpenInNewTab:r.onOpenInNewTab,favorite:a,remove:r.remove}))},O=e=>{te.current+=1,D.current=e,ee(e),S(ai(e,o).filter(e=>e.pinned))},le=async()=>{try{O(await Dn())}catch{}},k=(t,n)=>{ne.current=ne.current.then(async()=>{let r=D.current;if(!r)return;let i=fg(r,t,n,e.map(e=>e.path));if(i!==r){try{O(await tr(i))}catch{await le();return}v?.()}}).catch(()=>void 0)};return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(wg,{ref:f,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(Tg,{children:[!l.includes(`home`)&&(0,$.jsxs)(Ag,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>b(`home`,ci(e)),...mg(e=>se(e,`home`)),title:T(`overview`),type:`button`,children:[(0,$.jsx)(jt,{}),(0,$.jsx)(Mg,{children:T(`overview`)})]}),!l.includes(`recycle`)&&(0,$.jsxs)(Ag,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>b(`recycle`,ci(e)),...mg(e=>se(e,`recycle`)),title:T(`recycle_bin`),type:`button`,children:[(0,$.jsx)(at,{}),(0,$.jsx)(Mg,{children:T(`recycle_bin`)})]}),!l.includes(`gallery`)&&(0,$.jsxs)(Ag,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>b(`gallery`,ci(e)),...mg(e=>se(e,`gallery`)),title:T(`gallery`),type:`button`,children:[(0,$.jsx)(wt,{}),(0,$.jsx)(Mg,{children:T(`gallery`)})]}),!l.includes(`history`)&&(0,$.jsxs)(Ag,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>b(`history`,ci(e)),...mg(e=>se(e,`history`)),title:T(`history`),type:`button`,children:[(0,$.jsx)(Bt,{}),(0,$.jsx)(Mg,{children:T(`history`)})]})]}),x.filter(e=>!d.includes(e.kind)).map(a=>(0,$.jsxs)(Dg,{children:[(0,$.jsxs)(Ag,{as:`div`,$active:!1,children:[(0,$.jsx)(jg,{children:(0,$.jsx)(Jr,{panel:a,size:16})}),(0,$.jsx)(Mg,{children:T(a.title)})]}),(0,$.jsx)(Og,{children:(0,$.jsxs)(kg,{"data-scrollbar":`none`,children:[a.kind===`quick`&&Yr(a,e,E).map(e=>(0,$.jsxs)(Ag,{$active:ae&&j(i,e.path),"data-sidebar-active":ae&&j(i,e.path)?`true`:void 0,onClick:t=>y(e.path,ci(t)),...mg(t=>ce(t,e.path,!0,{onOpen:()=>y(e.path,!1),onOpenInNewTab:()=>y(e.path,!0),remove:v?{label:`remove_from_quick_access`,onSelect:()=>k(a,e.path)}:void 0})),title:e.path,type:`button`,children:[(0,$.jsx)(ic,{place:e}),(0,$.jsx)(Mg,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=wa(re,e.path);return(0,$.jsxs)(Ag,{$active:ae&&j(i,e.path),onClick:t=>e.isDirectory?y(e.path,ci(t)):void or(e.path),...mg(t=>ce(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?y(e.path,!1):void or(e.path),onOpenInNewTab:e.isDirectory?()=>y(e.path,!0):void 0})),title:e.path,type:`button`,children:[t&&re.useIcons?(0,$.jsx)(ic,{place:t}):(0,$.jsx)(il,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Mg,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,$.jsx)(yg,{historyVersion:c,onNavigate:y,onPathMenu:ce}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,$.jsxs)(Ag,{$active:ae&&j(i,e.name),onClick:t=>y(e.name,ci(t)),...mg(t=>ce(t,e.name,!0,{favorite:!1,onOpen:()=>y(e.name,!1),onOpenInNewTab:()=>y(e.name,!0)})),title:e.name,type:`button`,children:[(0,$.jsx)(rt,{}),(0,$.jsxs)(Mg,{children:[u(e),(0,$.jsxs)(Ng,{children:[Ee(e.freeSpace),` free`]}),(0,$.jsx)(Pg,{duration:130,ratio:t,tone:m(t)})]})]},e.name)}),a.kind===`favorites`&&(0,$.jsx)(xg,{favorites:E?.favorites??[],onNavigate:y,onPathMenu:ce}),a.kind===`share`&&(0,$.jsx)(bg,{onNavigate:y,onPathMenu:ce}),a.kind===`folder`&&(0,$.jsx)(Sg,{onNavigate:y,onPathMenu:ce,path:a.path||o})]})})]},a.id)),!l.includes(`settings`)&&(0,$.jsx)(Eg,{children:(0,$.jsxs)(Ag,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>b(`settings`,ci(e)),...mg(e=>se(e,`settings`)),title:T(`settings`),type:`button`,children:[(0,$.jsx)(bt,{}),(0,$.jsx)(Mg,{children:T(`settings`)})]})})]}),C&&(0,$.jsx)(Fi,{items:C.items,onClose:()=>w(null),x:C.x,y:C.y})]})}var _g=10,vg=40;function yg({historyVersion:e=0,onNavigate:t,onPathMenu:n}){let r=H(),[i,a]=(0,X.useState)(null),o=Ca();return(0,X.useEffect)(()=>{Vn().then(a,()=>a([]))},[e]),(i??[]).slice(0,15).map(e=>{let i=wa(o,e.path);return(0,$.jsxs)(Ag,{$active:!1,onClick:n=>t(e.path,ci(n)),...mg(r=>n(r,e.path,!0,{onOpen:()=>t(e.path,!1),onOpenInNewTab:()=>t(e.path,!0)})),title:g(r,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[i&&o.useIcons?(0,$.jsx)(ic,{place:i}):(0,$.jsx)(il,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(Mg,{children:i?.name||e.name})]},e.path)})}function bg({onNavigate:e,onPathMenu:t}){let n=H(),[r,i]=(0,X.useState)(null);(0,X.useEffect)(()=>{fi().then(i,()=>i([]))},[]),(0,X.useEffect)(()=>U.on(e=>{e.type===`share.peers`&&fi().then(i,()=>void 0)}),[]);let a=(r??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return a.length===0?(0,$.jsx)(Ag,{as:`div`,$active:!1,children:(0,$.jsx)(Mg,{children:n(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:a.map(({peer:n,share:r})=>(0,$.jsxs)(Ag,{$active:!1,onClick:t=>e(b(n.id,r.id),ci(t)),...mg(i=>t(i,b(n.id,r.id),!0,{local:!1,favorite:!1,onOpen:()=>e(b(n.id,r.id),!1),onOpenInNewTab:()=>e(b(n.id,r.id),!0)})),title:`${n.name} · ${r.name}`,type:`button`,children:[(0,$.jsx)(et,{size:16}),(0,$.jsxs)(Mg,{children:[r.name,(0,$.jsx)(Ng,{children:n.name})]})]},`${n.id}:${r.id}`))})}function xg({favorites:e,onNavigate:t,onPathMenu:n}){let r=H(),i=Ca();return e.length===0?(0,$.jsx)(Ag,{as:`div`,$active:!1,children:(0,$.jsx)(Mg,{children:r(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let r=wa(i,e.path);return(0,$.jsxs)(Ag,{$active:!1,onClick:n=>e.isDirectory?t(e.path,ci(n)):void or(e.path),...mg(r=>n(r,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?t(e.path,!1):void or(e.path),onOpenInNewTab:e.isDirectory?()=>t(e.path,!0):void 0})),title:e.path,type:`button`,children:[r&&i.useIcons?(0,$.jsx)(ic,{place:r}):(0,$.jsx)(il,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Mg,{children:r?.name||e.name})]},e.path)})})}function Sg({path:e,onNavigate:t,onPathMenu:n}){let[r,i]=(0,X.useState)(null);(0,X.useEffect)(()=>{e&&(i(null),$n(e,!1).then(i,()=>i(null)))},[e]),(0,X.useEffect)(()=>{if(e&&U.available)return Qi(`fs.changed`,t=>{typeof t?.path==`string`&&j(t.path,e)&&$n(e,!1,!1,0,void 0,void 0,!0).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,_g),s=a.filter(e=>!e.isDirectory).slice(0,vg);return(0,$.jsxs)($.Fragment,{children:[o.map(e=>(0,$.jsx)(Cg,{entry:e,onNavigate:t,onPathMenu:n},e.fullPath)),s.map(e=>(0,$.jsx)(Cg,{entry:e,onNavigate:t,onPathMenu:n},e.fullPath))]})}function Cg({entry:e,onNavigate:t,onPathMenu:n}){let r=Ca(),i=wa(r,e.fullPath);return(0,$.jsxs)(Ag,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,ci(n)):void or(e.fullPath),...mg(r=>n(r,e.fullPath,e.isDirectory,{onOpen:()=>e.isDirectory?t(e.fullPath,!1):void or(e.fullPath),onOpenInNewTab:e.isDirectory?()=>t(e.fullPath,!0):void 0})),title:e.fullPath,type:`button`,children:[i&&r.useIcons?(0,$.jsx)(ic,{place:i}):(0,$.jsx)(il,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(Mg,{children:i?.name||e.name})]})}var wg=V.aside`
    position: absolute;
    z-index: 20;
    top: 8px;
    bottom: 8px;
    left: 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 52px;
    padding: 10px 8px;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), 0.78);
    backdrop-filter: blur(16px) saturate(115%);
    -webkit-backdrop-filter: blur(16px) saturate(115%);
    box-shadow: var(--shadow-float);
    transition: width 150ms ease, padding 150ms ease, box-shadow 150ms ease, background 150ms ease;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.52);
    }

    &::-webkit-scrollbar {
        display: none;
    }

    &:hover,
    &:focus-within {
        width: 228px;
        padding: 10px 10px;
        background: rgba(var(--bg-rgb), 0.90);
        box-shadow: var(--shadow-menu), 0 0 28px rgba(var(--accent-secondary-rgb), 0.06);
        overflow-y: auto;
        scrollbar-width: none;
    }

    &:not(:hover):not(:focus-within) ${()=>Ng},
    &:not(:hover):not(:focus-within) ${()=>Pg} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Tg=V.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Eg=V(Tg)`
    margin-top: auto;
`,Dg=V.div`
    display: flex;
    flex-direction: column;
`,Og=V.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${wg}:hover ${Dg}:hover > &,
    ${wg}:focus-within ${Dg}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,kg=V.div`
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
`,Ag=V.button`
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
`,jg=V.span`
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
`,Mg=V.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ng=V.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Pg=V(ze)`
    margin-top: 1px;
`;function Fg({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=H(),o=tp(),s=(0,X.useRef)(null),c=r;return je(s,()=>c(!1),{enabled:n}),(0,$.jsxs)(Ig,{ref:s,children:[(0,$.jsx)(Be,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)(Xe,{size:15})}),n&&(0,$.jsxs)(F,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(xe,{children:[(0,$.jsxs)(me,{children:[(0,$.jsx)(Xe,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(Oe,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),e.length===0?(0,$.jsx)(Vg,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(Ae,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Zf(n);return(0,$.jsxs)(Lg,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)($f,{location:n}),(0,$.jsxs)(Rg,{children:[(0,$.jsx)(zg,{children:o(n)}),(0,$.jsx)(Bg,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Ig=V.div`
    position: relative;
    display: flex;
`,Lg=V.button`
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
`,Rg=V.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,zg=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bg=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vg=V.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Hg({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=H(),l=(0,X.useRef)(null),u=s;return je(l,()=>u(!1),{enabled:o}),(0,$.jsxs)(Wg,{ref:l,children:[(0,$.jsx)(Be,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,$.jsx)(ct,{size:15})}),o&&(0,$.jsxs)(F,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,$.jsxs)(xe,{children:[(0,$.jsxs)(me,{children:[(0,$.jsx)(ct,{size:12}),c(`all_tabs`)]}),(0,$.jsx)(Oe,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),(0,$.jsxs)(Ae,{children:[(0,$.jsx)(Gg,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,$.jsxs)(Kg,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,$.jsx)(qg,{children:(0,$.jsx)(Ug,{tab:e})}),(0,$.jsxs)(Jg,{children:[(0,$.jsxs)(Yg,{children:[e.pinned&&(0,$.jsx)(Xg,{children:(0,$.jsx)(Et,{size:9})}),e.title]}),(0,$.jsxs)(Qg,{children:[n&&(0,$.jsxs)($g,{children:[(0,$.jsx)(e_,{$color:n.color}),n.name]}),(0,$.jsx)(Zg,{children:e.path})]})]})]},e.id)}),(0,$.jsx)(Gg,{children:c(`saved_groups`)}),n.length===0?(0,$.jsx)(n_,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,$.jsxs)(Kg,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,$.jsx)(qg,{children:(0,$.jsx)(t_,{$color:e.color})}),(0,$.jsxs)(Jg,{children:[(0,$.jsx)(Yg,{children:e.name}),(0,$.jsx)(Zg,{children:g(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,$.jsxs)(r_,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,$.jsx)(Bt,{size:14}),c(`history`)]})]})]})}function Ug({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)($t,{size:13});case`settings`:return(0,$.jsx)(bt,{size:13});case`recycle`:return(0,$.jsx)(at,{size:13});case`gallery`:return(0,$.jsx)(wt,{size:13});case`history`:return(0,$.jsx)(Bt,{size:13});default:return e.archive?(0,$.jsx)(G,{size:13}):(0,$.jsx)(ot,{size:13})}}var Wg=V.div`
    position: relative;
    display: flex;
`,Gg=V.span`
    padding: 9px 12px 5px;
    ${P}
    font-size: 9px;
`,Kg=V.button`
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
`,qg=V.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Jg=V.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Yg=V.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xg=V.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,Zg=V.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qg=V.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,$g=V.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,e_=V.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,t_=V.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,n_=V.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,r_=V.button`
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
`,i_=V.span`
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
`;function a_({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=H(),s=(0,X.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return je(s,()=>i(!1),{enabled:r}),(0,$.jsxs)(s_,{ref:s,children:[(0,$.jsxs)(c_,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?g(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,$.jsx)(zt,{size:13}),l>0&&(0,$.jsx)(i_,{children:l>9?`9+`:l})]}),r&&(0,$.jsxs)(F,{$maxHeight:`396px`,$width:`348px`,children:[(0,$.jsxs)(l_,{children:[(0,$.jsxs)(me,{children:[(0,$.jsx)(zt,{size:12}),o(`status_center`)]}),(0,$.jsxs)(u_,{children:[(0,$.jsx)(d_,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,$.jsx)(Oe,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]})]}),e.length===0?(0,$.jsx)(f_,{children:o(`no_operations_yet`)}):(0,$.jsx)(Ae,{$padding:`4px`,children:e.map(e=>(0,$.jsx)(o_,{onCancel:n,task:e},e.id))})]})]})}function o_({task:e,onCancel:t}){let n=H(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,$.jsxs)(p_,{children:[(0,$.jsxs)(m_,{children:[(0,$.jsx)(h_,{$state:e.state,children:e.state===`done`?(0,$.jsx)(Qe,{size:10}):e.state===`failed`?(0,$.jsx)(tt,{size:10}):(0,$.jsx)(De,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,$.jsx)(g_,{title:e.label,children:e.label}),s&&(0,$.jsx)(__,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,$.jsxs)(__,{children:[Ee(e.bytesDone),` / `,Ee(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(__,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,$.jsx)(v_,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,$.jsx)(tt,{size:9})})]}),o&&(0,$.jsx)(y_,{children:(0,$.jsx)(b_,{$percent:a,$indeterminate:r===0})}),e.error&&(0,$.jsx)(x_,{children:e.error})]})}var s_=V.div`
    position: relative;
    display: flex;
`,c_=V(Be)`
    position: relative;
`,l_=V(xe)`
    gap: 10px;
`,u_=V.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,d_=V.button`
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
`,f_=V.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,p_=V.div`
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
`,m_=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,h_=V.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,g_=V.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,__=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,v_=V.button`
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
`,y_=V.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,b_=V.div`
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
`,x_=V.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function S_(){if(!U.available)return[];try{return(await xn.readBlock(`/history`)).rows.map(e=>{let t=w_(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await U.request(`fs.history.list`)).entries}}async function C_(e){return U.available?(await U.request(`fs.history.undoTo`,{id:e})).ok:!1}function w_(e){return typeof e==`string`?e:``}function T_({open:e,onOpenChange:t,shortcut:r=``}){let i=H(),[a,o]=(0,X.useState)([]),[s,c]=(0,X.useState)(!1),l=(0,X.useRef)(null),u=t,d=()=>void S_().then(o,()=>o([]));(0,X.useEffect)(()=>{if(!e)return;let t=()=>{document.hidden||d()};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[e]),je(l,()=>u(!1),{enabled:e});let f=async e=>{c(!0);try{await C_(e),d()}finally{c(!1)}};return(0,$.jsxs)(O_,{ref:l,children:[(0,$.jsx)(Be,{$active:e,"data-shortcut":r||void 0,onClick:()=>u(!e),title:i(`history`),type:`button`,children:(0,$.jsx)(Bt,{size:14})}),e&&(0,$.jsxs)(F,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(xe,{children:[(0,$.jsxs)(me,{children:[(0,$.jsx)(Bt,{size:12}),i(`history`)]}),(0,$.jsx)(Oe,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),a.length===0?(0,$.jsx)(I_,{children:i(`no_operations_yet`)}):(0,$.jsx)(Ae,{children:a.map(e=>(0,$.jsxs)(k_,{children:[(0,$.jsxs)(A_,{children:[(0,$.jsxs)(j_,{children:[(0,$.jsx)(D_,{label:e.label}),E_(i,e.label)]}),(0,$.jsx)(M_,{children:n(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(N_,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(P_,{children:(0,$.jsx)(F_,{disabled:!e.applied||!e.restorable||s,onClick:()=>void f(e.id),type:`button`,children:i(`undo`)})})]},e.id))})]})]})}function E_(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function D_({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(at,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(dt,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(ln,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(G,{size:13}):e.startsWith(`new`)?(0,$.jsx)(ht,{size:13}):(0,$.jsx)(Tt,{size:13})}var O_=V.div`
    position: relative;
    display: flex;
`,k_=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,A_=V.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,j_=V.span`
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
`,M_=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,N_=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,P_=V.div`
    display: flex;
    justify-content: flex-end;
`,F_=V(Pe)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,I_=V.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,L_=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(L_||{}),R_=[0,1],z_=[1,0],B_=[2,3],V_=[3,2],H_={L:R_,M:z_,Q:B_,H:V_},U_=/^\d*$/,W_=/^[A-Z0-9 $%*+./:-]*$/,G_=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,K_=1,q_=40,J_=3,Y_=3,X_=40,Z_=10,Q_=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],$_=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],ev=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<K_||e>q_)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,L_.Timing),this.setFunctionModule(e,6,e%2==0,L_.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,nv(r,e));this.setFunctionModule(8,7,nv(r,6)),this.setFunctionModule(8,8,nv(r,7)),this.setFunctionModule(7,8,nv(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,nv(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,nv(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,nv(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=nv(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,L_.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,L_.Alignment)}setFunctionModule(e,t,n,r=L_.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==_v(t,n))throw RangeError(`Invalid argument`);let r=$_[n[0]][t],i=Q_[n[0]][t],a=Math.floor(gv(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=vv(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=yv(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(gv(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=nv(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=J_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*X_),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*X_}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=J_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*X_),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*X_}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Y_)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Z_,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function tv(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function nv(e,t){return!!(e>>>t&1)}var rv=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},iv=[1,10,12,14],av=[2,9,11,13],ov=[4,8,16,16];function sv(e,t){return e[Math.floor((t+7)/17)+1]}function cv(e){let t=[];for(let n of e)tv(n,8,t);return new rv(ov,e.length,t)}function lv(e){if(!fv(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);tv(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new rv(iv,e.length,t)}function uv(e){if(!pv(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=G_.indexOf(e.charAt(n))*45;r+=G_.indexOf(e.charAt(n+1)),tv(r,11,t)}return n<e.length&&tv(G_.indexOf(e.charAt(n)),6,t),new rv(av,e.length,t)}function dv(e){return e===``?[]:fv(e)?[lv(e)]:pv(e)?[uv(e)]:[cv(hv(e))]}function fv(e){return U_.test(e)}function pv(e){return W_.test(e)}function mv(e,t){let n=0;for(let r of e){let e=sv(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function hv(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function gv(e){if(e<K_||e>q_)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function _v(e,t){return Math.floor(gv(e)/8)-Q_[t[0]][e]*$_[t[0]][e]}function vv(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=bv(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=bv(n,2)}return t}function yv(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=bv(t,e))}return n}function bv(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function xv(e,t,n=1,r=40,i=-1,a=!0){if(!(K_<=n&&n<=r&&r<=q_)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=_v(o,t)*8,i=mv(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[z_,B_,V_])a&&s<=_v(o,e)*8&&(t=e);let c=[];for(let t of e){tv(t.mode[0],4,c),tv(t.numChars,sv(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=_v(o,t)*8;tv(0,Math.min(4,l-c.length),c),tv(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)tv(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new ev(o,t,u,i)}function Sv(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?dv(e):Array.isArray(e)?[cv(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=xv(c,H_[n],i,a,o,r),u=Cv({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Cv(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=L_.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function wv(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Tv(e,t={}){let n=Sv(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${wv(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${wv(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Ev({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=H(),[a,o]=(0,X.useState)(null),[s,c]=(0,X.useState)(!1),l=(0,X.useRef)(null),u=n;(0,X.useEffect)(()=>{let e=()=>{document.hidden||hi().then(o,()=>void 0)};e();let n=window.setInterval(e,t?2500:5e3);return document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(n),document.removeEventListener(`visibilitychange`,e)}},[t]),je(l,()=>u(!1),{enabled:t});let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>j(t.path,e))??!1;return(0,$.jsxs)(Dv,{ref:l,children:[(0,$.jsxs)(Ov,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,$.jsx)(et,{size:15}),a&&a.shares.length>0&&(0,$.jsx)(i_,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,$.jsxs)(F,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,$.jsxs)(xe,{children:[(0,$.jsxs)(me,{children:[(0,$.jsx)($e,{size:12}),i(`share`)]}),(0,$.jsx)(Oe,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),(0,$.jsxs)(Ae,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,$.jsxs)(kv,{children:[(0,$.jsx)(xt,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,$.jsx)(Pv,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,$.jsx)(Fv,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,$.jsxs)(Iv,{children:[(0,$.jsxs)(Lv,{children:[(0,$.jsx)(Rv,{title:e.path,children:e.name}),(0,$.jsx)(Bv,{disabled:s,onClick:()=>void d(()=>di(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),(0,$.jsx)(zv,{title:e.path,children:e.path}),(0,$.jsxs)(Vv,{children:[(0,$.jsxs)(Hv,{$active:e.mode===`client`,onClick:()=>void d(()=>yi(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(xt,{size:11}),i(`app`)]}),(0,$.jsxs)(Hv,{$active:e.mode===`web`,onClick:()=>void d(()=>yi(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(Je,{size:11}),i(`web`)]})]})]},e.id)),(0,$.jsxs)(Uv,{disabled:s||e.length===0||f,onClick:()=>void d(()=>gi(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,$.jsx)(ht,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,$.jsxs)(Wv,{children:[(0,$.jsxs)(Gv,{children:[(0,$.jsx)(Je,{size:12}),i(`browser_access`)]}),(0,$.jsxs)(jv,{children:[(0,$.jsx)(Mv,{children:a.urls.map(e=>(0,$.jsx)(Kv,{onClick:()=>void yt(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,$.jsx)(Av,{value:a.preferredUrl})]}),(0,$.jsx)(Pv,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var Dv=V.div`
    position: relative;
    display: flex;
`,Ov=V(Be)`
    position: relative;
`,kv=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${tn}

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
`;function Av({value:e}){let t=H(),n=(0,X.useMemo)(()=>Tv(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(Nv,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var jv=V.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Mv=V.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Nv=V.div`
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
`,Pv=V.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,Fv=V.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Iv=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${tn}
`,Lv=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Rv=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zv=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bv=V.button`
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
`,Vv=V.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Hv=V.button`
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
`,Uv=V.button`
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
`,Wv=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Gv=V.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Kv=V.button`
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
`,qv=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Jv=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Yv=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Xv=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),Zv=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Qv=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function $v({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:ee,groups:D=[],selectedTabs:te,onToggleGroup:ne,onTabContextMenu:re,onGroupContextMenu:ie,onTabSelect:ae,onReorderGroup:oe,onReorderToEnd:se,onReorderGroupToEnd:ce,savedGroups:O=[],onRestoreSavedGroup:le,onOpenHistory:k}){let A=H(),j=Gt(),ue=Rt(),[de,M]=(0,X.useState)({left:!1,right:!1}),[N,fe]=(0,X.useState)(null),[pe,me]=(0,X.useState)(null),[he,ge]=(0,X.useState)(null),[_e,ve]=(0,X.useState)(null),[P,ye]=(0,X.useState)(`before`),[F,be]=(0,X.useState)(null),[xe,I]=(0,X.useState)(null),Ce=(0,X.useRef)(null),we=(0,X.useRef)(null),Te=(0,X.useRef)(null),Ee=e.find(e=>e.id===t)?.kind,De=Ee===`files`||Ee===`recycle`||Ee===`gallery`,Oe=(0,X.useCallback)(()=>{let e=we.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;M(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,X.useEffect)(()=>{Oe();let e=we.current;if(!e)return;let t=new ResizeObserver(Oe);return t.observe(e),()=>t.disconnect()},[Oe,e.length]),(0,X.useEffect)(()=>()=>{Ce.current&&window.clearTimeout(Ce.current.timer)},[]),(0,X.useEffect)(()=>{Te.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let ke=e=>we.current?.scrollBy({left:e,behavior:`smooth`}),Ae=()=>{Ce.current&&window.clearTimeout(Ce.current.timer),Ce.current=null,ve(null)},je=(0,X.useRef)(void 0),Me=()=>{window.clearTimeout(je.current),je.current=void 0,ge(null)},Ne=()=>{F||(window.clearTimeout(je.current),je.current=window.setTimeout(()=>ge(null),160))},L=()=>{window.clearTimeout(je.current),je.current=void 0},Pe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ge({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,X.useEffect)(()=>()=>window.clearTimeout(je.current),[]),(0,X.useEffect)(()=>{he&&!D.find(e=>e.id===he.id)?.collapsed&&ge(null)},[D,he]);let Fe=e=>e.groupId?D.find(t=>t.id===e.groupId):void 0,Ie=[],Le=new Map;for(let n of e){let e=Fe(n);if(!e){Ie.push({kind:`tab`,tab:n});continue}let r=Le.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Le.set(e.id,r),Ie.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Re=e=>(0,$.jsxs)(gy,{$active:e.id===t,$dragging:N===e.id,$dropTarget:_e===e.id,$dropAfter:P===`after`,$pinned:!!e.pinned,$selected:te?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!sl(t.dataTransfer)||!ey(e)||(t.preventDefault(),Ce.current?.id===e.id))return;Ae(),ve(e.id);let n=window.setTimeout(()=>{i(e.id),Ce.current=null},500);Ce.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Ce.current?.id===e.id||_e===e.id)&&Ae()},onDragEnd:()=>{fe(null),Ae()},onDragOver:t=>{if(pe||N){if(e.id!==N&&e.groupId!==pe){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(_e!==e.id||P!==r)&&(ve(e.id),ye(r))}t.preventDefault()}else sl(t.dataTransfer)&&ey(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>fe(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(pe)oe?.(pe,e.id,r),me(null);else if(N)s(N,e.id,r,e.groupId??null);else if(ey(e)&&sl(t.dataTransfer)){let{paths:n,move:r}=cl(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}fe(null),Ae()},onClick:t=>{ae?ae(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),re?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Te:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(ty,{tab:e}),!e.pinned&&(0,$.jsx)(_y,{children:e.title}),!e.pinned&&e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(vy,{children:`|`}),(0,$.jsx)(ny,{place:e.partner.place}),(0,$.jsx)(_y,{children:e.partner.title})]}),!e.pinned&&(0,$.jsx)(yy,{"data-shortcut":Zr(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:A(`close_tab`),children:(0,$.jsx)(Yv,{})})]},e.id),ze={onDragOver:e=>{(N||pe)&&e.preventDefault()},onDrop:e=>{(N||pe)&&(e.preventDefault(),pe?(ce?.(pe),me(null)):N&&(se?.(N),fe(null),Ae()))}};return(0,$.jsxs)(ry,{children:[(0,$.jsx)(iy,{children:(0,$.jsx)(xt,{size:19})}),(0,$.jsxs)(ay,{children:[de.left&&(0,$.jsx)(hy,{onClick:()=>ke(-180),title:A(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(qv,{})}),(0,$.jsx)(oy,{"data-scrollbar":`none`,onScroll:Oe,onWheel:e=>{let t=we.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:we,children:Ie.map(t=>t.kind===`group`?(0,$.jsxs)(sy,{$color:t.group.color,children:[(0,$.jsxs)(cy,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Me(),ne?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Me(),ie?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>me(null),onDragOver:e=>{(pe&&pe!==t.group.id||N)&&e.preventDefault()},onDragStart:e=>{me(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(pe){if(pe===t.group.id)return;n.preventDefault(),o&&oe?.(pe,o.id,a),me(null)}else N&&!r.some(e=>e.id===N)&&(n.preventDefault(),o&&s(N,o.id,a,t.group.id),fe(null))},onPointerEnter:e=>Pe(t.group,e.currentTarget),onPointerLeave:Ne,title:t.group.collapsed?A(`expand_group`):A(`collapse_group`),type:`button`,children:[(0,$.jsx)(ly,{style:{background:t.group.color}}),(0,$.jsx)(uy,{children:t.group.name}),(0,$.jsx)(dy,{children:t.group.count}),(0,$.jsx)(fy,{$collapsed:t.group.collapsed,children:(0,$.jsx)(Jv,{})})]}),t.tabs.map(Re)]},`group-${t.group.id}`):Re(t.tab))}),de.right&&(0,$.jsx)(hy,{onClick:()=>ke(180),title:A(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(Jv,{})}),(0,$.jsx)(xy,{"data-shortcut":Zr(E.newTab),onClick:o,title:A(`new_tab`),type:`button`,children:(0,$.jsx)(ht,{size:13})}),(0,$.jsx)(by,{...ze})]}),he&&(()=>{let t=D.find(e=>e.id===he.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,$a.createPortal)((0,$.jsx)(py,{onPointerEnter:L,onPointerLeave:Ne,style:{left:he.left,top:he.top},children:n.map(e=>(0,$.jsxs)(my,{$drop:xe?.id===e.id?xe.after?`after`:`before`:null,$dragging:F===e.id,draggable:!0,onClick:()=>{Me(),i(e.id)},onDragEnd:()=>{be(null),I(null)},onDragOver:t=>{if(!F||F===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(xe?.id!==e.id||xe.after!==r)&&I({id:e.id,after:r}),L()},onDragStart:t=>{be(e.id),t.dataTransfer.effectAllowed=`move`,L()},onDrop:n=>{if(!F||F===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(F,e.id,n.clientY>r.top+r.height/2,t.id),be(null),I(null),L()},type:`button`,children:[(0,$.jsx)(ty,{tab:e}),(0,$.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,$.jsx)(Sy,{...ue,...ze}),(0,$.jsxs)(Cy,{children:[(0,$.jsx)(Ty,{$active:b,"data-shortcut":Zr(E.splitView),disabled:!x,onClick:S,title:A(b?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(ut,{size:15})}),(0,$.jsx)(Ty,{$active:C,"data-shortcut":Zr(E.detailsPanel),disabled:!w,onClick:T,title:A(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(It,{size:15})}),(0,$.jsxs)(wy,{$active:v,"data-shortcut":Zr(E.fileTray),onClick:y,title:A(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)(Yt,{size:14}),_>0&&(0,$.jsx)(i_,{children:_>9?`9+`:_})]}),(0,$.jsx)(Hg,{tabs:e,groups:D,savedGroups:O,onSelect:e=>i(e),onRestoreGroup:e=>le?.(e),onOpenHistory:e=>k?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,$.jsx)(Fg,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Zr(E.closedTabsPanel)}),(0,$.jsx)(T_,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Zr(E.historyPanel)}),(0,$.jsx)(Ev,{currentFolder:ee,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Zr(E.sharePanel)}),(0,$.jsx)(a_,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Zr(E.statusCenter)}),(0,$.jsx)(Se,{...l,disabled:!De,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Zr(E.viewMenu)}),(0,$.jsx)(Ey,{onClick:j.minimize,title:A(`minimize`),type:`button`,children:(0,$.jsx)(Xv,{})}),(0,$.jsx)(Ey,{onClick:j.toggleMaximize,title:j.maximized?A(`restore`):A(`maximize`),type:`button`,children:j.maximized?(0,$.jsx)(Qv,{}):(0,$.jsx)(Zv,{})}),(0,$.jsx)(Dy,{onClick:j.close,title:A(`close`),type:`button`,children:(0,$.jsx)(Yv,{})})]})]})}function ey(e){return e.kind===`files`&&(!re(e.path)||ae(e.path))}function ty({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)($t,{size:13});case`settings`:return(0,$.jsx)(bt,{size:13});case`recycle`:return(0,$.jsx)(at,{size:13});default:return e.archive?(0,$.jsx)(G,{size:13}):(0,$.jsx)(ny,{place:e.place})}}function ny({place:e}){return e?(0,$.jsx)(ic,{place:e,size:13}):(0,$.jsx)(ot,{size:13})}var ry=V.header`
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
`,iy=V.span`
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
`,ay=V.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,oy=V.div`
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
`,sy=V.div`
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
`,cy=V.button`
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
`,ly=V.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,uy=V.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dy=V.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,fy=V.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,py=V.div`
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
`,my=V.button`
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
`,hy=V.button`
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
`,gy=V.button`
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
`,_y=V.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vy=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,yy=V.span`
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
`,by=V.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,xy=V.button`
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
`,Sy=V.div`
    flex: 1;
    min-width: 28px;
`,Cy=V.div`
    display: flex;
    flex-shrink: 0;
`,wy=V.button`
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
`,Ty=V.button`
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
`,Ey=V.button`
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
`,Dy=V(Ey)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Oy(){let[e,t]=(0,X.useState)(null),n=(0,X.useRef)(null),r=(0,X.useRef)(void 0);return(0,X.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,$a.createPortal)((0,$.jsx)(ky,{tooltip:e}),document.body):null}function ky({tooltip:e}){let t=(0,X.useRef)(null),[n,r]=(0,X.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,X.useState)(()=>e.bottom+6);return(0,X.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(Ay,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(jy,{children:e.text}),e.shortcut&&(0,$.jsx)(My,{children:e.shortcut})]})}var Ay=V.div`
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
`,jy=V.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,My=V.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,Ny=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Py(e){return`"${e.replaceAll(`"`,``)}"`}function Fy(e){let t=document.documentElement.style;for(let n of Ny){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Py(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Iy(){return U.available?(await U.request(`app.fonts`)).fonts??[]:[]}var Ly=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],Ry=`yafm.recycle.columns`,zy=`yafm.recycle.preview`,By=`yafm.recycle.mode`,Vy=`yafm.recycle.gridSize`,Hy=`yafm.recycle.iconSize`;function Uy(){let e=Ei(Ry),t=Ly.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function Wy(e){bi(Ry,e)}function Gy(){return Ei(zy)??!0}function Ky(e){bi(zy,e)}function qy(){return Ei(By)===`grid`?`grid`:`list`}function Jy(e){bi(By,e)}function Yy(){return Si(Vy,148)}function Xy(e){Ti(Vy,e)}function Zy(){return Si(Hy,18)}function Qy(e){Ti(Hy,e)}function $y({deviceName:e,code:t,onAccept:n,onReject:r}){let i=H(),a=(0,X.useRef)(null);return eo({onCancel:r,onConfirm:n,initialFocus:a}),(0,$a.createPortal)((0,$.jsx)(zi,{$zIndex:4500,children:(0,$.jsxs)(eb,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(tb,{children:[(0,$.jsx)(et,{size:15}),i(`pair_for_sharing`)]}),(0,$.jsx)(nb,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,$.jsx)(rb,{children:t}),(0,$.jsx)(ib,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(ab,{children:[(0,$.jsx)(ye,{onClick:r,type:`button`,children:i(`reject`)}),(0,$.jsx)(ob,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var eb=V(Ri)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,tb=V(Li)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,nb=V.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,rb=V.div`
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
`,ib=V.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,ab=V(Bi)`
    margin-top: 4px;
`,ob=V(Le)`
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
`,sb=new Map;function cb(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function lb(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function ub(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=cb(e,t);if(r.length===0)return;let i=sb.get(n);i||(i=new Map,sb.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function db(e){sb.delete(e)}function fb(e,t){let n=sb.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=lb(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var pb=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function mb(e){return e?e instanceof HTMLInputElement?!pb.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function hb(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(mb(t))return t;return null}function gb(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function _b(e){e.focus(),document.execCommand(`delete`)}function vb(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function yb(){let e=H(),[t,n]=(0,X.useState)(null);if((0,X.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=hb(e.target)??hb(document.activeElement),r=t?gb(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,$.jsx)(it,{size:14}),disabled:!t.cuttable,onSelect:()=>{Ai(t.text),r&&_b(r)}},{label:e(`copy`),icon:(0,$.jsx)(dt,{size:14}),disabled:!i,onSelect:()=>void Ai(t.text)},{label:e(`paste`),icon:(0,$.jsx)(Pt,{size:14}),onSelect:()=>void Z().then(e=>{r&&e&&vb(r,e)})}]:[{label:e(`copy`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void Ai(t.text)}];return(0,$.jsx)(Fi,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var bb=V.button`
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
`,xb=V.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Sb=`modulepreload`,Cb=function(e){return`/`+e},wb={},Tb=function(e){return e.pathname.endsWith(`.css`)},Eb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Db=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Cb(t,n);let r=s(t),i=Tb(r);return Eb(wb,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Sb,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ob=(0,X.lazy)(()=>Db(()=>import(`./OverviewView-BxlMn9Ye.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),kb=(0,X.lazy)(()=>Db(()=>import(`./SettingsView-j4-2sHv7.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),Ab=(0,X.lazy)(()=>Db(()=>import(`./GalleryView-BD0YJjOf.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),jb=(0,X.lazy)(()=>Db(()=>import(`./RecycleView-Ddbllxyg.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,9,8,6,5]))),Mb=(0,X.lazy)(()=>Db(()=>import(`./HistoryView-1dMQpe3-.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),Nb=0,Pb=new Set;function Fb(e){Pb.add(e),U.send({type:`app.navigate.done`,payload:{path:e}})}var Ib=20,Lb=5e3,Rb=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],zb=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function Bb(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var Vb=4e3,Hb=2e4,Ub=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Wb(e){return e.history[e.index]??Xf(`home`)}function Gb(e){return Zf(Wb(e))??`files`}function Kb(e){let t=Wb(e);return Zf(t)?``:e.listing?.path||t}function qb(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||Gb(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function Jb(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function Yb(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Wn().iconSize,gridSize:e.view?.gridSize||t.gridSize||Wn().gridSize,sort:e.view?.sort??Wn().sort,sortDescending:e.view?.sortDescending??Wn().sortDescending,columns:t.columns??Wn().columns??[]}}function Xb(e=Xf(`home`)){return Nb+=1,{id:`tab-${Nb}`,listing:null,loading:!Zf(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Zb(e){let t=Ue(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Qb(e){return re(e)?er(e):void 0}function $b(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return g(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:Ee(n)})}function ex(e,t){return e.fullPath===t.fullPath&&e.isDirectory===t.isDirectory&&e.size===t.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem&&e.linkCount===t.linkCount&&e.iconSource===t.iconSource&&e.linkTarget===t.linkTarget&&e.linkValid===t.linkValid&&e.isEncrypted===t.isEncrypted}function tx(e,t,n){if(!e||!j(e.path,t.path)||e.entries.length<=t.entries.length||e.view?.sort!==t.view?.sort||e.view?.sortDescending!==t.view?.sortDescending)return t;let r=new Set(t.entries.map(e=>z(e.fullPath))),i=e.entries.length-1;for(;i>=0&&!r.has(z(e.entries[i].fullPath));)i--;if(i<0)return t;let a=new Map;for(let t=0;t<=i&&a.size<r.size;t++){let n=e.entries[t],i=z(n.fullPath);r.has(i)&&a.set(i,n)}let o=[],s=!1;for(let e of t.entries){let t=a.get(z(e.fullPath));if(!t){o.push(e);continue}let n=ex(t,e);o.push(n?t:e),n||(s=!0)}let c=[...o,...e.entries.slice(i+1)];c.length>t.total&&(c.length=Math.max(t.total,0));let l=c.length===e.entries.length&&c.every((t,n)=>t===e.entries[n]);return{...t,entries:l?e.entries:c,signature:l?e.signature:e.signature+1,ordered:s&&(n.sort===`modified`||n.sort===`created`)?!1:t.ordered,folderSizes:{...e.folderSizes,...t.folderSizes},counts:{...e.counts,...t.counts}}}function nx(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function rx(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function ix(){let e=H(),[t,n]=(0,X.useState)(()=>[Xb()]),[r,a]=(0,X.useState)(()=>t[0].id),[s,l]=(0,X.useState)(()=>new Set([t[0].id])),u=(0,X.useRef)(t[0].id),[d,m]=(0,X.useState)([]),[h,_]=(0,X.useState)([]),[v,y]=(0,X.useState)(null),[b,x]=(0,X.useState)(null),[C,w]=(0,X.useState)(null),[T,E]=(0,X.useState)(()=>{let e=Si(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[ee,D]=(0,X.useState)(!1),[te,ne]=(0,X.useState)(!1),[ie,se]=(0,X.useState)(!1),ce=(0,X.useRef)(null),le=(0,X.useRef)(null),[k,A]=(0,X.useState)([]),[ue,de]=(0,X.useState)([]),[M,fe]=(0,X.useState)(null),[pe,me]=(0,X.useState)(null),[he,ge]=(0,X.useState)(null),_e=Qt(),ve=wr(),[P,ye]=(0,X.useState)(null);(0,X.useEffect)(()=>(br(e=>ye(e)),()=>br(null)),[]),(0,X.useEffect)(()=>{if(!P)return;let t=null,n=!0;return ga(P.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:_a(e)},()=>void 0),()=>{n=!1,_a(t)}},[P]);let[F,xe]=(0,X.useState)(Di),[Se,I]=(0,X.useState)(0),[Ce,we]=(0,X.useState)(0),[Te,Ee]=(0,X.useState)(0),[De,Oe]=(0,X.useState)(null),ke=(0,X.useRef)(0),[Ae,je]=(0,X.useState)(Di),[Me,Ne]=(0,X.useState)(0),[L,Pe]=(0,X.useState)(0),[Fe,Ie]=(0,X.useState)(0),[Le,Re]=(0,X.useState)(0),ze=(0,X.useRef)(Le);ze.current=Le;let[Be,He]=(0,X.useState)([]),[We,Ke]=(0,X.useState)(10),[R,qe]=(0,X.useState)(null),Xe=Ye(Ve(R?.themeMode)),Ze=(0,X.useMemo)(()=>(R?.favorites??[]).map(e=>z(e.path)),[R?.favorites]),[Qe,$e]=(0,X.useState)(0),[B,et]=(0,X.useState)(()=>si()),[nt,rt]=(0,X.useState)(0),[it,ot]=(0,X.useState)(0),[st,ct]=(0,X.useState)(0),[ut,ft]=(0,X.useState)(!0),[pt,mt]=(0,X.useState)(()=>{let e=Si(`yafm.preview.width`,320);return e>=220?e:320}),[vt,yt]=(0,X.useState)(null),[xt,V]=(0,X.useState)(null),[St,Ct]=(0,X.useState)({kind:null,info:null}),[Dt,kt]=(0,X.useState)(`primary`),[At,Mt]=(0,X.useState)(null),[Nt,Pt]=(0,X.useState)(null),[Ft,It]=(0,X.useState)(null),[Lt,Rt]=(0,X.useState)(null),[zt,Ht]=(0,X.useState)(null),[Ut,Gt]=(0,X.useState)(null),[Kt,qt]=(0,X.useState)({primary:0,secondary:0}),[Jt,Xt]=(0,X.useState)({primary:null,secondary:null}),[Zt,$t]=(0,X.useState)(null),[en,W]=(0,X.useState)([]),[tn,rn]=(0,X.useState)({}),[an,on]=(0,X.useState)(!1),[cn,un]=(0,X.useState)(null),fn=(0,X.useRef)(null),[pn,hn]=(0,X.useState)(null),[gn,vn]=(0,X.useState)(null),xn=(0,X.useRef)([]),En=(0,X.useRef)([]),[On,kn]=(0,X.useState)([]),[An,jn]=(0,X.useState)([]),[In,Ln]=(0,X.useState)(!1),[zn,Vn]=(0,X.useState)(Uy),[Gn,Jn]=(0,X.useState)(Gy),[Qn,rr]=(0,X.useState)(qy),[ar,lr]=(0,X.useState)(Yy),[ur,dr]=(0,X.useState)(Zy),fr=(0,X.useCallback)(e=>{Vn(e),Wy(e)},[]),pr=(0,X.useCallback)(e=>{Jn(e),Ky(e)},[]),mr=(0,X.useCallback)(e=>{e.mode&&(rr(e.mode),Jy(e.mode)),e.gridSize!==void 0&&(lr(e.gridSize),Xy(e.gridSize)),e.iconSize!==void 0&&(dr(e.iconSize),Qy(e.iconSize))},[]),hr=(0,X.useMemo)(()=>In?new Set(An.map(e=>e.path)):new Set,[An,In]),[gr,yr]=(0,X.useState)(!1),[xr,Sr]=(0,X.useState)([]),[Tr,jr]=(0,X.useState)(null),Mr=(0,X.useRef)(0),[Pr,Fr]=(0,X.useState)(()=>{let e=Ei(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?Jb({x:e.x,y:e.y}):Jb({x:Math.max(20,window.innerWidth-340),y:110})}),K=(0,X.useCallback)(()=>{Fr(e=>Jb(e)),yr(!0)},[]),q=t.find(e=>e.id===r)??t[0],J=Gb(q),Lr=Wb(q),Rr=Kb(q),Vr=J===`files`?q.listing?.parent??i(Rr):null,Hr=q.splitWith?t.find(e=>e.id===q.splitWith):void 0,Wr=J===`files`&&Hr!==void 0,Kr=ee||te,Jr=Hr?Kb(Hr):``,Yr=Hr?Hr.listing?.parent??i(Jr):null,Xr=Wr&&Hr&&Dt===`secondary`?Hr:q,$r=R?.defaultView??Wn(),ti=Yb(Xr,$r);(0,X.useEffect)(()=>{be(R?.accentColor,R?.secondaryColor,Xe)},[R?.accentColor,R?.secondaryColor,Xe]),(0,X.useEffect)(()=>{Fy(R?.fonts)},[R?.fonts]),(0,X.useEffect)(()=>{oe(R?.timeFormat,R?.timeFormatPattern),Ge(R?.relativeTime,R?.relativeTimeWindowMinutes)},[R?.timeFormat,R?.timeFormatPattern,R?.relativeTime,R?.relativeTimeWindowMinutes]),(0,X.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!R?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[R?.backgroundSource]),(0,X.useEffect)(()=>(Mn(e=>new Promise(t=>{jr({id:++Mr.current,prompt:e,resolve:t})})),()=>Mn(null)),[]),(0,X.useEffect)(()=>{kt(`primary`)},[r]),(0,X.useEffect)(()=>{je(Di),Pe(0),Ie(0)},[J]),(0,X.useEffect)(()=>{Pe(0)},[Ae.query,Ae.matchCase,Ae.regex]),(0,X.useEffect)(()=>{Pe(e=>Fe===0?0:Math.min(e,Fe-1))},[Fe]);let ni=ti.columns.includes(`linkCount`),ri=(0,X.useMemo)(()=>{let e={},t=ai(R),n={};for(let[e,t]of Object.entries(R?.placeNames??{}))n[z(e)]=t;for(let t of k)e[z(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=z(t),i=k.find(e=>z(e.path)===r);e[r]={name:n[r]??i?.name??(Ue(t)||t),path:t,kind:`folder`,icon:i?.icon??R?.placeIcons?.[t]??null}}return e},[k,R]),ii=Gf(),di=(0,X.useMemo)(()=>({places:ri,useIcons:R?.systemIcons===!1}),[ri,R?.systemIcons]),fi=R?.defaultView?.showImages??Wn().showImages,mi=R?.defaultView?.imageStripHeight??Wn().imageStripHeight,hi=J===`home`?(0,$.jsx)(jt,{size:13}):J===`settings`?(0,$.jsx)(bt,{size:13}):J===`recycle`?(0,$.jsx)(at,{size:13}):J===`gallery`?(0,$.jsx)(wt,{size:13}):J===`history`?(0,$.jsx)(Bt,{size:13}):void 0,gi=F.open&&F.query.length>0,vi=(0,X.useDeferredValue)(F),yi=Xr.listing,[xi,Ci]=(0,X.useState)(!1),[wi,Oi]=(0,X.useState)(null),ki=(0,X.useRef)(null),Ai=(0,X.useRef)(0),ji=(0,X.useRef)(``),Mi=(0,X.useRef)(null),Ni=(0,X.useRef)(0),Pi=(0,X.useRef)(null),Ii=(0,X.useRef)(null),Li=gi&&(yi?.entries.length??0)>8e3&&!xi&&Zl(),Ri=(0,X.useMemo)(()=>{if(!Li||!yi)return null;let e=[yi.path,yi.signature,di],t=Pi.current,n=t!==null&&e.length===t.shape.length&&e.every((e,n)=>e===t.shape[n]),r=t!==null&&n&&t.entries.length<=yi.entries.length&&(t.entries.length===0||t.entries[0]===yi.entries[0]&&t.entries[t.entries.length-1]===yi.entries[t.entries.length-1]);if(t&&r)return yi.entries.length>t.entries.length&&Kl(t.labels,yi.entries,t.entries.length,yi.entries.length,di),t.entries=yi.entries,{labels:t.labels,generation:t.generation,count:yi.entries.length};let i=Gl(yi.entries,di),a=++Ni.current;return Pi.current={shape:e,entries:yi.entries,labels:i,generation:a},{labels:i,generation:a,count:yi.entries.length}},[Li,yi?.entries,yi?.path,yi?.signature,di]),zi=(0,X.useMemo)(()=>({searching:!0,query:{query:vi.query,matchCase:vi.matchCase,regex:vi.regex},mode:`dim`,sort:`name`,descending:!1,ordered:!1,matchOnly:!0}),[vi.query,vi.matchCase,vi.regex]),Bi=(0,X.useMemo)(()=>Il(zi),[zi]),Vi=(0,X.useRef)(Ri);Vi.current=Ri,(0,X.useEffect)(()=>{if(!Li||ki.current)return;let e=eu(e=>{e.generation===Vi.current?.generation&&e.request===Ai.current&&Oi({generation:e.generation,request:e.request,specKey:ji.current,matched:e.matched})},()=>Ci(!0));e?(ki.current=e,Mi.current=null,Oi(null)):Ci(!0)},[Li]),(0,X.useEffect)(()=>{let e=ki.current;if(!Li||!e||!Ri)return;let t=Mi.current;!t||t.generation!==Ri.generation?(e.snapshot(Ri.generation,{labels:Ri.labels}),Mi.current={generation:Ri.generation,length:Ri.count}):t.length<Ri.count?(e.append(Ri.generation,{labels:Ri.labels.slice(t.length,Ri.count)}),Mi.current={generation:Ri.generation,length:Ri.count}):t.length>Ri.count&&(e.snapshot(Ri.generation,{labels:Ri.labels}),Mi.current={generation:Ri.generation,length:Ri.count})},[Li,Ri?.generation,Ri?.count]),(0,X.useEffect)(()=>{let e=ki.current;if(!Li||!e||!Ri)return;let t=++Ai.current;ji.current=Bi,e.query(Ri.generation,t,zi)},[Li,Ri?.generation,Ri?.count,zi,Bi]),(0,X.useEffect)(()=>()=>{ki.current?.dispose(),ki.current=null,Mi.current=null},[]),(0,X.useEffect)(()=>{gi||(Ii.current=null)},[gi]);let Hi=(0,X.useMemo)(()=>{if(!gi||!yi)return[];let e=yi.entries;if(Li){let t=Ri,n=wi;if(t&&n&&n.generation===t.generation&&n.specKey===Bi&&n.matched.length===e.length){let r=[];for(let t=0;t<e.length;t++)n.matched[t]===1&&r.push(e[t].fullPath);return Ii.current={entries:e,generation:t.generation,hits:r},r}let r=Ii.current;return r!==null&&Ri!==null&&r.generation===Ri.generation&&r.entries.length<=e.length&&(r.entries===e||r.entries.length===0||r.entries[0]===e[0]&&r.entries[r.entries.length-1]===e[r.entries.length-1])&&r?r.hits:[]}let t={query:vi.query,matchCase:vi.matchCase,regex:vi.regex},n=[];for(let r of e)Ml(Hl(r,di),t)&&n.push(r.fullPath);return n},[gi,vi,yi,di,Li,Ri,Bi,wi]);(0,X.useEffect)(()=>{I(0)},[F.query,F.matchCase,F.regex,Xr.listing?.path]);let Ui=Hi.length===0?-1:Math.min(Se,Hi.length-1);(0,X.useEffect)(()=>{l(e=>e.has(r)?e:new Set([r]))},[r]);let Ki=(0,X.useRef)(null),qi=(0,X.useRef)(Xr.id);qi.current=Xr.id;let Ji=Xr.id,Yi=Wb(Xr);(0,X.useEffect)(()=>{let e=Ki.current;if(!e)return;let t=t=>ub(e,t.target,qi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Xi=(0,X.useRef)(null);(0,X.useEffect)(()=>{let e=Xi.current;Xi.current={id:Ji,location:Yi},e&&e.id===Ji&&e.location!==Yi&&db(Ji)},[Ji,Yi]),(0,X.useEffect)(()=>{let e=Ki.current;if(e)return fb(e,Ji)},[Ji,Yi]);let Zi=(0,X.useCallback)(()=>{xe(e=>({...e,open:!1,query:``})),I(0)},[]),$i=(0,X.useCallback)(()=>{xe(e=>({...e,open:!0})),we(e=>e+1)},[]),ta=(0,X.useCallback)(()=>{je(e=>({...e,open:!0})),Ne(e=>e+1)},[]),na=(0,X.useCallback)(()=>{je(Di),Pe(0),Ie(0)},[]),ra=(0,X.useCallback)(e=>{Pe(t=>Fe===0?0:(Math.min(t,Fe-1)+e+Fe)%Fe)},[Fe]),ia=(0,X.useCallback)(e=>{xe(t=>({...t,open:!0,query:t.open?t.query+e:e})),we(e=>e+1)},[]),aa=(0,X.useCallback)(e=>{I(t=>Hi.length===0?0:(Math.min(t,Hi.length-1)+e+Hi.length)%Hi.length)},[Hi.length]),Z=(0,X.useRef)({tabs:t,activeId:r,activePane:Dt});Z.current={tabs:t,activeId:r,activePane:Dt};let oa=(0,X.useRef)(R);oa.current=R;let sa=(0,X.useRef)(!1),ca=(0,X.useRef)([]),la=(0,X.useCallback)((e,t)=>{n(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),ua=(0,X.useRef)(new Map),da=(0,X.useCallback)(e=>{let t=(ua.current.get(e)??0)+1;return ua.current.set(e,t),()=>ua.current.get(e)===t},[]),fa=(0,X.useRef)(new Map),ba=(0,X.useRef)(new Map),xa=(0,X.useRef)(new Map),Ca=(0,X.useCallback)((e,t)=>{let n=xa.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Ea=(0,X.useCallback)(e=>{let t=fa.current.get(e.path),n=ba.current.get(e.path),r=Ca(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Ca]),Da=(0,X.useCallback)((e,t)=>{U.available&&t&&e===qb(Z.current)&&U.send({type:`fs.focus`,payload:{path:t}})},[]),Oa=(0,X.useCallback)(async(e,t,n)=>{if(!(t&&S(t)))try{let r=(await Yn(t,ni)).listing;if(!n()||!r)return;la(e,e=>e.loading?{listing:Ea({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[ni,la,Ea]),ka=(0,X.useRef)(new Map),Aa=(0,X.useCallback)(async(e,t,n=!1)=>{let r=da(e);Zi(),Da(e,t);let a=!n||!Z.current.tabs.find(t=>t.id===e)?.listing,s=!n&&t!==void 0;la(e,e=>{if(!s)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&j(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{a&&Oa(e,t,r);let i=t&&S(t)?await _i(t,n?Z.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await $n(t,!0,ni,ze.current,t?Qb(t):void 0,e,n);if(!r())return;if(i.unchanged){la(e,()=>({loading:!1}));return}la(e,e=>({listing:Ea(n&&e.listing?tx(e.listing,i,Yb(e,$r)):i),view:i.view??null,loading:!1,fresh:!1,history:s?e.history.map((t,n)=>n===e.index?i.path:t):e.history,index:e.index})),!n&&!S(i.path)&&_n(i.path).then(()=>$e(e=>e+1))}catch(a){if(!r())return;let s=Z.current.tabs.find(t=>t.id===e),l=t&&t.length>0?t:s?Kb(s):``,u=i(l),d=c(a);if(l&&Xn(d)){let i=o(l),a=await Br(i,!!er(i));if(a){Un(i,a),r()&&Q(e,t,n);return}}la(e,e=>({listing:{path:l,parent:u,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:d,...n?{}:{history:[...e.history.slice(0,e.index+1),l],index:e.index+1}}))}},[da,ni,la,Da,Zi,Oa,$r,Ea]),Q=(0,X.useCallback)((e,t,n=!1)=>{let r=Aa(e,t,n).finally(()=>{ka.current.get(e)===r&&ka.current.delete(e)});return ka.current.set(e,r),r},[Aa]),ja=(0,X.useRef)(new Set),Ma=(0,X.useRef)(new Set),Na=(0,X.useCallback)((e,t,n)=>Ma.current.has(e)?Gi(t,n):t,[]),Pa=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||Gb(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||Fa.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(ja.current.add(i))try{let i=await cr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);la(e,a=>{let o=a.listing;if(!o||!j(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...Ca(o.path,i.entries)],c=i.total,l=Na(e,s,Yb(t,$r));return c>0&&l.length>=c&&Ma.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{ja.current.delete(i)}},[Ca,la,Na,$r]),Fa=(0,X.useRef)(new Set),Ia=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&Gb(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&Fa.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await cr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(Vb,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(Ca(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;la(e,r=>{let a=r.listing;return!a||!j(a.path,n.path)||a.entries.length!==n.entries.length?{}:(Ma.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{Fa.current.delete(e)}},[Ca,la]),La=(0,X.useCallback)(async e=>{await Ia(e)},[Ia]),Ra=Xr.id,za=Gb(Xr),Ba=Xr.listing?.entries.length??0,Va=Xr.listing?.total??0;(0,X.useEffect)(()=>{F.open&&F.query.length!==0&&(za!==`files`||Ba>=Va||Ia(Ra))},[F.open,F.query,Ra,za,Ba,Va,Ia]),(0,X.useEffect)(()=>{if(ti.mode!==`grid`||za!==`files`||Ba>=Va||Va>Hb||S(Xr.listing?.path??``))return;let e=window.setTimeout(()=>void Ia(Ra),300);return()=>window.clearTimeout(e)},[ti.mode,Ra,za,Ba,Va,Ia,Xr.listing?.path]);let Ha=(0,X.useCallback)((e,t)=>{let n=Qf(t);n&&(Zf(n)?(Zi(),da(e),la(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[da,Q,la,Zi]),Ua=(0,X.useCallback)(async(e,t,n)=>{if(Zi(),Zf(t)){da(e),la(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=da(e);Da(e,t),la(e,()=>({index:n,listing:null,loading:!0,error:null}));try{S(t)||Oa(e,t,r);let n=S(t)?await _i(t):await $n(t,!0,ni,ze.current,Qb(t),e);if(!r())return;la(e,()=>({listing:Ea(n),view:n.view??null,loading:!1}))}catch(a){if(!r())return;let s=c(a);if(Xn(s)){let i=o(t),a=await Br(i,!!er(i));if(a){Un(i,a),r()&&Ua(e,t,n);return}}la(e,()=>({listing:{path:t,parent:i(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c(a)}))}},[da,ni,la,Da,Zi,Oa,Ea]),Wa=(0,X.useCallback)((e,t=!0,r=!0)=>{let{tabs:i,activeId:o}=Z.current,s=(r?i.find(e=>e.id===o&&!e.hidden):void 0)?.group,c={...Xb(e??Xf(`home`)),group:s};return n(e=>{if(!s||!e.some(e=>e.group===s))return[...e,c];let t=e.reduce((e,t,n)=>t.group===s?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&a(c.id),e&&!Zf(e)&&Q(c.id,e),c.id},[Q]),Ga=(0,X.useCallback)(e=>{for(let t of Z.current.tabs)Gb(t)===`files`&&j(Kb(t),e)&&Q(t.id,e,!0)},[Q]),Ka=(0,X.useCallback)((e,t)=>{let n=Ue(t);for(let r of Z.current.tabs)r.listing?.entries.some(t=>j(t.fullPath,e))&&la(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>j(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[la]),qa=(0,X.useRef)([]);(0,X.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&re(t)&&e.add(z(o(t)))}let n=qa.current.filter(t=>!e.has(t));qa.current=[...e],n.length>0&&Kn(n)},[t]);let Ja=(0,X.useCallback)((e,t=!1)=>{t?Wa(Xf(e)):Ha(Z.current.activeId,Xf(e))},[Wa,Ha]),Ya=(0,X.useCallback)(()=>{let e=fn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Za=(0,X.useCallback)(e=>{let{tabs:t,activeId:r}=Z.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let o=t.filter(e=>i.has(e.id));if(o.length===0)return;let s=!1;for(let e of o)e.hidden||(s=!0,En.current.push(Wb(e)),En.current.length>Ib&&En.current.shift());s&&kn([...En.current]);let c=t.filter(e=>!i.has(e.id));if(c.length===0){let e=Xb();n([e]),a(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);n(c),i.has(r)&&a(c[Math.min(l,c.length-1)].id)},[]),Qa=(0,X.useCallback)(e=>Za([e]),[Za]),$a=(0,X.useCallback)(()=>{let e=En.current.pop();if(!e)return;kn([...En.current]);let t={...Xb(e),fresh:!1};n(e=>[...e,t]),a(t.id),Gb(t)===`files`&&Q(t.id,Kb(t))},[Q]),eo=(0,X.useCallback)(e=>{let t=En.current,r=t[e];if(!r)return;t.splice(e,1),kn([...t]);let i={...Xb(r),fresh:!1};n(e=>[...e,i]),a(i.id),Gb(i)===`files`&&Q(i.id,Kb(i))},[Q]),to=(0,X.useCallback)(e=>{let t=Z.current.tabs.find(t=>t.id===e);if(!t)return;let r={...Xb(Wb(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};n(t=>{let n=t.findIndex(t=>t.id===e);return n<0?[...t,r]:[...t.slice(0,n+1),r,...t.slice(n+1)]}),a(r.id),Gb(r)===`files`&&Q(r.id,Kb(r),!0)},[Q]),no=(e,t)=>{if(t.ctrlKey||t.metaKey)l(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),u.current=e;else{if(t.shiftKey&&u.current){let t=Z.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(u.current),r=t.indexOf(e);if(n>=0&&r>=0){l(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),a(e);return}}l(new Set([e])),u.current=e,a(e)}},ro=(0,X.useCallback)((e,t)=>{n(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),io=(t,n)=>{let r={id:Bb(),name:t.trim()||e(`group`),color:n??Rb[d.length%Rb.length],collapsed:!1};return m(e=>[...e,r]),r},ao=(e,t)=>{n(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},so=(e,t)=>m(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),co=(e,t)=>m(n=>n.map(n=>n.id===e?{...n,color:t}:n)),lo=e=>{m(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},uo=e=>{m(t=>t.filter(t=>t.id!==e)),n(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},fo=e=>{let t=Z.current.tabs.filter(t=>t.group===e);m(t=>t.filter(t=>t.id!==e)),t.length>0&&Za(t.map(e=>e.id))},po=e=>{let t=d.find(t=>t.id===e);if(!t)return;let r=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);if(r.length===0)return;let i={id:Bb(),name:t.name,color:t.color,collapsed:!1},o=r.map(e=>({...Xb(Wb(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));m(e=>[...e,i]),n(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...o),r}),a(o[0].id);for(let e of o)Gb(e)===`files`&&Q(e.id,Kb(e),!0)},mo=e=>{let t=d.find(t=>t.id===e);if(!t)return;let n=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(_(e=>[...e,{name:t.name,color:t.color,tabs:n.map(Wb)}]),m(t=>t.filter(t=>t.id!==e)),Za(n.map(e=>e.id)))},ho=e=>{let t=h[e];if(!t)return;let r={id:Bb(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...Xb(e),fresh:!1,group:r.id}));if(i.length!==0){m(e=>[...e,r]),n(e=>[...e,...i]),_(t=>t.filter((t,n)=>n!==e)),a(i[0].id);for(let e of i){if(Gb(e)!==`files`)continue;let t=Kb(e);Q(e.id,t,!0),Zf(t)||_n(t).then(()=>$e(e=>e+1))}}},go=(e,t)=>{if(!h[e]||t.length===0)return;let n=new Set(t),r=Z.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(Wb);r.length!==0&&(_(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Za(t))},_o=e=>{let t={...Xb(),group:e};n(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),m(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),a(t.id)},vo=(e,t,r=!1)=>{n(n=>{let i=n.filter(t=>t.group===e),a=n.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return n;let o=n.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return n;let c=r?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},yo=e=>{n(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},bo=e=>{n(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},xo=(e,t)=>{let n=b;x(null),n&&(n.kind===`rename-group`?so(n.group,e):ao(n.tabs,io(e,t).id))},Co=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>s.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],c=o.length>1,l=o.every(e=>r.find(t=>t.id===e)?.pinned),u=o.filter(e=>r.find(t=>t.id===e)?.group),f=[{label:e(`new_group`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>x({kind:`new-group`,tabs:o})},...d.map(e=>({label:e.name,icon:(0,$.jsx)(sx,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>ao(o,e.id)}))];u.length>0&&f.push({label:e(`remove_from_group`),icon:(0,$.jsx)(tt,{size:14}),separatorBefore:!0,onSelect:()=>ao(o,null)}),h.forEach((t,n)=>{f.push({label:`${t.name} (${t.tabs.length})`,icon:(0,$.jsx)(cx,{$color:t.color}),onSelect:()=>go(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let p=[];return c||p.push({label:e(`duplicate`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>to(i.id)}),p.push({label:c?`${e(l?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,$.jsx)(Et,{size:14}),onSelect:()=>ro(o,!l)}),p.push({label:e(`group`),icon:(0,$.jsx)(Yt,{size:16}),children:f,onSelect:()=>void 0}),p.push({label:c?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,$.jsx)(tt,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)Qa(e)}}),p},wo=(e,t,n)=>{s.has(e)||(l(new Set([e])),u.current=e),y({x:t,y:n,tab:e})},To=t=>{let n=d.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>_o(n.id)},{label:e(`duplicate_group`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>po(n.id)},{label:e(`save_group`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>mo(n.id)},{label:e(`rename_group`),icon:(0,$.jsx)(ln,{size:14}),separatorBefore:!0,onSelect:()=>x({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,$.jsx)(lt,{size:12}),onSelect:()=>lo(n.id)},{label:e(`color`),icon:(0,$.jsx)(Wt,{size:16}),children:Rb.map((t,r)=>({label:e(zb[r]),icon:(0,$.jsx)(sx,{style:{background:t}}),checked:n.color===t,onSelect:()=>co(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,$.jsx)(tt,{size:14}),separatorBefore:!0,onSelect:()=>uo(n.id)},{label:e(`delete_group`),icon:(0,$.jsx)(at,{size:14}),danger:!0,onSelect:()=>fo(n.id)}]:[]},Eo=(0,X.useCallback)((e,t=!1)=>{t?Wa(e):Ha(qb(Z.current),e??Xf(`home`))},[Ha,Wa]),Do=(0,X.useCallback)(e=>{let{tabs:t,activeId:n}=Z.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;a(r[i].id)},[]),Oo=(0,X.useCallback)((e,t)=>{Z.current.tabs.find(t=>t.id===e)?.splitWith===t&&(n(e=>e.filter(e=>e.id!==t)),la(e,()=>({splitWith:void 0})),kt(`primary`))},[la]),ko=(0,X.useCallback)(()=>{ce.current!==null&&window.clearTimeout(ce.current),ce.current=null,le.current=null,ne(!1)},[]),Ao=(0,X.useCallback)(()=>{let e=le.current;ko(),e&&Oo(e.hostId,e.paneId)},[ko,Oo]);(0,X.useEffect)(()=>()=>{ce.current!==null&&window.clearTimeout(ce.current),ce.current=null,le.current=null},[]),(0,X.useEffect)(()=>{if(!ee)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>D(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[ee]);let jo=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,r=e.find(e=>e.id===t);if(!r||Gb(r)!==`files`)return;if(le.current?.hostId===t){ko(),D(!0);return}le.current&&Ao();let i=r.splitWith?e.find(e=>e.id===r.splitWith):void 0;if(i){if(Ot()){Oo(t,i.id);return}le.current={hostId:t,paneId:i.id},ne(!0),ce.current=window.setTimeout(()=>{ce.current=null,le.current=null,Oo(t,i.id),ne(!1)},200);return}let a=Kb(r),o={...Xb(a),hidden:!0};ne(!1),D(!Ot()),n(e=>[...e,o]),la(t,()=>({splitWith:o.id})),Q(o.id,a),kt(`primary`)},[ko,Ao,Q,la,Oo]),Mo=(0,X.useCallback)(e=>{mt(e)},[]),No=(0,X.useCallback)(e=>{Ti(`yafm.preview.width`,e)},[]),Po=(0,X.useCallback)((e,t,n)=>Ct(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Fo=(0,X.useCallback)((e,t)=>Po(`gallery`,e,t),[Po]),Io=(0,X.useCallback)((e,t)=>Po(`recycle`,e,t),[Po]),Lo=(0,X.useCallback)(e=>vn({tabId:r,kind:J,text:e}),[r,J]),Ro=Wr?Dt===`secondary`?xt??vt:vt??xt:vt,zo=Wr&&Dt===`secondary`?Kt.secondary:Kt.primary,Bo=J===`files`?Ro:St.kind===J?St.info:null,Vo=J===`files`?zo>1?g(e,zo,`k_1_item_selected`,`count_items_selected`):void 0:St.kind===J?St.note:void 0,Ho=(0,X.useMemo)(()=>J===`files`&&q.listing?$b(e,q.listing):gn?.tabId===r&&gn.kind===J?gn.text:``,[J,q.listing,r,e,gn]),Uo=J===`files`?q.listing?.git??null:null,Wo=M&&M.platform!==`web`?M:null,Go=!Wo&&!U.available,Ko=(0,X.useRef)(null),qo=e=>{e.preventDefault();let t=Ko.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);se(!0);let r=0,i=-1,a=!1,o=()=>{r=0,i>=0&&E(i)},s=e=>{i=Math.min(Math.max((e.clientX-t.left)/n,.2),.8),a=!0,r===0&&(r=requestAnimationFrame(o))},c=()=>{window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),r!==0&&(cancelAnimationFrame(r),r=0),a&&i>=0&&(E(i),Ti(`yafm.split.ratio`,i)),se(!1)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)},Jo=(e,t,n)=>{t&&Mt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Yo=(0,X.useCallback)((e,t)=>{qt(n=>n[e]===t?n:{...n,[e]:t})},[]),Xo=(0,X.useCallback)(e=>Yo(`primary`,e),[Yo]),Zo=(0,X.useCallback)(e=>Yo(`secondary`,e),[Yo]);(0,X.useEffect)(()=>{J!==`files`&&qt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[J]);let Qo=(e,t)=>{Kt[e]!==0&&Xt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},$o=async(e,t=!1)=>{let n=At;if(Mt(null),!n)return;let r=e===null?await Dr(n.directory,t):await Gr(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Zi(),$t(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},es=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===qb(Z.current));t&&t.index>0&&Ua(t.id,t.history[t.index-1],t.index-1)},[Ua]),ts=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===qb(Z.current));t&&t.index<t.history.length-1&&Ua(t.id,t.history[t.index+1],t.index+1)},[Ua]),ns=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===qb(Z.current));t&&Gb(t)===`files`&&t.listing?.parent&&Eo(t.listing.parent)},[Eo]),rs=(0,X.useRef)(null),is=(0,X.useCallback)(()=>{for(let e of Z.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),as=(0,X.useCallback)(e=>{e.length!==0&&(Sr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),K())},[K]),os=(0,X.useCallback)(async e=>{let t=await Ir(e);t.length!==0&&as(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[as]),ss=(0,X.useCallback)(e=>{let t=new Set(e);Sr(e=>e.filter(e=>!t.has(e.path)))},[]),cs=(0,X.useCallback)(async e=>{let t=oa.current;if(!t)return;let n=await Ir(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>z(e.path))),i=n.filter(e=>!r.has(z(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};qe(a),await tr(a),rt(e=>e+1)},[]),ls=(0,X.useCallback)(async e=>{let t=oa.current;if(!t)return;let n=new Set(e.map(z)),r=(t.favorites??[]).filter(e=>!n.has(z(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};qe(i),await tr(i),rt(e=>e+1)},[]),us=(0,X.useCallback)(()=>Sr([]),[]),ds=(0,X.useRef)(-1),fs=(0,X.useCallback)(e=>{jn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Ln(e.move),e.entries.length>0&&K()},[K]),ps=(0,X.useCallback)(async()=>{if(U.available)try{let e=await Ar();ds.current=e.sequence,fs(e)}catch{}},[fs]),ms=(0,X.useCallback)(async e=>{e.length!==0&&await Or(e,!1)&&await ps()},[ps]),hs=(0,X.useRef)(xr);hs.current=xr;let gs=(0,X.useRef)(gr);gs.current=gr;let _s=(0,X.useRef)(!1);(0,X.useEffect)(()=>{let e=R?.trayAutoShow??Tn().trayAutoShow,t=t=>{e&&sl(t)&&(gs.current||(_s.current=!0),K())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{_s.current&&window.setTimeout(()=>{_s.current&&hs.current.length===0&&yr(!1),_s.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[K,R?.trayAutoShow]),(0,X.useEffect)(()=>{let e=()=>Fr(e=>Jb(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let vs=(0,X.useCallback)(async()=>{let e=hs.current;if(e.length>0){let t=await Ir(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Sr(e=>e.filter(e=>n.has(e.path)))}await ps()},[ps]),ys=(0,X.useCallback)(()=>{vs(),ct(e=>e+1),is()},[vs,is]),bs=(0,X.useCallback)(e=>{Fr(Jb(e))},[]),xs=(0,X.useCallback)(e=>{bi(`yafm.tray.position`,Jb(e))},[]),Ss=(0,X.useCallback)(()=>{_s.current=!1,gr?yr(!1):K()},[K,gr]),Cs=(0,X.useCallback)(async(t,n,r)=>{let i=await _r(t,n,r);if(i.cancelled)return;if(!i.ok){Nr(i.error??e(`the_files_could_not_be_transferred`));return}r&&ss(t),ct(e=>e+1),is(),ps();let{tabs:a,activeId:o,activePane:s}=Z.current,c=a.find(e=>e.id===qb({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&j(Kb(c),n)&&(ke.current+=1,Oe({directory:n,paths:i.created,token:ke.current}))},[is,ps,ss]);(0,X.useEffect)(()=>{if(!U.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await pa(),t=n&&e.some(e=>{let t=xn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});xn.current=e,W(e),t&&on(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),U.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let ws=(0,X.useCallback)(()=>{ma().then(()=>pa().then(e=>{xn.current=e,W(e)},()=>void 0))},[]),Ts=(0,X.useCallback)(e=>{ha(e)},[]);(0,X.useEffect)(()=>{if(!U.available)return;let e=()=>{va().then(rn,()=>void 0)};return e(),Qi(`fs.busy.changed`,t=>{t?.entries?rn(ya(t.entries)):e()})},[]),(0,X.useEffect)(()=>{if(!U.available)return;let e=!0,t=async()=>{if(document.hasFocus()&&!document.hidden)try{let t=await Ar();if(!e||t.sequence===ds.current)return;ds.current=t.sequence,fs(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[fs]);let Es=(0,X.useCallback)(async e=>{let t=e?await vr():await Cr();t.ok?(ct(e=>e+1),is()):t.error&&!t.error.startsWith(`Nothing to`)&&Nr(t.error)},[is]),Ds=(0,X.useRef)(ni);(0,X.useEffect)(()=>{Ds.current!==ni&&(Ds.current=ni,is())},[ni,is]);let Os=(0,X.useCallback)((e,t)=>{let{tabs:n}=Z.current,r=n.find(t=>t.id===e);if(!r||Gb(r)!==`files`)return;let i=Kb(r),a=oa.current?.defaultView??Wn(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Wn().iconSize,gridSize:r.view?.gridSize||a.gridSize||Wn().gridSize,sort:r.view?.sort??Wn().sort,sortDescending:r.view?.sortDescending??Wn().sortDescending,...t};la(e,()=>({view:o})),rs.current!==null&&window.clearTimeout(rs.current),rs.current=window.setTimeout(()=>{rs.current=null,Sn(i,o)},250)},[la]),ks=(0,X.useCallback)(e=>{Os(qb(Z.current),e)},[Os]),As=(0,X.useCallback)(e=>{let t=oa.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Wn(),columns:e}};qe(n),tr(n)},[]),js=(0,X.useCallback)(e=>{let t=oa.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Wn(),showImages:e}};qe(n),tr(n)},[]),Ms=(0,X.useCallback)(e=>{let t=oa.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Wn(),imageStripHeight:e}};qe(n),tr(n)},[]),Ns=(0,X.useCallback)(e=>{let t=oa.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??Wn(),gridSize:e.gridSize}};qe(n),tr(n)},[]),Ps=(0,X.useCallback)((e,t,n,r)=>{let i=Z.current.tabs.find(t=>t.id===e);if(!i||Gb(i)!==`files`||!i.listing)return;let a=Kb(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));la(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),Cn(a,t,n,r)},[la]),Fs=(0,X.useCallback)((e,t)=>{let n=Z.current.tabs.find(t=>t.id===e);if(!n)return;let r=Yb(n,oa.current?.defaultView??Wn());Os(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,Kb(n),!0)},[Os,Q]),Is=(0,X.useCallback)((e,t,r=!1,i)=>{n(n=>{let a=n.findIndex(t=>t.id===e);if(a<0||e===t)return n;let o=i===void 0?n[a]:{...n[a],group:i??void 0,pinned:!i&&n[a].pinned},s=n.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?n:(s.splice(r?c+1:c,0,o),s)})},[]),Ls=(0,X.useCallback)(()=>{Pn().then(A,()=>A([]))},[]),Rs=(0,X.useCallback)(e=>{_(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Qf).filter(e=>e!==null);if(t.length===0)return!1;let r=new Set(e.pinnedTabs??[]),i=t.map((t,n)=>e.restoreTabs||r.has(n));if(!i.some(Boolean))return!1;let o=t.map((e,t)=>t).filter(e=>i[e]),s=o.map(e=>({...Xb(t[e]),fresh:!1,pinned:r.has(e)})),c=new Map(o.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!s[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)s[n]={...s[n],group:t.id}}}n(s),m(l);let u=Math.min(Math.max(c.get(e.activeTab??0)??0,0),s.length-1),d=s[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=s.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}a(s[u].id);let f=s[u];return(Gb(f)===`files`?Q(f.id,Kb(f),!0):Promise.resolve()).then(()=>{for(let e of s)e!==f&&Gb(e)===`files`&&Q(e.id,Kb(e),!0)}),!0},[Q]),Bs=(0,X.useCallback)(e=>{let t=ca.current;if(ca.current=[],t.length===0)return;let n=t.filter(e=>!Pb.has(e));for(let e of t)n.includes(e)||Fb(e);if(n.length===0)return;let{tabs:r}=Z.current;if(!e&&r.length===1&&r[0].fresh){Ha(r[0].id,n[0]),Fb(n[0]);for(let e of n.slice(1))Wa(e,!0,!1),Fb(e);return}let i=n.map(e=>{let t=Wa(e,!0,!1);return Fb(e),t}).at(-1);i&&setTimeout(()=>a(i),0)},[Wa,Ha]),Vs=(0,X.useCallback)(()=>{Dn().then(e=>{qe(e),Ke(e.recentLimit);let t=ei(e.shortcuts);et(t),pi(Qr(t,`openInNewTab`)),rt(e=>e+1),sa.current||(sa.current=!0,Bs(Rs(e)))},()=>{Ke(10),sa.current=!0,Bs(!1)})},[Bs,Rs]),Hs=(0,X.useCallback)(()=>{sr().then(He,()=>He([]))},[]),Us=(0,X.useCallback)(()=>{Hn().then(de,()=>de([]))},[]),Ws=t.filter(e=>!e.hidden),Gs=Ws.map(Wb),Ks=Math.max(Ws.findIndex(e=>e.id===r),0),qs=Ws.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Js=d.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Ws.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Ys=JSON.stringify([Gs,Ks,qs,Js,h]);(0,X.useEffect)(()=>{if(!R)return;let e=(R.pinnedTabs?.length??0)>0||(R.tabGroups?.length??0)>0||(R.savedTabGroups?.length??0)>0;if(!R.restoreTabs&&!e&&qs.length===0&&Js.length===0&&h.length===0)return;let t=setTimeout(()=>void bn(Gs,Ks,qs,Js,h),700);return()=>clearTimeout(t)},[Ys,R?.restoreTabs]),(0,X.useEffect)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);n&&n.fresh&&Gb(n)===`files`&&Q(n.id,Kb(n),!0),Ls(),Vs(),Us()},[Q,Ls,Vs,Us]),(0,X.useEffect)(()=>{let e=!0,t,n=r=>{ea().then(i=>{e&&(i.platform===`web`?(fe(e=>e&&e.platform!==`web`?e:i),t=window.setTimeout(()=>n(r+1),Lb)):fe(i))},()=>{if(!e)return;let i=Math.min(300*2**Math.min(r,4),Lb);t=window.setTimeout(()=>n(r+1),i)})};return n(0),()=>{e=!1,t!==void 0&&window.clearTimeout(t)}},[]),(0,X.useEffect)(()=>{if(_t().then(me,()=>me(null)),U.available)return Qi(`update.checked`,()=>{_t().then(me,()=>me(null))})},[]),(0,X.useEffect)(()=>{if(!U.available)return;let t=Qi(`share.pair.request`,e=>{e.requestId&&e.code&&w({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Qi(`share.pair.code`,t=>{t.code&&Nr(e(`pairing_code_code`,{code:t.code}))}),r=Qi(`share.pair.result`,t=>{t.ok===!1&&Nr(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,X.useEffect)(()=>{let e=setInterval(()=>{document.hidden||Us()},3e4);return()=>clearInterval(e)},[Us]),(0,X.useEffect)(()=>{J===`home`&&(Hs(),Us())},[J,q.id,Hs,Us]),(0,X.useEffect)(()=>{if(U.available)return Qi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;wn(t).then(e=>{Object.keys(e).length!==0&&(rx(xa.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,X.useEffect)(()=>{if(!U.available)return;let e=U.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>U.send({type:`app.ready`}),200)});return U.send({type:`app.ready`}),e},[]),(0,X.useEffect)(()=>{if(U.available)return Qi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Z.current,r=e.startup===!0;r&&Pb.has(t)?Fb(t):r&&!sa.current?ca.current.includes(t)||ca.current.push(t):(r&&n.length===1&&n[0].fresh?Ha(n[0].id,t):Zf(t)?Ha(qb(Z.current),t):Wa(t,!0,!1),r&&Fb(t))})},[Ha,Wa]),(0,X.useEffect)(()=>{if(U.available)return Qi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Rn(t).then(({sizes:e,counts:r})=>{Object.keys(e).length>0&&(nx(fa.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(r).length>0&&(nx(ba.current,t,r),n(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...r}}}:e):e))},()=>void 0)})},[]),(0,X.useEffect)(()=>{let e=e=>{if(oi(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),es();return}if(e.key===`BrowserForward`){e.preventDefault(),ts();return}if(e.key===`Escape`&&F.open){e.preventDefault(),Zi();return}let t=qr(e);if(Y(B,`closeTab`,t)&&(e.preventDefault(),Qa(qb(Z.current))),Y(B,`newTab`,t)&&(e.preventDefault(),Wa()),Y(B,`reopenTab`,t)&&(e.preventDefault(),$a()),Y(B,`goBack`,t)&&(e.preventDefault(),es()),Y(B,`goForward`,t)&&(e.preventDefault(),ts()),Y(B,`goUp`,t)&&(e.preventDefault(),ns()),Y(B,`find`,t)&&(e.preventDefault(),J===`files`?$i():ta()),Y(B,`location`,t)&&(e.preventDefault(),ot(e=>e+1)),Y(B,`home`,t)){e.preventDefault();let t=k.find(e=>e.kind===`home`)?.path;t&&Eo(t)}Y(B,`iconsView`,t)&&(e.preventDefault(),J===`files`&&ks({mode:`grid`})),Y(B,`detailsView`,t)&&(e.preventDefault(),J===`files`&&ks({mode:`list`})),Y(B,`nextTab`,t)&&(e.preventDefault(),Do(1)),Y(B,`previousTab`,t)&&(e.preventDefault(),Do(-1)),Y(B,`hidden`,t)&&(e.preventDefault(),yn().then(()=>{ct(e=>e+1),is()})),Y(B,`undo`,t)&&(e.preventDefault(),Es(!0)),Y(B,`redo`,t)&&(e.preventDefault(),Es(!1)),Y(B,`statusCenter`,t)&&(e.preventDefault(),un(null),on(e=>!e)),Y(B,`historyPanel`,t)&&(e.preventDefault(),on(!1),un(e=>e===`history`?null:`history`)),Y(B,`sharePanel`,t)&&(e.preventDefault(),on(!1),un(e=>e===`share`?null:`share`)),Y(B,`closedTabsPanel`,t)&&(e.preventDefault(),on(!1),un(e=>e===`closedTabs`?null:`closedTabs`)),Y(B,`viewMenu`,t)&&(e.preventDefault(),J===`files`&&(on(!1),un(e=>e===`view`?null:`view`))),Y(B,`fileTray`,t)&&(e.preventDefault(),Ss()),Y(B,`detailsPanel`,t)&&(e.preventDefault(),(J===`files`||J===`recycle`||J===`gallery`)&&ft(e=>!e)),Y(B,`overview`,t)&&(e.preventDefault(),un(null),on(!1),Ja(`home`)),Y(B,`recycleBin`,t)&&(e.preventDefault(),un(null),on(!1),Ja(`recycle`)),Y(B,`gallery`,t)&&(e.preventDefault(),un(null),on(!1),Ja(`gallery`)),Y(B,`settings`,t)&&(e.preventDefault(),un(null),on(!1),Ja(`settings`)),Y(B,`sidebar`,t)&&(e.preventDefault(),Ya()),Y(B,`splitView`,t)?(e.preventDefault(),jo()):Object.keys(B).some(e=>e!==`openInNewTab`&&Y(B,e,t))||J!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),ia(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,J,F.open,Qa,$a,Wa,es,ts,ns,$i,ta,Zi,ia,ks,Do,Eo,k,is,Es,jo,Ja,Ya,Ss]),(0,X.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),es()):(e.button===4||e.button===9)&&(e.preventDefault(),ts())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[es,ts]),(0,X.useEffect)(()=>{if(U.available)return Qi(`app.navigation`,e=>{switch(e?.direction){case`back`:es();break;case`forward`:ts()}})},[es,ts]);let Xs=(0,X.useMemo)(()=>{let e=new Set;for(let n of t){if(Gb(n)!==`files`)continue;let t=Kb(n);if(t&&!S(t)){if(re(t)){let n=i(o(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Zs=Xs.join(`\0`);(0,X.useEffect)(()=>{if(!U.available)return;let e=()=>U.send({type:`fs.watch`,payload:{paths:Xs,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[Zs,r]);let Qs=Gb(Xr)===`files`?Kb(Xr):``;(0,X.useEffect)(()=>{U.available&&U.send({type:`fs.focus`,payload:{path:Qs||null}})},[Qs]);let $s=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);if(!n||Gb(n)!==`files`||n.loading)return;let r=Kb(n);r&&Q(n.id,r,!0)},[Q]),ec=(0,X.useRef)(new Map),tc=(0,X.useRef)(r);(0,X.useEffect)(()=>{if(tc.current===r)return;tc.current=r;let e=Date.now();e-(ec.current.get(r)??0)<1e3||(ec.current.set(r,e),$s())},[r,$s]),(0,X.useEffect)(()=>{if(!U.available)return;let e=()=>{document.visibilityState===`visible`&&$s()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[$s]),(0,X.useEffect)(()=>{if(!U.available)return;let e=e=>{if(document.hidden)return;let{tabs:t,activeId:n}=Z.current;for(let r of t){if(Gb(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=Kb(r);t&&S(t)&&Q(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Q]);let nc=(0,X.useCallback)((e,t)=>{let n=!0;for(let r of Z.current.tabs){let i=r.listing;if(Gb(r)!==`files`||!i||!j(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>j(t.fullPath,e.path)))){n=!1;continue}let a=Yb(r,$r);la(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>j(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(Wi(i,l,a),0,l),(n.total??0)>i.length&&Ma.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[la,$r]);(0,X.useEffect)(()=>{if(U.available)return Qi(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&nc(t,e.entries))return;let n=Z.current.tabs.filter(e=>Gb(e)===`files`&&j(Kb(e),t)),r=Z.current.tabs.filter(e=>{let n=Kb(e);return Gb(e)===`files`&&n.length>0&&re(n)&&j(o(n),t)});if(n.length!==0||r.length!==0){Nn(t);for(let e of r){let n=Z.current.tabs.find(t=>t.id===e.id),r=n?Kb(n):``;n&&Gb(n)===`files`&&!n.loading&&re(r)&&j(o(r),t)&&Q(e.id,r,!0)}n.length!==0&&(ir(t),$n(t,!0,ni,0,void 0,void 0,!0).then(e=>{let t=async t=>{let n=ka.current.get(t);n&&await n;let r=Z.current.tabs.find(e=>e.id===t);r&&Gb(r)===`files`&&r.listing&&j(r.listing.path,e.path)&&la(t,()=>({listing:Ea(tx(r.listing,e,Yb(r,$r)))}))};for(let e of n)t(e.id)},()=>void 0))}})},[ni,Q,la,nc,$r,Ea]);let rc=q.index>0,ic=q.index<q.history.length-1,ac=(e,t)=>{let n=Yb(e,$r),r=e.listing?.path??e.history[e.index]??``,i=re(r),a=i&&ae(r);return(0,$.jsx)(lu,{platform:M?.platform,busyPaths:tn,confirmDelete:R?.confirmDelete??Tn().confirmDelete,cutPaths:hr,previewVideoAudio:R?.previewVideoAudio??Tn().previewVideoAudio,previewVideoAutoplay:R?.previewVideoAutoplay??Tn().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?yt:V,onActivate:()=>kt(t?`primary`:`secondary`),enableShortcuts:!Wr||(t?Dt===`primary`:Dt===`secondary`),error:e.error,find:e.id===Xr.id?{...F,currentPath:Ui<0?null:Hi[Ui]}:void 0,selectMatchesToken:e.id===Xr.id?Te:0,selectRequest:e.id===Xr.id?De:null,imageStripHeight:mi,listing:e.listing,loading:e.loading,onImageStripHeight:Ms,readOnly:i&&!a||S(e.listing?.path??``),onOpen:(t,n)=>{n?Wa(t):Q(e.id,t)},onOpenFile:(t,n)=>{S(t)?ui(t).catch(e=>void Nr(c(e))):f(t)?R?.archiveHandler??Tn().archiveHandler?n?Wa(t):Q(e.id,t):or(t):re(t)?(async()=>{let e=await Fn(t,ze.current,Qb(t));if(!e.path&&Xn(e.error)){let n=o(t),r=er(n);r&&Bn(n);let i=await Br(n,!!r);i&&(Un(n,i),e=await Fn(t,ze.current,i))}e.path?or(e.path):e.error&&Nr(e.error)})():or(t)},onRefresh:()=>{let t=e.listing?.path;t&&Ga(t)},onLoadMore:()=>void Pa(e.id),onLoadRest:()=>void Ia(e.id),onEnsureComplete:()=>void La(e.id),onRename:Ka,onSelectionCountChange:t?Xo:Zo,onSetTags:(t,n,r)=>Ps(e.id,t,n,r),selectionMenuRequest:t?Jt.primary:Jt.secondary,onSort:t=>Fs(e.id,t),onPaste:ys,onClipboardChanged:()=>void ps(),onTransfer:Cs,onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),openOnSingleClick:R?.openOnSingleClick??Tn().openOnSingleClick,pendingRename:Zt&&t===(Dt===`primary`)&&j(Zt.directory,e.listing?.path??``)?Zt.path:null,pendingRenameToken:Zt?.token??0,refreshToken:st,shortcuts:B,showCheckboxes:R?.showCheckboxes??Tn().showCheckboxes,showImages:fi,view:n})},oc=F.open&&(0,$.jsx)(Vh,{current:Ui,focusToken:Ce,matchCase:F.matchCase,mode:F.mode,onClose:Zi,onMatchCase:()=>xe(e=>({...e,matchCase:!e.matchCase})),onMode:()=>xe(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>aa(1),onPrevious:()=>aa(-1),onQuery:e=>xe(t=>({...t,query:e})),onRegex:()=>xe(e=>({...e,regex:!e.regex})),query:F.query,regex:F.regex,total:Hi.length,onSelectMatches:Hi.length>0?()=>Ee(e=>e+1):void 0}),sc=J===`files`&&re(Rr),cc=sc&&ae(Rr),lc=sc&&q.listing?.archiveEncrypted===!0,uc=async(e,t,n)=>{let r=o(e),i=await nr(r,t,ze.current,Qb(r),n.deleteAfter,n);if(!i.ok&&Xn(i.error)){let e=er(r);e&&Bn(r);let a=await Br(r,!!e);a&&(Un(r,a),i=await nr(r,t,ze.current,a,n.deleteAfter,n))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},dc=async(e,t)=>{let n=i(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t=j(e,Rr)?q.listing?.entries??[]:(await $n(e,!1,!1,ze.current,Qb(e))).entries;r=!(t.length===1&&t[0].isDirectory)}let a=n.includes(`\\`)?`\\`:`/`;return r?`${n.replace(/[\\/]+$/,``)}${a}${Zb(e)}`:n},fc=async(t,n)=>{let r=[],a=[];for(let{archive:e,target:i}of t){let o=await uc(e,i,n);a.push(...o.nested),o.error!==null&&r.push(o.error.length>0&&t.length>1?`${Ue(e)}: ${o.error}`:o.error)}Zn();for(let e of new Set([...t.map(e=>e.target),Rr]))Ga(e);let s=[];if(r.length>0&&s.push(`${e(`could_not_extract_the_archive`)}\n${r.join(`
`)}`),a.length>0&&s.push(`${e(`some_inner_archives_were_not_extracted`)}\n${a.join(`
`)}`),s.length>0&&Nr(s.join(`

`)),r.length>0)return;let c=n.deleteAfter&&re(Rr)?t.find(e=>j(o(Rr),e.archive)):void 0;if(c){let e=i(c.archive)??Rr;la(q.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Q(q.id,e,!0)}},pc=async(e,t)=>{let n=e.map(o),r={deleteAfter:t.deleteAfter??!1,inPlace:t.inPlace??!1,nested:t.nested};if(t.base===`choose`){let t=n[0]?await dc(n[0],`here`):null;if(!t)return;It({paths:e,destination:t,count:n.length,deleteAfter:r.deleteAfter,inPlace:r.inPlace,nested:r.nested??R?.extractNestedArchives??!1});return}let i=[];for(let e of n){let n=await dc(e,t.base);n&&i.push({archive:e,target:n})}await fc(i,r)},mc=async(e,t)=>{await pc([e],t)},hc=async(t,n,r)=>{if(M?.platform!==`windows`)return;let i=await Er(t,n,r);i.ok?r&&!i.pinned&&Nr(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Nr(i.error??e(`could_not_add_the_shortcut`))},gc=async t=>{await qn(t)?(O(t),Q(q.id,t)):Nr(e(`this_file_could_not_be_opened_as_an_archive`))},_c=async e=>{sc&&await mc(Rr,e)},vc=async()=>{sc&&await mc(Rr,{base:`choose`})},yc=e=>{let t=Number(e);Re(t),ze.current=t,sc&&Q(q.id,Rr,!0)},bc=J===`home`&&!!R?.overviewBanner,xc=(0,$.jsxs)(dx,{children:[(0,$.jsx)(px,{"data-shortcut":Zr(B.goBack),disabled:!rc,onClick:e=>{q.index>0&&ci(e)?Wa(q.history[q.index-1]):es()},onContextMenu:e=>{q.index<=0||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(mn,{})}),(0,$.jsx)(px,{"data-shortcut":Zr(B.goForward),disabled:!ic,onClick:e=>{q.index<q.history.length-1&&ci(e)?Wa(q.history[q.index+1]):ts()},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Tt,{})}),(0,$.jsx)(px,{"data-shortcut":Zr(B.goUp),disabled:J!==`files`||!Vr,onClick:e=>{Vr&&(ci(e)?Wa(Vr):Eo(Vr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(dn,{})}),(0,$.jsx)(Jh,{focusToken:it,icon:hi,label:J===`files`?void 0:e(Kf[J]),onContextMenu:J===`files`?(e,t,n)=>Ht({x:t,y:n,path:e}):void 0,onNavigate:Eo,path:J===`files`?Rr:Lr}),J===`files`&&(!sc||cc)&&(0,$.jsx)(px,{onClick:e=>Jo(e,Rr,()=>void Q(q.id,Rr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(ht,{})}),(0,$.jsx)(px,{"data-shortcut":Zr(B.find),onClick:()=>J===`files`?$i():ta(),title:e(`search`),type:`button`,children:(0,$.jsx)(gt,{})}),J===`files`&&Kt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(xb,{}),(0,$.jsx)(px,{onClick:e=>Qo(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(sn,{})})]}),(0,$.jsx)(`span`,{ref:hn,style:{display:`contents`}}),sc&&(0,$.jsxs)(mx,{children:[(0,$.jsx)(xb,{}),lc&&(0,$.jsxs)(hx,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Vt,{size:12}),e(`encrypted`)]}),(0,$.jsx)(px,{onClick:()=>void vc(),onContextMenu:e=>{e.preventDefault(),Pt({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,$.jsx)(G,{})}),(0,$.jsx)(p,{icon:(0,$.jsx)(Je,{size:15}),onChange:yc,options:Ub.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(Ub.find(e=>e.value===String(Le))?.label??`auto`)}`,value:String(Le)})]})]}),Sc=Ae.open?{...Ae,index:L}:null,Cc=t=>{let n=Zf(t);return n?e(Kf[n]):N(t,ii)??Ta(di,t,ep(t)||e(`files`))},wc=(0,X.useMemo)(()=>({columns:zn,gridSize:ar,iconSize:ur,mode:Qn,sort:`name`,sortDescending:!1}),[zn,ar,ur,Qn]),Tc=(0,X.useMemo)(()=>({...ti,columns:[],mode:`grid`}),[ti]),Ec=(0,X.useMemo)(()=>J===`recycle`?{columnList:Ly,columns:zn,defaults:Wn(),global:!1,onChange:mr,onColumns:fr,onShowImages:pr,resetSizes:{iconSize:18},resetWidths:!1,showImages:Gn,view:wc}:J===`gallery`?{columnsPanel:!1,defaults:Wn(),listIconSize:!1,modeSwitch:!1,onChange:Ns,view:Tc}:{defaults:Wn(),onChange:ks,onColumns:As,onShowImages:js,showImages:fi,view:ti},[J,zn,Gn,wc,fr,pr,mr,Tc,Ns,ti,ks,As,fi,js]);return(0,$.jsx)(Sa,{value:di,children:(0,$.jsxs)(ax,{$rounded:_e,children:[(0,$.jsx)(hp,{settings:R,theme:Xe}),(0,$.jsx)($v,{activeId:q.id,closedTabs:On,groups:d.map(e=>({...e,count:Ws.filter(t=>t.group===e.id).length})),selectedTabs:s,onClose:Qa,onGroupContextMenu:(e,t,n)=>y({x:t,y:n,group:e}),onNewTab:()=>Wa(),onReorder:Is,onReorderGroup:vo,onReorderGroupToEnd:bo,onReorderToEnd:yo,savedGroups:h.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:ho,onOpenHistory:e=>Ja(`history`,e),onRestoreClosed:eo,onTabContextMenu:wo,onTabSelect:no,onToggleGroup:lo,onTransferToTab:Cs,onSelect:a,viewMenu:Ec,tasks:en,onClearTasks:ws,onCancelTask:Ts,activityOpen:an,onActivityOpenChange:on,panel:cn,onPanelChange:un,trayCount:xr.length+An.length,trayVisible:gr,onToggleTray:Ss,split:Wr,canSplit:J===`files`,onToggleSplit:jo,details:ut,canDetails:J===`files`||J===`recycle`||J===`gallery`,onToggleDetails:()=>ft(e=>!e),currentFolder:J===`files`&&!S(Rr)?Rr:``,shortcuts:B,tabs:t.filter(e=>!e.hidden).map(n=>{let r=Gb(n),i=Kb(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?Kb(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?wa(di,i):void 0,archive:r===`files`&&re(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?N(i,ii)??Ta(di,i,Ue(i)||e(`files`)):e(Kf[r]),partner:a?{title:N(o,ii)??Ta(di,o,Ue(o)||e(`files`)),place:wa(di,o)}:void 0}})}),(0,$.jsxs)(ox,{children:[(0,$.jsx)(gg,{activeKind:J,asideRef:fn,currentPath:J===`files`?Lr:``,drives:ue,favoritePaths:Ze,historyVersion:Qe,onAddFavorite:e=>void cs(e),onNavigate:Eo,onOpenView:Ja,onRemoveFavorite:e=>void ls(e),onSettingsChanged:()=>{Ls(),Vs()},platform:M?.platform,homePath:k.find(e=>e.kind===`home`)?.path??``,places:k,recent:Be,recentLimit:We,version:nt}),(0,$.jsxs)(lx,{ref:Ki,children:[(0,$.jsxs)(xx,{children:[(0,$.jsxs)(Sx,{children:[J!==`files`&&(bc?(0,$.jsx)(fx,{children:xc}):xc),(0,$.jsx)(ux,{children:(0,$.jsxs)(X.Suspense,{fallback:null,children:[J!==`files`&&Ae.open&&(0,$.jsx)(Vh,{current:L,focusToken:Me,matchCase:Ae.matchCase,mode:Ae.mode,onClose:na,onMatchCase:()=>je(e=>({...e,matchCase:!e.matchCase})),onMode:()=>je(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>ra(1),onPrevious:()=>ra(-1),onQuery:e=>je(t=>({...t,query:e})),onRegex:()=>je(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Ae.query,regex:Ae.regex,total:Fe,onSelectMatches:J===`gallery`||J===`recycle`?()=>Ee(e=>e+1):void 0}),J===`files`?Wr&&Hr?(0,$.jsxs)(_x,{ref:Ko,children:[(0,$.jsxs)(vx,{$eased:!ie,style:{flex:Kr?1:T},children:[(0,$.jsxs)(gx,{$active:Dt===`primary`,onPointerDown:()=>kt(`primary`),children:[(0,$.jsx)(px,{"data-shortcut":Zr(B.goBack),disabled:!rc,onClick:e=>{let t=q.index-1;t<0||(ci(e)?Wa(q.history[t]):Ua(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(mn,{})}),(0,$.jsx)(px,{"data-shortcut":Zr(B.goForward),disabled:!ic,onClick:e=>{let t=q.index+1;t>=q.history.length||(ci(e)?Wa(q.history[t]):Ua(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Tt,{})}),(0,$.jsx)(px,{"data-shortcut":Zr(B.goUp),disabled:!Vr,onClick:e=>{Vr&&(ci(e)?Wa(Vr):Q(q.id,Vr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(dn,{})}),(0,$.jsx)(Jh,{focusToken:Dt===`primary`?it:void 0,onContextMenu:(e,t,n)=>Ht({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Wa(e):void Q(q.id,e),path:Rr}),(0,$.jsx)(px,{onClick:e=>Jo(e,Rr,()=>void Q(q.id,Rr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(ht,{})}),(0,$.jsx)(px,{"data-shortcut":Zr(B.find),onClick:$i,title:e(`search`),type:`button`,children:(0,$.jsx)(gt,{})}),Kt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(xb,{}),(0,$.jsx)(px,{onClick:e=>Qo(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(sn,{})})]})]}),ac(q,!0),Dt===`primary`&&oc]}),(0,$.jsx)(yx,{$closing:te,onDoubleClick:()=>E(.5),onPointerDown:qo,title:e(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(vx,{$eased:!ie,$folded:Kr,style:{flex:Kr?0:1-T},children:[(0,$.jsxs)(gx,{$active:Dt===`secondary`,onPointerDown:()=>kt(`secondary`),children:[(0,$.jsx)(px,{"data-shortcut":Zr(B.goBack),disabled:Hr.index<=0,onClick:e=>{let t=Hr.index-1;t<0||(ci(e)?Wa(Hr.history[t]):Ua(Hr.id,Hr.history[t],t))},onContextMenu:e=>{Hr.index<=0||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:Hr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(mn,{})}),(0,$.jsx)(px,{"data-shortcut":Zr(B.goForward),disabled:Hr.index>=Hr.history.length-1,onClick:e=>{let t=Hr.index+1;t>=Hr.history.length||(ci(e)?Wa(Hr.history[t]):Ua(Hr.id,Hr.history[t],t))},onContextMenu:e=>{Hr.index>=Hr.history.length-1||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:Hr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Tt,{})}),(0,$.jsx)(px,{"data-shortcut":Zr(B.goUp),disabled:!Yr,onClick:e=>{Yr&&(ci(e)?Wa(Yr):Q(Hr.id,Yr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(dn,{})}),(0,$.jsx)(Jh,{focusToken:Dt===`secondary`?it:void 0,onContextMenu:(e,t,n)=>Ht({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Wa(e):void Q(Hr.id,e),path:Jr}),(0,$.jsx)(px,{onClick:e=>Jo(e,Jr,()=>void Q(Hr.id,Jr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(ht,{})}),(0,$.jsx)(px,{"data-shortcut":Zr(B.find),onClick:$i,title:e(`search`),type:`button`,children:(0,$.jsx)(gt,{})}),Kt.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(xb,{}),(0,$.jsx)(px,{onClick:e=>Qo(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(sn,{})})]})]}),ac(Hr,!1),Dt===`secondary`&&oc]})]}):(0,$.jsxs)($.Fragment,{children:[xc,(0,$.jsxs)(bx,{children:[ac(q,!0),oc]})]}):J===`home`?(0,$.jsx)(Ob,{platform:M?.platform,drives:ue,find:Sc,historyVersion:Qe,onSearchMatches:Ie,homePath:k.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Us,onHistoryChanged:()=>$e(e=>e+1),onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),settingsVersion:nt,theme:Xe,onOpen:Eo,onLayoutChanged:Vs,onPlacesChanged:A,onRecentCleared:Hs,places:k,recent:Be,recentLimit:We,visibilityVersion:st}):J===`settings`?(0,$.jsx)(kb,{appInfo:M,find:Sc,focusSection:he,onSearchMatches:Ie,onSettingsChanged:Vs}):J===`gallery`?(0,$.jsx)(Ab,{platform:M?.platform,toolbarSlot:pn,onStatusChange:Lo,confirmDelete:R?.confirmDelete??Tn().confirmDelete,find:Sc,onSearchMatches:Ie,openOnSingleClick:R?.openOnSingleClick??Tn().openOnSingleClick,onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),shortcuts:B,showCheckboxes:R?.showCheckboxes??Tn().showCheckboxes,selectMatchesToken:Te,onPreviewChange:Fo,view:ti}):J===`history`?(0,$.jsx)(Mb,{onOpen:(e,t)=>t?Wa(e):Eo(e),onStatusChange:Lo,toolbarSlot:pn}):(0,$.jsx)(jb,{find:Sc,toolbarSlot:pn,columns:zn,gridSize:ar,iconSize:ur,imageStripHeight:mi,mode:Qn,onImageStripHeight:Ms,onStatusChange:Lo,onOpenLocation:Eo,onShowDetails:()=>ft(!0),platform:M?.platform,selectMatchesToken:Te,showPreview:Gn,onPreviewChange:Io})]})},J)]}),(J===`files`||J===`gallery`||J===`recycle`)&&(0,$.jsx)(zs,{emptyNote:e(`nothing_selected`),info:Bo,onWidth:Mo,onWidthCommit:No,open:ut,platform:M?.platform,selectionNote:Vo,videoAudio:R?.previewVideoAudio??Tn().previewVideoAudio,videoAutoplay:R?.previewVideoAutoplay??Tn().previewVideoAutoplay,width:pt})]}),(0,$.jsx)(Cx,{children:(Ho||Wo||Go||Uo)&&(0,$.jsxs)(wx,{$right:!0,children:[Ho&&(0,$.jsx)(Tx,{title:Ho,children:Ho}),!Go&&(0,$.jsx)(yf,{}),Uo&&(0,$.jsx)(jd,{git:Uo}),Wo?(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`span`,{children:[`v`,Wo.version,` · `,Wo.platform]}),Wo.debug&&(0,$.jsx)(Ox,{children:`debug`}),pe?.available&&(0,$.jsxs)(Ex,{onClick:e=>{ge(`updates`),Ja(`settings`,ci(e))},title:e(`version_version_is_available`,{version:pe.latest}),type:`button`,children:[(0,$.jsx)(Dx,{}),e(`update_available`)]})]}):Go?(0,$.jsx)(`span`,{children:e(`browser_preview`)}):null]})})]})]}),(0,$.jsx)(pl,{clipboardItems:An,clipboardMove:In,currentDirectory:J===`files`?Lr:``,items:xr,onAdd:e=>void os(e),onClear:us,onClose:()=>yr(!1),onCopyToClipboard:e=>void ms(e),onPosition:bs,onPositionCommit:xs,onRemove:ss,onTransfer:Cs,position:Pr,visible:gr}),At&&(0,$.jsx)(Xa,{creationOnly:!0,directory:At.directory,menu:{x:At.x,y:At.y,paths:[],background:!0},onClose:()=>Mt(null),onCreateFile:e=>void $o(e),onCreateFolder:e=>void $o(null,e),platform:M?.platform,shortcuts:B}),zt&&(0,$.jsx)(Xa,{allowCompression:!0,directory:i(zt.path)??zt.path,menu:{x:zt.x,y:zt.y,paths:[zt.path]},onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),onArchiveCreated:e=>{e&&Ga(i(zt.path)??zt.path)},onClose:()=>Ht(null),onCompressTo:(e,t)=>Gt({paths:e,name:t}),onCopy:(e,t)=>void Or(e,t),onDelete:e=>void kr(e,!1).then(()=>Ga(i(zt.path)??zt.path)),onOpen:(e,t)=>t?Wa(e):void Q(q.id,e),onOpenFile:e=>void or(e),onPaste:e=>void Ur(e).then(t=>{t.ok&&Ga(e)}),onRefresh:()=>Ga(zt.path),platform:M?.platform,shortcuts:B,target:{path:zt.path,isDirectory:!0}}),Ut&&(0,$.jsx)(oo,{initialDirectory:i(zt?.path??Rr)??Rr,initialName:Ut.name,onCancel:()=>Gt(null),onCompress:async e=>{let t=await zr(Ut.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Nr(t.error),t.ok)}}),Lt&&(0,$.jsx)(Fi,{items:[{label:Cc(Lt.tab.history[Lt.tab.index]??``),icon:(0,$.jsx)($f,{location:Lt.tab.history[Lt.tab.index]??``}),tooltip:Lt.tab.history[Lt.tab.index]??``,disabled:!0,onSelect:()=>void 0},...Lt.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>Lt.direction===`back`?e<Lt.tab.index:e>Lt.tab.index).sort((e,t)=>Lt.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Cc(e),icon:(0,$.jsx)($f,{location:e}),tooltip:e,onSelect:()=>{let n=Lt.tab;Rt(null),Ua(n.id,e,t)}}))],onClose:()=>Rt(null),x:Lt.x,y:Lt.y}),v&&`tab`in v&&(0,$.jsx)(Fi,{items:Co(v.tab),onClose:()=>y(null),x:v.x,y:v.y}),v&&`group`in v&&(0,$.jsx)(Fi,{items:To(v.group),onClose:()=>y(null),x:v.x,y:v.y}),b&&(0,$.jsx)(So,{colors:b.kind===`new-group`?Rb.map((t,n)=>({value:t,label:e(zb[n])})):void 0,confirmLabel:e(`ok`),initial:b.kind===`rename-group`?b.value:e(`group`),initialColor:b.kind===`new-group`?Rb[d.length%Rb.length]:void 0,onCancel:()=>x(null),onConfirm:xo,title:b.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,$.jsx)(yb,{}),Nt&&(0,$.jsx)(Fi,{items:[{label:e(`extract_here`),onSelect:()=>void _c({base:`here`})},{label:e(`extract_here_and_free_the_archive_s_space`),onSelect:()=>void _c({base:`here`,deleteAfter:!0,inPlace:!0})},{label:e(`extract_here_and_unpack_the_inner_archives`),onSelect:()=>void _c({base:`here`,nested:!0})},{label:e(`extract_here_free_the_space_and_unpack_the_inner_archives`),onSelect:()=>void _c({base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:e(`extract_to_a_folder_named_after_the_archive`),separatorBefore:!0,onSelect:()=>void _c({base:`named`})},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void _c({base:`auto`})},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void _c({base:`here`,deleteAfter:!0})},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void _c({base:`named`,deleteAfter:!0})},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void _c({base:`auto`,deleteAfter:!0})},{label:e(`extract_to`),separatorBefore:!0,onSelect:()=>void _c({base:`choose`})}],onClose:()=>Pt(null),x:Nt.x,y:Nt.y}),Ft&&(0,$.jsx)(np,{count:Ft.count,destination:Ft.destination,inPlace:Ft.inPlace||Ft.deleteAfter,nested:Ft.nested,onCancel:()=>It(null),onExtract:e=>{let t=Ft.paths;It(null),fc(t.map(t=>({archive:o(t),target:e.destination})),{deleteAfter:e.deleteAfter,inPlace:e.inPlace,nested:e.nested})}}),Tr&&(0,$.jsx)(gp,{action:Tr.prompt.action,delaySeconds:Tr.prompt.delaySeconds,hits:Tr.prompt.hits,onCancel:()=>{Tr.resolve(!1),jr(null)},onConfirm:()=>{Tr.resolve(!0),jr(null)},permanent:Tr.prompt.permanent},Tr.id),(0,$.jsx)(Ap,{}),(0,$.jsx)(Fh,{}),(0,$.jsx)(Ph,{}),ve&&(0,$.jsx)(Lp,{request:ve}),P&&(0,$.jsx)(ah,{conflicts:P.conflicts,move:P.move,defaultAction:R?.conflictDefaultAction??Tn().conflictDefaultAction,remember:R?.conflictRememberChoice??Tn().conflictRememberChoice,onResolve:e=>{P.resolve(e),ye(null)}}),C&&(0,$.jsx)($y,{code:C.code,deviceName:C.deviceName,onAccept:()=>{li(C.requestId,!0),w(null)},onReject:()=>{li(C.requestId,!1),w(null)}}),(0,$.jsx)(Oy,{}),(0,$.jsx)(nn,{})]})})}var ax=V.div`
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
`,ox=V.div`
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
`,sx=V.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,cx=V.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,lx=V.main`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* The floating rail sits 8px from the edge and is 52px wide; leave the same gap on its right. */
    margin-left: 68px;
`,ux=V.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Dt}
`,dx=V.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${St}
`,fx=V.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,px=bb,mx=V.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,hx=V.span`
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
`,gx=V.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${St}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&Nt`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,_x=V.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,vx=V.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    /* The halves grow into the stored ratio instead of snapping, and the right pane comes with
       them. A divider drag writes that ratio on every pointermove, so its easing is off then: an
       eased width cannot follow the pointer. */
    ${({$eased:e})=>e&&Mt}
    ${({$folded:e})=>e&&Jt}
`,yx=V.div`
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
        ${({$closing:e})=>e?Ft:Ht}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,bx=V.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,xx=V.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Sx=V.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Cx=V.div`
    position: absolute;
    right: 12px;
    bottom: 10px;
    left: 12px;
    z-index: 7;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    gap: 12px;
    pointer-events: none;
`,wx=V.div`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    max-width: min(52%, 520px);
    padding: 6px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), 0.74);
    backdrop-filter: blur(14px) saturate(115%);
    -webkit-backdrop-filter: blur(14px) saturate(115%);
    box-shadow: var(--shadow-float);
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
    pointer-events: auto;
    transition: background 140ms ease, border-color 140ms ease;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.56);
    }

    ${({$right:e})=>e&&Nt`
        flex-shrink: 0;
        max-width: 100%;
        margin-left: auto;
    `}
`,Tx=V.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ex=V.button`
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
`,Dx=V.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Ox=V.span`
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
`;async function kx(){return U.available?await U.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=mt()?`dark`:`light`;var Ax=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,Ax),Ie(),L(),window.addEventListener(`pagehide`,Oi),wi();var jx=document.getElementById(`root`),Mx=new URLSearchParams(window.location.search).get(`picker`),Nx=Mx===`folder`||Mx===`file`||Mx===`save`?(0,X.lazy)(()=>Db(()=>import(`./PickerWindow-IV8fflBi.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,Px=Nx===null?Promise.resolve(null):kx().catch(()=>null);if(jx){let e=e=>{(0,Vi.createRoot)(jx).render((0,$.jsx)(X.StrictMode,{children:(0,$.jsx)(Ct,{children:Nx===null?(0,$.jsx)(ix,{}):(0,$.jsx)(X.Suspense,{fallback:null,children:(0,$.jsx)(Nx,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:Mx===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:Mx===`save`})})})}))};Promise.all([vn().catch(()=>null),Px]).then(([t,n])=>{t!==null&&(ii(t.shortcuts),oe(t.timeFormat,t.timeFormatPattern)),e(n)})}export{oa as A,ra as B,gc as C,Da as D,Xa as E,fa as F,aa as I,ia as L,na as M,sa as N,wa as O,ua as P,ca as R,Tc as S,yo as T,Qi as V,tp as _,Iy as a,il as b,dg as c,Ph as d,ah as f,$f as g,gp as h,Ny as i,ea as j,Ca as k,Jh as l,Ap as m,bb as n,gg as o,Np as p,xb as r,lg as s,Db as t,Vh as u,Zf as v,ic as w,Gc as x,lu as y,da as z};