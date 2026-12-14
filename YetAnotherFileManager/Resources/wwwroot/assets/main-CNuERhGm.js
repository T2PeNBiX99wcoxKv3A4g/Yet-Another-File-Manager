const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-aIrBj_kh.js","assets/panel-AAnf0LTj.js","assets/files-DQDWIqxV.js","assets/scrollbars-BR8qbMB9.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-DBinxMzq.js","assets/storage-CKM9shyT.js","assets/share-Bgn7xc00.js","assets/grouping-CC4UXlKC.js","assets/operations-D5fQbEm_.js","assets/SettingsView-g8WQM-x1.js","assets/GalleryView-DAjzsp0D.js","assets/RecycleView-MmV09QC6.js","assets/HistoryView-BOLPXFN3.js","assets/PickerWindow-DY0huegD.js","assets/dialog-CwvQEDuv.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,B as n,Bt as r,C as i,D as a,Dt as o,E as s,Et as c,F as l,Ft as u,G as d,Gt as f,H as p,Ht as m,I as h,It as g,J as _,Jt as v,K as y,Kt as b,L as x,Lt as S,M as C,Mt as w,N as T,Nt as E,O as ee,Ot as D,P as O,Pt as te,Q as ne,R as re,Rt as k,S as ie,St as ae,T as oe,Tt as se,U as A,Ut as ce,V as j,Vt as le,W as ue,Wt as de,Y as fe,Yt as pe,Z as me,_ as M,_t as he,a as ge,at as _e,b as ve,bt as ye,ct as be,dt as N,f as P,g as F,gt as xe,h as Se,j as Ce,jt as we,k as Te,kt as Ee,l as De,lt as Oe,m as ke,mt as Ae,n as je,nt as I,ot as Me,p as Ne,q as Pe,qt as L,r as R,rt as Fe,st as Ie,t as Le,tt as Re,u as ze,v as Be,w as Ve,wt as He,xt as Ue,y as We,yt as Ge,z as Ke,zt as z}from"./scrollbars-BR8qbMB9.js";import{$ as qe,$t as Je,A as Ye,At as Xe,D as Ze,Dt as Qe,E as $e,Et as B,F as et,G as tt,H as nt,Ht as rt,I as it,It as at,J as ot,K as st,Mt as ct,O as lt,Ot as ut,P as dt,Pt as ft,Q as pt,Qt as mt,St as ht,Tt as gt,Ut as _t,W as vt,Yt as yt,Z as bt,_ as xt,_n as V,a as St,an as Ct,at as wt,b as Tt,bt as Et,c as Dt,d as Ot,f as kt,ft as At,g as jt,gn as Mt,gt as Nt,h as Pt,ht as Ft,i as It,in as Lt,jt as Rt,k as zt,ln as H,lt as Bt,m as Vt,mn as Ht,mt as U,nn as Ut,nt as Wt,o as Gt,p as Kt,pn as W,pt as qt,q as Jt,r as Yt,rn as Xt,rt as Zt,s as Qt,st as $t,t as en,tn,tt as nn,u as rn,un as an,ut as on,v as sn,vn as cn,vt as ln,wt as un,x as dn,xn as fn,xt as pn,y as mn,z as hn}from"./panel-AAnf0LTj.js";import{$ as gn,A as _n,B as vn,E as yn,F as bn,K as xn,N as Sn,P as Cn,S as wn,U as Tn,V as En,W as Dn,Y as On,Z as kn,_ as An,at as jn,c as Mn,ct as Nn,d as Pn,dt as Fn,f as In,h as Ln,i as Rn,it as zn,k as Bn,l as Vn,lt as Hn,m as Un,nt as Wn,ot as Gn,p as Kn,pt as qn,q as Jn,rt as Yn,s as Xn,st as Zn,tt as Qn,ut as $n,v as er,w as tr,x as nr,y as rr,z as ir}from"./files-DQDWIqxV.js";import{A as ar,C as or,D as sr,E as cr,F as G,I as lr,M as ur,N as dr,O as fr,P as pr,S as mr,T as hr,_ as gr,a as _r,b as vr,c as yr,d as br,f as xr,g as Sr,h as Cr,i as wr,j as Tr,k as Er,l as Dr,m as Or,n as kr,o as Ar,p as jr,r as Mr,s as Nr,t as Pr,u as Fr,v as Ir,w as Lr,x as Rr,y as zr}from"./operations-D5fQbEm_.js";import{B as Br,C as K,D as q,F as Vr,G as Hr,H as Ur,I as Wr,K as Gr,L as Kr,N as qr,P as Jr,R as Yr,T as Xr,U as Zr,V as Qr,Z as $r,_ as ei,d as ti,m as ni,o as ri,q as ii,r as ai,s as oi,t as si,u as ci,w as li,y as ui,z as J}from"./share-Bgn7xc00.js";import{a as di,c as fi,i as pi,l as mi,n as hi,o as gi,r as _i,s as vi,t as yi,u as bi}from"./storage-CKM9shyT.js";import{c as xi,i as Si,l as Ci,n as wi,r as Ti,s as Ei,t as Di}from"./grouping-CC4UXlKC.js";import{i as Oi,n as ki,r as Ai,t as ji}from"./dialog-CwvQEDuv.js";var Y=fn(cn(),1),Mi=v();function Ni(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Pi(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Ni(c(e.name),c(t.name)):Ni(e.name,t.name);return i===0&&n!==`name`&&(i=Ni(e.name,t.name)),r?-i:i}function Fi(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Pi(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Ii(e,t){return[...e].sort((e,n)=>Pi(e,n,t.sort,t.sortDescending))}var Li=new Map,Ri=new Map,zi=new Set,Bi=new Set,X=new Map;async function Vi(e){if(W.available){if(zi.has(e))Bi.add(e);else{zi.add(e);try{let t=Ri.get(e)??0,n=await W.request(`app.ping.pending`,{type:e,since:t});Ri.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Li.get(e)??[]])try{t(n)}catch{}}}catch{}finally{zi.delete(e),Bi.delete(e)&&Vi(e)}}}}function Hi(e,t){let n=Li.get(e);n||(n=new Set,Li.set(e,n));let r=e=>t(e);return n.add(r),!X.has(e)&&W.available&&X.set(e,W.on(t=>{t.type===e&&Vi(e)})),n.size===1&&Vi(e),()=>{n.delete(r),n.size>0||(Li.delete(e),X.get(e)?.(),X.delete(e))}}var Ui={managed:0,private:0,workingSet:0,available:0};async function Wi(){return W.available?await W.request(`app.memory`):Ui}async function Z(){return W.available?await W.request(`app.memory.trim`):Ui}async function Gi(){return W.available?(await W.request(`app.memory.webview`)).ok===!0:!1}async function Ki(){W.available&&await W.request(`app.openCrashDumps`)}async function qi(){return W.available?(await W.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var Ji={registered:!1,pathMatches:!1,registeredPath:null};async function Yi(){return W.available?await W.request(`app.scheme`):Ji}async function Xi(e){return W.available?await W.request(`app.scheme.set`,{enabled:e}):Ji}var Zi={supported:!1,mode:`none`,active:!1,error:null};async function Qi(){return W.available?await W.request(`app.startup`):Zi}async function $i(e){return W.available?await W.request(`app.startup.set`,{mode:e}):Zi}async function ea(){return W.available?(await W.request(`app.tasks`)).tasks:[]}async function ta(){W.available&&await W.request(`app.tasks.clear`)}async function na(e){return W.available?(await W.request(`app.tasks.cancel`,{id:e})).ok:!1}async function ra(e,t){return W.available?(await W.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function ia(e,t=null){W.available&&e&&await W.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function aa(){return W.available?oa((await W.request(`fs.busy`)).entries??[]):{}}function oa(e){let t={};for(let n of e)t[S(n.path)]=n.kind;return t}function Q(e,t){let n=S(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=k(n);if(r===null)return null;n=S(r)}return null}var sa=(0,Y.createContext)({places:{},useIcons:!1}),ca=sa.Provider;function la(){return(0,Y.useContext)(sa)}function ua(e,t){return e.places[S(t)]}function da(e,t,n){return ua(e,t)?.name||n}var fa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function pa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=c(e),o=r(fa[Kr(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var ma=Date.now(),ha=new Set,ga=null,_a=()=>{ma=Date.now();for(let e of ha)e()};function va(e){return ha.add(e),ga===null&&(ga=window.setInterval(_a,1e3)),()=>{ha.delete(e),ha.size===0&&ga!==null&&(window.clearInterval(ga),ga=null)}}function ya(){return ma}var $=an();function ba({value:e}){let t=(0,Y.useSyncExternalStore)(va,ya);return(0,$.jsx)($.Fragment,{children:we(e,t)})}var xa=null,Sa=null;function Ca(e){xa=e}function wa(e){return xa?xa(e):Promise.resolve()}function Ta(e){Sa=e}function Ea(e,t=!1){return Sa?Sa(e,t):Promise.resolve(null)}async function Da(e,t){if(!W.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await W.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:se(e)}}}async function Oa(e,t=0,n=50){if(!W.available)throw Error(`Git is unavailable in the browser preview.`);return await W.request(`git.log`,{path:e,skip:t,limit:n})}async function ka(e,t){if(!W.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await W.request(e,t)}catch(e){return{ok:!1,message:se(e)}}}async function Aa(e){return await ka(`git.fetch`,{path:e})}async function ja(e){return await ka(`git.pull`,{path:e})}async function Ma(e){return await ka(`git.push`,{path:e})}async function Na(e,t,n){return await ka(`git.commit`,{path:e,message:t,paths:n})}var Pa=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Fa=null,Ia=0,La=new Set;function Ra(){Ia+=1;for(let e of La)e()}function za(e){return La.add(e),()=>La.delete(e)}function Ba(){return Ia}function Va(e){Fa=e,Ra()}function Ha(){return(0,Y.useSyncExternalStore)(za,Ba,Ba),Fa}function Ua({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:v,onAddToTray:y,onAddFavorite:b,onRemoveFavorite:x,favoritePaths:C,onExtractArchive:T,onOpenAsArchive:ee,onAddToStartMenu:D,allowCompression:O=!1,platform:te,onCompressTo:ne,onArchiveCreated:re,gitEntries:k,gitRepository:ie,onGitChanged:oe,onGitCommit:se}){let A=H(),ce=Ha(),j=w(t),le=new Set((0,Y.useSyncExternalStore)(Jn,En)?.contextMenuHidden??[]),ue=te===`windows`,[de,fe]=(0,Y.useState)({verbs:[],safe:!0,loading:!1}),[pe,me]=(0,Y.useState)({recommended:[],other:[],loading:!1}),[M,he]=(0,Y.useState)(null),ge=(0,Y.useRef)(0),_e=(0,Y.useRef)(0),ve=e?.paths.length===1,ye=e?.background?t?[t]:[]:e?.paths??[],be=e?.background?t||null:ve&&n?.isDirectory?n.path:null;if((0,Y.useEffect)(()=>{if(!e){fe({verbs:[],safe:!0,loading:!1}),me({recommended:[],other:[],loading:!1});return}let t=++ge.current;fe({verbs:[],safe:!0,loading:ue&&ye.length>0&&!j}),ue&&ye.length>0&&!j&&jr(ye).then(e=>{ge.current===t&&fe({...e,loading:!1})},()=>{ge.current===t&&fe({verbs:[],safe:!0,loading:!1})});let r=++_e.current;!j&&ve&&n&&ue?(me({recommended:[],other:[],loading:!0}),xr(n.path).then(e=>{_e.current===r&&me({...e,loading:!1})},()=>{_e.current===r&&me({recommended:[],other:[],loading:!1})})):me({recommended:[],other:[],loading:!1})},[e,ve,n?.path,n?.isDirectory,ye.length,j]),(0,Y.useEffect)(()=>{if(!e||j||!be){he(null);return}let t=!0;return br(be).then(e=>{t&&he(e)},()=>{t&&he(null)}),()=>{t=!1}},[e,be,j]),!e)return null;let N=[],P=[],F=()=>_||l?N:qr(N,le),xe=new Set((C??[]).map(S)),Se=e.background?t?[t]:[]:e.paths,Ce=Se.length>0&&Se.every(e=>xe.has(S(e))),we=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&E(e.path)).map(e=>e.path),Te=()=>n?Ee(n.path,n.isDirectory):`Archive`,Ee=(e,t)=>{let n=ae(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},De=async(e,n=Te())=>{let r=await kr(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?re?.(r.path,!0):wa(r.error??A(`could_not_create_the_archive`)))},Oe=e=>xi(e.join(`
`)),ke=new Map(Object.entries(k??{}).map(([e,t])=>[e.toLowerCase(),t])),Ae=e=>ke.get(ae(e).toLowerCase())??null,je=async(e,t)=>{let n=await Da(e,t);n.ok?oe?.():wa(n.error??A(`git_index_change_failed`))},I=async e=>{let t=await e;t.ok?oe?.():wa(t.message??A(`git_operation_failed`))},Me=e=>{let n=[],r=[];for(let t of e){let e=Ae(t);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(t),e!==`??`&&e[0]!==`.`&&n.push(t))}let i=[{label:A(`git_commit`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>se?.(e)},{label:A(`git_fetch`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void I(Aa(t))},{label:A(`git_pull`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void I(ja(t))},{label:A(`git_push`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void I(Ma(t))}];return r.length>0&&i.push({label:A(`git_stage`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void je(r,!1)}),n.length>0&&i.push({label:A(`git_unstage`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:r.length===0,onSelect:()=>void je(n,!0)}),i},Ne=async()=>{if(!be||M===null)return;let e=await mr(be,!M);e.ok?(he(e.enabled),v?.()):wa(e.error??A(`could_not_change_the_case_sensitivity`))},Pe=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await wr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await wr(e,t,`${a}\\${Ga(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?v?.():wa(o.error??A(`could_not_create_the_link`))},L=async e=>{if(!n)return;let r=await Vr(t);r&&await Pe(e,n.path,r,ae(n.path),e.endsWith(`-copy`))},R=async e=>{let n=ce?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=S(a)===S(t);await Pe(n,r.path,t,ae(r.path),i&&!o)}},Fe=async e=>{let t=null;for(let n of e)t??=(await _r(n)).error;t?wa(t):v?.()},Ie=async e=>{let n=e===`file`?await Jr():await Vr();if(!n)return;let r=await _r(n,t);r.ok?v?.():wa(r.error??A(`could_not_create_the_shortcut`))},Le=async()=>{let t=(await Dr(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Va({paths:t})},Re=()=>{let e=ce?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:A(`cancel_selected_link`),icon:(0,$.jsx)(et,{size:14}),onSelect:()=>Va(null)},...t?[{label:A(`hard_link`),icon:(0,$.jsx)(Jt,{size:14}),separatorBefore:!0,onSelect:()=>void R(`hard`)}]:[],{label:A(`symbolic_link`),icon:(0,$.jsx)(Jt,{size:14}),separatorBefore:!t,onSelect:()=>void R(`symbolic-file`)},...n?[...ue?[{label:A(`directory_junction`),icon:(0,$.jsx)(ot,{size:14}),onSelect:()=>void R(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void R(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void R(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void R(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void R(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void R(`symbolic-copy`)}]:[]]};if(e.background){if(h&&P.push({label:A(`new_folder`),icon:(0,$.jsx)(ht,{size:16}),shortcut:Hr(i.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:A(`folder`),icon:(0,$.jsx)(ot,{size:14}),onSelect:()=>h(!1)}),!j&&ue&&e.push({label:A(`case_sensitive_folder`),icon:(0,$.jsx)($e,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...Pa.map((e,t)=>({label:`${A(e.label)} (${e.extension})`,icon:(0,$.jsx)(Jt,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),!j&&ue&&e.push({label:A(`shortcut_to_a_file`),icon:(0,$.jsx)(Qe,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`file`)},{label:A(`shortcut_to_a_folder`),icon:(0,$.jsx)(ot,{size:14}),onSelect:()=>void Ie(`folder`)}),N.push({id:`new`,label:A(`new`),icon:(0,$.jsx)(ht,{size:14}),children:e,onSelect:()=>void 0})}if(j||N.push({id:`create_link`,label:A(`create_link`),icon:(0,$.jsx)(Qe,{size:14}),disabled:!ce,children:Re(),onSelect:()=>void 0}),_)return(0,$.jsx)(Ei,{items:F(),onClose:o,quick:P,x:e.x,y:e.y});!j&&s&&N.push({id:`open_in_new_tab`,label:A(`open_in_new_tab`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>s(t,!0)}),N.push({id:`copy_as_path`,label:A(`copy_as_path`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void Oe([t])}),y&&N.push({id:`add_to_file_tray`,label:A(`add_to_file_tray`),icon:(0,$.jsx)(qt,{size:14}),onSelect:()=>y([t])}),!j&&(Ce?x:b)&&N.push({id:`add_to_favorites`,label:A(Ce?`remove_from_favorites`:`add_to_favorites`),icon:Ce?(0,$.jsx)(Wt,{size:14}):(0,$.jsx)(nn,{size:14}),onSelect:()=>Ce?x?.([t]):b?.([t])}),!j&&M!==null&&N.push({id:`case_sensitive_names`,label:A(`case_sensitive_names`),icon:(0,$.jsx)($e,{size:14}),checked:M,onSelect:()=>void Ne()}),!j&&oe&&ie&&N.push({id:`git`,label:A(`git`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,children:Me([]),onSelect:()=>void 0}),!j&&O&&(N.push({id:`open_in_terminal`,label:A(`open_in_terminal`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void Sr(t)}),N.push({id:`show_in_explorer`,label:A(ue?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(ot,{size:14}),separatorBefore:!0,onSelect:()=>void Lr(t)})),m&&P.push({label:A(`paste`),icon:(0,$.jsx)(Nt,{size:16}),disabled:!a,shortcut:Hr(i.paste),onSelect:()=>m(t)}),j||P.push({label:A(`properties`),icon:(0,$.jsx)(bt,{size:16}),shortcut:Hr(i.properties),onSelect:()=>void hr([t])})}else{if(l&&N.push({label:A(`choose`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&N.push({id:`open`,label:A(`open`),icon:(0,$.jsx)(Tt,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&N.push({id:`open_in_new_tab`,label:A(`open_in_new_tab`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>s(n.path,!0)}),m&&N.push({id:`paste_into_folder`,label:A(`paste_into_folder`),icon:(0,$.jsx)(Nt,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),j||N.push({id:`open_in_terminal`,label:A(`open_in_terminal`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void Sr(n.path)})),!j&&ve&&n&&!n.isDirectory&&ee&&N.push({id:`open_as_archive`,label:A(`open_as_archive`),icon:(0,$.jsx)(sn,{size:14}),onSelect:()=>ee(n.path)}),!j&&oe&&ie&&N.push({id:`git`,label:A(`git`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,children:Me(e.paths),onSelect:()=>void 0}),!j&&we.length>0&&T&&N.push({id:`extract_archive`,label:A(`extract_archive`),icon:(0,$.jsx)(sn,{size:14}),separatorBefore:!0,children:[{label:A(`extract_here`),icon:(0,$.jsx)(sn,{size:14}),onSelect:()=>T(we,{base:`here`})},{label:A(`extract_here_and_free_the_archive_s_space`),icon:(0,$.jsx)(sn,{size:14}),onSelect:()=>T(we,{base:`here`,deleteAfter:!0,inPlace:!0})},{label:A(`extract_here_and_unpack_the_inner_archives`),icon:(0,$.jsx)(sn,{size:14}),onSelect:()=>T(we,{base:`here`,nested:!0})},{label:A(`extract_here_free_the_space_and_unpack_the_inner_archives`),icon:(0,$.jsx)(sn,{size:14}),onSelect:()=>T(we,{base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:A(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(sn,{size:14}),separatorBefore:!0,onSelect:()=>T(we,{base:`named`})},{label:A(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(sn,{size:14}),onSelect:()=>T(we,{base:`auto`})},{label:A(`extract_here_and_delete`),icon:(0,$.jsx)(sn,{size:14}),separatorBefore:!0,onSelect:()=>T(we,{base:`here`,deleteAfter:!0})},{label:A(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(sn,{size:14}),onSelect:()=>T(we,{base:`named`,deleteAfter:!0})},{label:A(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(sn,{size:14}),onSelect:()=>T(we,{base:`auto`,deleteAfter:!0})},{label:A(`extract_to`),icon:(0,$.jsx)(ot,{size:14}),separatorBefore:!0,onSelect:()=>T(we,{base:`choose`})}],onSelect:()=>void 0}),te===`windows`&&!j&&ve&&n&&D&&N.push({id:`add_to_start_menu`,label:A(`add_to_start_menu`),icon:(0,$.jsx)(Xe,{size:14}),separatorBefore:!0,children:[{label:A(`add_to_user_start_menu`),icon:(0,$.jsx)(Xe,{size:14}),onSelect:()=>D(n.path,`user`,!1)},{label:A(`pin_to_user_start_menu`),icon:(0,$.jsx)(Et,{size:14}),onSelect:()=>D(n.path,`user`,!0)},{label:A(`add_to_global_start_menu`),icon:(0,$.jsx)(qe,{size:14}),separatorBefore:!0,onSelect:()=>D(n.path,`machine`,!1)},{label:A(`pin_to_global_start_menu`),icon:(0,$.jsx)(Et,{size:14}),onSelect:()=>D(n.path,`machine`,!0)}],onSelect:()=>void 0}),!j&&ue&&ve&&n){let e=[];if(pe.loading)e.push({label:A(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of pe.recommended)e.push({label:t.name,group:A(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(vt,{size:14}),onSelect:()=>void Ir(n.path,t.path).then(e=>{e||gr(n.path)})});for(let t of pe.other)e.push({label:t.name,group:A(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(vt,{size:14}),onSelect:()=>void Ir(n.path,t.path).then(e=>{e||gr(n.path)})})}e.push({label:A(`choose_another_app`),icon:(0,$.jsx)(vt,{size:14}),separatorBefore:!0,onSelect:()=>void gr(n.path)}),N.push({id:`open_with_2`,label:A(`open_with_2`),icon:(0,$.jsx)(vt,{size:14}),children:e,onSelect:()=>void gr(n.path)})}if(!j&&te===`windows`&&e.paths.length>0&&N.push({id:`share`,label:A(`share`),icon:(0,$.jsx)(Qe,{size:14}),separatorBefore:!0,onSelect:()=>void or(e.paths).then(e=>{e.ok||wa(e.error??A(`could_not_open_the_share_sheet`))})}),j||N.push({id:`compress`,label:A(`compress`),icon:(0,$.jsx)(sn,{size:14}),separatorBefore:!0,children:[{label:A(`compress_to_zip`),icon:(0,$.jsx)(sn,{size:14}),onSelect:()=>void De(e.paths)},{label:A(`compress_to`),icon:(0,$.jsx)(sn,{size:14}),onSelect:()=>ne?.(e.paths,Te())}],onSelect:()=>void 0}),!j&&(e?.paths.length??0)>0){let e=[{label:A(`select_link_source`),icon:(0,$.jsx)(Qe,{size:14}),onSelect:()=>void Le()},...ce?[{label:A(`cancel_selected_link`),icon:(0,$.jsx)(et,{size:14}),onSelect:()=>Va(null)}]:[],...ve&&n?n.isDirectory?[{label:A(`symbolic_link`),icon:(0,$.jsx)(ot,{size:14}),separatorBefore:!0,onSelect:()=>void L(`symbolic-folder`)},...ue?[{label:A(`directory_junction`),icon:(0,$.jsx)(ot,{size:14}),onSelect:()=>void L(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void L(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void L(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void L(`symbolic-copy`)}]:[{label:A(`symbolic_link`),icon:(0,$.jsx)(Jt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`symbolic-file`)},{label:A(`hard_link`),icon:(0,$.jsx)(Jt,{size:14}),onSelect:()=>void L(`hard`)}]:[]];N.push({id:`create_link`,label:A(`create_link`),icon:(0,$.jsx)(Qe,{size:14}),children:e,onSelect:()=>void 0})}!j&&ue&&e.paths.length>0&&N.push({id:`create_shortcut`,label:A(`create_shortcut`),icon:(0,$.jsx)(Qe,{size:14}),onSelect:()=>void Fe(e.paths)}),!j&&n?.isDirectory&&M!==null&&N.push({id:`case_sensitive_names`,label:A(`case_sensitive_names`),icon:(0,$.jsx)($e,{size:14}),checked:M,onSelect:()=>void Ne()}),N.push({id:`copy_as_path`,label:A(`copy_as_path`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void Oe(e.paths)}),y&&N.push({id:`add_to_file_tray`,label:A(`add_to_file_tray`),icon:(0,$.jsx)(qt,{size:14}),onSelect:()=>y(e.paths)}),!j&&(Ce?x:b)&&N.push({id:`add_to_favorites`,label:A(Ce?`remove_from_favorites`:`add_to_favorites`),icon:Ce?(0,$.jsx)(Wt,{size:14}):(0,$.jsx)(nn,{size:14}),onSelect:()=>Ce?x?.(Se):b?.(Se)}),j||N.push({id:`show_in_explorer`,label:A(ue?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(ot,{size:14}),separatorBefore:!0,onSelect:()=>void Lr(Se[0])}),p&&P.push({label:A(`cut`),icon:(0,$.jsx)(it,{size:16}),shortcut:Hr(i.cut),onSelect:()=>p(e.paths,!0)},{label:A(`copy`),icon:(0,$.jsx)(dt,{size:16}),shortcut:Hr(i.copy),onSelect:()=>p(e.paths,!1)}),ve&&n&&d&&P.push({label:A(`rename`),icon:(0,$.jsx)(ln,{size:16}),shortcut:Hr(i.rename),onSelect:()=>d(n.path)}),f&&P.push({label:A(`delete`),icon:(0,$.jsx)(at,{size:16}),danger:!0,shortcut:Hr(i.delete),onSelect:()=>f(e.paths)}),j||P.push({label:A(`properties`),icon:(0,$.jsx)(bt,{size:16}),shortcut:Hr(i.properties),onSelect:()=>void hr(e.paths)})}if(de.loading)N.push({id:`more_actions`,label:A(`more_actions`),icon:(0,$.jsx)(vt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(de.verbs.length>0){let e={items:[],children:new Map};for(let t of de.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(Wa,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Fr(ye,de.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(Wa,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];N.push({id:`more_actions`,label:A(de.safe?`more_actions`:`more_actions_extensions`),icon:(0,$.jsx)(vt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(Ei,{items:F(),onClose:o,quick:P,x:e.x,y:e.y})}function Wa({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(Tt,{size:14});case`document`:return(0,$.jsx)(hn,{size:14});case`cut`:return(0,$.jsx)(it,{size:14});case`copy`:return(0,$.jsx)(dt,{size:14});case`paste`:return(0,$.jsx)(Nt,{size:14});case`trash`:return(0,$.jsx)(at,{size:14});case`pencil`:return(0,$.jsx)(ln,{size:14});case`gear`:return(0,$.jsx)(bt,{size:14});case`star`:return(0,$.jsx)(Xe,{size:14});case`pin`:return(0,$.jsx)(Et,{size:14});case`executable`:return(0,$.jsx)(vt,{size:14});case`share`:return(0,$.jsx)(Qe,{size:14});case`arrow`:return(0,$.jsx)(Tt,{size:14});default:return(0,$.jsx)(xt,{size:14})}}function Ga(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var Ka=pe();function qa({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,Y.useRef)(e);a.current=e;let o=(0,Y.useRef)(t);o.current=t;let s=t!==void 0;(0,Y.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var Ja=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Ya=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Xa=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Za=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Qa=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function $a({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=H(),a=(0,Y.useRef)(null),[o,s]=(0,Y.useState)(e),[c,l]=(0,Y.useState)(t),[u,d]=(0,Y.useState)(`zip`),[f,p]=(0,Y.useState)(`5`),[m,h]=(0,Y.useState)(`default`),[g,_]=(0,Y.useState)(`none`),[v,y]=(0,Y.useState)(``),[b,x]=(0,Y.useState)(`0`),[S,C]=(0,Y.useState)(!1);qa({onCancel:n,initialFocus:a}),(0,Y.useEffect)(()=>{a.current?.select()},[]);let w=Ja.find(e=>e.value===u)??Ja[0],T=u===`zip`||u===`zipx`,E=g!==`none`,ee=T||u===`7z`,D=u===`zip`||u===`7z`,O=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:ee?g:`none`,password:E?v:void 0,splitSize:D?Number(b):0});n(),await e};return(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,$.jsxs)(eo,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(to,{children:i(`compress_to`)}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`archive_name`)}),(0,$.jsx)(io,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&O()}}),(0,$.jsx)(ao,{children:w.extension})]}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`format`)}),(0,$.jsx)(A,{onChange:e=>d(e),options:Ja.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`method`)}),(0,$.jsx)(A,{disabled:!T,onChange:h,options:Ya.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`encryption`)}),(0,$.jsx)(A,{disabled:!ee,onChange:e=>{_(e),e===`none`&&y(``)},options:Xa.map(e=>({...e,label:i(e.label)})),value:ee?g:`none`,width:236,zIndex:3700})]}),E&&(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`password`)}),(0,$.jsx)(io,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`split_volumes`)}),(0,$.jsx)(A,{disabled:!D,onChange:x,options:Za.map(e=>({...e,label:i(e.label)})),value:D?b:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`compression_level`)}),(0,$.jsx)(A,{disabled:!w.level,onChange:p,options:Qa.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(no,{$stack:!0,children:[(0,$.jsx)(ro,{children:i(`destination`)}),(0,$.jsxs)(oo,{children:[(0,$.jsx)(so,{title:o,children:o}),(0,$.jsx)(lo,{disabled:S,onClick:()=>void Vr(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(co,{children:[(0,$.jsx)(lo,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(uo,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void O(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var eo=V(ki)`
    width: min(490px, 100%);
    padding: 18px;
`,to=V(Oi)`
    margin: 0 0 18px;
`,no=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,ro=V.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,io=V(Pe)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,ao=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,oo=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,so=V.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,co=V(ji)`
    margin-top: 20px;
`,lo=V(I)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,uo=V(e)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function fo({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=H(),c=(0,Y.useRef)(null);if(qa({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?me:I;return(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,$.jsxs)(po,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Oi,{children:t}),(0,$.jsx)(mo,{children:n}),(0,$.jsxs)(ji,{children:[(0,$.jsx)(I,{onClick:o,type:`button`,children:s(`cancel`)}),(0,$.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var po=V(ki)`
    width: min(420px, 100%);
`,mo=V.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function ho({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=H(),[c,l]=(0,Y.useState)(t),[u,d]=(0,Y.useState)(i??r?.[0]?.value),f=(0,Y.useRef)(null);qa({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,Y.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(go,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(_o,{as:`h3`,children:e}),(0,$.jsx)(vo,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,$.jsx)(yo,{children:r.map(e=>(0,$.jsx)(bo,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,$.jsxs)(xo,{children:[(0,$.jsx)(ne,{onClick:a,type:`button`,children:s(`cancel`)}),(0,$.jsx)(So,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var go=V(ki)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,_o=V(Oi)`
    margin-bottom: 14px;
    font-size: 13px;
`,vo=V(d)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,yo=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,bo=V.button`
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
`,xo=V(ji)`
    margin-top: 18px;
`,So=V(e)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Co({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=H(),o=(0,Y.useRef)(null);return qa({onCancel:r,initialFocus:o}),(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,$.jsxs)(To,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Oi,{children:a(`the_program_is_running`)}),(0,$.jsx)(Eo,{children:t}),(0,$.jsx)(Do,{children:e.map(e=>(0,$.jsx)(wo,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(ji,{children:[(0,$.jsx)(I,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,$.jsx)(me,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function wo({program:e,title:t}){let n=Yn(e.path,!1,!0);return(0,$.jsxs)(Oo,{title:e.path,children:[(0,$.jsx)(ko,{children:n?(0,$.jsx)(Ao,{alt:``,src:n}):(0,$.jsx)(jo,{})}),(0,$.jsxs)(Mo,{children:[(0,$.jsx)(No,{children:e.name}),(0,$.jsx)(Po,{children:t})]})]})}var To=V(ki)`
    width: min(520px, 100%);
`,Eo=V.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Do=V.div`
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
`,Oo=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,ko=V.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Ao=V.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,jo=V.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Mo=V.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,No=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Po=V.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Fo=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Io=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Lo=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Ro=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),zo=new Set([...Lo,...Ro]),Bo=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Vo({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=H(),[l,u]=(0,Y.useState)(!1),[d,f]=(0,Y.useState)(!1),[p,m]=(0,Y.useState)(!1),[h,g]=(0,Y.useState)(0),[v,y]=(0,Y.useState)(0),[b,x]=(0,Y.useState)(null),[S,C]=(0,Y.useState)(!1),[w,T]=(0,Y.useState)(!1),E=(0,Y.useRef)(null),ee=(0,Y.useRef)(null),D=(0,Y.useRef)(null),O=(0,Y.useRef)(null),[te,ne]=(0,Y.useState)(()=>{let e=pi(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),re=r?e?.path??null:null,k=Wn(re),ie=e?Ho(e.name):``,ae=!!e&&!e.isDirectory&&Fo.has(ie),oe=!!e&&!e.isDirectory&&Io.has(ie),se=!!e&&!e.isDirectory&&zo.has(ie),A=!!e&&!e.isDirectory&&Bo.has(ie),ce=!!e&&!e.isDirectory&&ie===`pdf`,j=Zn(ae?k:null,512,e?.modified??0),le=se&&Lo.has(ie),ue=Zn(se&&!le?k:null,1024,e?.modified??0),de=jn(le?k:null,e?.modified??0,ie),pe=jn(ae||oe?k:null,e?.modified??0,ie),me=Gn(ce?k:null,e?.modified??0),M=Yn(!ae&&!oe&&!se&&!A&&!ce?k:null,e?.isDirectory??!1);if((0,Y.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),y(0),T(!1)},[re]),(0,Y.useEffect)(()=>{if(!k||!A){x(null),C(!1);return}let e=!0;return C(!0),x(null),wn(k).then(t=>{e&&(x(t),C(!1))},()=>{e&&(x({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),C(!1))}),()=>{e=!1}},[k,A]),!e&&!s)return null;let he=e=>{D.current={x:e.clientX,width:ee.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},ge=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},_e=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ve=e=>{O.current={y:e.clientY,height:te},e.currentTarget.setPointerCapture(e.pointerId)},ye=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);ne(n),gi(`yafm.preview.media.height`,n)},be=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(Wo,{$open:r,children:[r&&(0,$.jsx)(Go,{onPointerDown:he,onPointerMove:ge,onPointerUp:_e,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(Ko,{$open:r,ref:ee,style:{width:r?t:0},children:(0,$.jsxs)(qo,{children:[(0,$.jsx)(ot,{size:56}),(0,$.jsx)(`span`,{children:s})]})})]});let N=()=>{let e=E.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,$.jsxs)(Wo,{$open:r,children:[r&&(0,$.jsx)(Go,{onPointerDown:he,onPointerMove:ge,onPointerUp:_e,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Ko,{$open:r,ref:ee,style:{width:r?t:0},children:[(0,$.jsx)(Jo,{style:{height:te},children:ae&&pe&&!l?(0,$.jsxs)(Zo,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,$.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:N,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),y(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>y(e.currentTarget.currentTime),playsInline:!0,poster:j??void 0,preload:`metadata`,ref:E,src:pe}),(0,$.jsx)(Qo,{$visible:!d,onClick:N,title:c(`play`),type:`button`,children:(0,$.jsx)(pn,{size:28})}),(0,$.jsxs)($o,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(es,{children:[(0,$.jsx)(`span`,{children:Uo(v)}),(0,$.jsx)(`span`,{children:Uo(h)})]}),(0,$.jsx)(_,{$fill:fe(v,0,h||0),"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=E.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,y(n)},step:.1,type:`range`,value:Math.min(v,h||0)})]})]}):oe&&pe?(0,$.jsx)(`audio`,{controls:!0,src:pe}):se&&(de??ue)?(0,$.jsx)(Yo,{children:(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:de??ue})}):ce&&me&&!w?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>T(!0),src:me}):ce?(0,$.jsx)(Jt,{size:64}):A?(0,$.jsx)(ts,{children:S||!b?(0,$.jsx)(rs,{children:c(`loading`)}):b.error?(0,$.jsx)(rs,{children:b.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ns,{children:b.text}),b.truncated&&(0,$.jsx)(rs,{children:c(`showing_the_first_256_kb`)})]})}):ae&&j?(0,$.jsx)(`img`,{alt:``,src:j}):M?(0,$.jsx)(`img`,{alt:``,src:M}):e.isDirectory?(0,$.jsx)(ot,{size:64}):(0,$.jsx)(Jt,{size:64})}),(0,$.jsx)(Xo,{onDoubleClick:()=>{ne(210),gi(`yafm.preview.media.height`,210)},onPointerDown:ve,onPointerMove:ye,onPointerUp:be,title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(is,{children:[(0,$.jsx)(as,{title:e.path,children:e.name}),o&&(0,$.jsx)(os,{children:o}),(0,$.jsx)(ss,{children:e.fields.map(e=>(0,$.jsxs)(cs,{children:[(0,$.jsx)(ls,{children:e.label}),(0,$.jsx)(us,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(ba,{value:e.time})})]},e.label))})]})]})]})}function Ho(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Uo(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Wo=V.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Go=V.div`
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
`,Ko=V.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${It}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,qo=V.div`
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
`,Jo=V.div`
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
`,Yo=V.div`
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
`,Xo=V.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Zo=V.div`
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
`,Qo=V.button`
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
`,$o=V.div`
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
`,es=V.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,ts=V.div`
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
`,ns=V.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,rs=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,is=V.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,as=V.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,os=V.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,ss=V.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,cs=V.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,ls=V.span`
    color: var(--text-muted);
`,us=V.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function ds({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=zn(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&li[e.icon]?(0,$.jsx)($.Fragment,{children:li[e.icon](t)}):(0,$.jsx)(ot,{size:t})}var fs=`yafm.colors.saved`,ps=`yafm.colors.history`,ms=24,hs=16,gs=0,_s=new Set;function vs(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function ys(e,t){let n=_i(e),r=new Set,i=[];for(let e of n??[]){let n=vs(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function bs(){return ys(fs,ms)}function xs(){return ys(ps,hs)}function Ss(){gs+=1;for(let e of _s)e()}function Cs(e){let t=vs(e);if(!t)return;let n=[t,...xs().filter(e=>e!==t)].slice(0,hs);di(ps,n),Ss()}function ws(e){let t=vs(e);if(!t)return;let n=[t,...bs().filter(e=>e!==t)].slice(0,ms);di(fs,n),Ss()}function Ts(e){let t=vs(e);t&&(di(fs,bs().filter(e=>e!==t)),Ss())}function Es(e){return _s.add(e),()=>{_s.delete(e)}}function Ds(){let e=(0,Y.useSyncExternalStore)(Es,()=>gs);return(0,Y.useMemo)(()=>({saved:bs(),history:xs()}),[e])}function Os(e){let t=vs(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function ks({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function As({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function js({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Ms({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=H(),s=(0,Y.useRef)(null),c=(0,Y.useRef)(null),l=(0,Y.useRef)(null),u=(0,Y.useRef)(!1),d=(0,Y.useRef)(!1),[f,p]=(0,Y.useState)(!1),[m,h]=(0,Y.useState)(null),g=Os(e)??{r:0,g:0,b:0},[_,v]=(0,Y.useState)(()=>As(g)),[y,b]=(0,Y.useState)(e),{saved:x,history:S}=Ds(),C=ks(js(_)),w=js(_),[T,E]=(0,Y.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),ee=(0,Y.useRef)(C);ee.current=C;let D=(0,Y.useCallback)(()=>{p(!1),d.current&&=(Cs(ee.current),!1)},[]),O=e=>{v(e);let n=ks(js(e));b(n),d.current=!0,t(n)},te=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||O(As({...w,[e]:n}))},ne=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,Y.useEffect)(()=>{if(f)return;let t=Os(e);t&&(v(As(t)),b(e))},[e,f]),(0,Y.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,Y.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,Y.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||D()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),D())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,D),window.addEventListener(`resize`,D),document.addEventListener(`scroll`,D,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,D),window.removeEventListener(`resize`,D),document.removeEventListener(`scroll`,D,!0)}},[f,D]);let re=()=>{if(n)return;if(f){D();return}let t=Os(e);t&&(v(As(t)),b(e)),p(!0)},k=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));O({..._,s:n,v:r})},ie=e=>{let n=Os(e);n&&(v(As(n)),b(e),ee.current=e,d.current=!1,t(e),Cs(e),p(!1))},ae=vs(e)??C;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ns,{$variant:a,"aria-label":i??r,disabled:n,onClick:re,ref:s,title:r,type:`button`,children:(0,$.jsx)(Ps,{$color:ae})}),f&&m&&(0,Ka.createPortal)((0,$.jsxs)(Fs,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(Is,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,k(e)},onPointerMove:e=>{u.current&&k(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)(Ls,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:ae}})}),(0,$.jsx)(Rs,{$fill:fe(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>O({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(zs,{children:[(0,$.jsx)(Bs,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=vs(n),i=r?Os(r):null;i&&(v(As(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,$.jsx)(Gs,{onClick:()=>ws(C),title:o(`save_color`),type:`button`,children:(0,$.jsx)(ht,{size:11})})]}),(0,$.jsx)(Vs,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(Hs,{children:[(0,$.jsx)(Us,{children:e.toUpperCase()}),(0,$.jsx)(Ws,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ne(e),onChange:t=>te(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,$.jsxs)(Ks,{children:[(0,$.jsx)(qs,{children:o(`saved_colors`)}),(0,$.jsx)(Js,{children:x.map(e=>(0,$.jsxs)(Ys,{children:[(0,$.jsx)(Xs,{$color:e,onClick:()=>ie(e),title:e,type:`button`}),(0,$.jsx)(Zs,{onClick:t=>{t.stopPropagation(),Ts(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(et,{size:8})})]},e))})]}),S.length>0&&(0,$.jsxs)(Ks,{children:[(0,$.jsx)(qs,{children:o(`color_history`)}),(0,$.jsx)(Js,{children:S.map(e=>(0,$.jsx)(Xs,{$color:e,onClick:()=>ie(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Ns=V.button`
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
`,Ps=V.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Fs=V.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Yt}
    ${rn}
`,Is=V.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Ls=V.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Rs=V(_)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,zs=V.div`
    display: flex;
    gap: 5px;
`,Bs=V(Pe)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Vs=V.div`
    display: flex;
    gap: 5px;
`,Hs=V.label`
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
`,Us=V.span`
    color: var(--text-muted);
    font-size: 9px;
`,Ws=V.input`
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
`,Gs=V.button`    display: grid;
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
`,Ks=V.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,qs=V.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Js=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Ys=V.div`
    position: relative;
`,Xs=V.button`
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
`,Zs=V.button`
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

    ${Ys}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Qs=`#64748b`;function $s(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function ec({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=H(),[c,l]=(0,Y.useState)(``),[u,d]=(0,Y.useState)(`#2dd4bf`),f=(0,Y.useRef)(null);N(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,Ka.createPortal)((0,$.jsxs)(tc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(nc,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(rc,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(et,{size:11})})]}),(0,$.jsxs)(ic,{children:[p.length===0&&(0,$.jsx)(sc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)(ac,{children:[(0,$.jsx)(Ms,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)(oc,{$color:t,$ink:$s(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)(Ze,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(cc,{children:[(0,$.jsx)(Ms,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)(lc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(uc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var tc=V.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${rn}
`,nc=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,rc=V.button`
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
`,ic=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,ac=V.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,oc=V.button`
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
`,sc=V.span`
    font-size: 11px;
    color: var(--text-muted);
`,cc=V.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,lc=V(Pe)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,uc=V.button`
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
`;function dc({path:e,name:t,isDirectory:n,size:r=18}){let i=Yn(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(ot,{size:r}):(0,$.jsx)(Wr,{name:Kr(t),size:r})}var fc=`application/x-yafm-paths`,pc=[fc,`text/uri-list`];function mc(e){return e?.types.some(e=>pc.includes(e.toLowerCase()))??!1}function hc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(fc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(_c).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var gc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function _c(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return gc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function vc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function yc(e,t,n=!0){e.dataTransfer.setData(fc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(vc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function bc({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:i,currentDirectory:a,onPosition:o,onAdd:s,onRemove:c,onClear:l,onClose:u,onCopyToClipboard:d,onTransfer:f}){let p=H(),[m,h]=(0,Y.useState)(()=>new Set),[g,_]=(0,Y.useState)(!1),v=(0,Y.useRef)(null),y=(0,Y.useMemo)(()=>e.filter(e=>m.has(e.path)),[e,m]),b=(0,Y.useMemo)(()=>t.filter(e=>m.has(e.path)),[t,m]),x=(0,Y.useRef)(null);if((0,Y.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=x.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&mc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=hc(t);n.length!==0&&(t.preventDefault(),s(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,s]),!r)return null;let S=new Set([...e,...t].map(e=>e.path)),C=S.size>0&&[...S].every(e=>m.has(e)),w=S.size,T=e=>{h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},E=()=>{h(C?new Set:S)},ee=e=>{v.current={x:e.clientX,y:e.clientY,left:i.x,top:i.y},e.currentTarget.setPointerCapture(e.pointerId),_(!0)},D=e=>{let t=v.current;t&&o({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},O=e=>{v.current&&(v.current=null,_(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=y.map(e=>e.path);e.length!==0&&(c(e),h(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=y.map(e=>e.path);e.length!==0&&d(e)},re=()=>{let e=new Map;for(let t of y)e.set(t.path,!0);for(let t of b)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&f(t,a,!0),r.length>0&&f(r,a,!1),h(new Set)},k=(e,t)=>{let n=m.has(e.path);return(0,$.jsxs)(jc,{$checked:n,draggable:!0,onClick:()=>T(e.path),onDragStart:r=>{yc(r,n&&m.size>0?[...new Set([...y,...b].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,$.jsx)(Mc,{$checked:n,onClick:t=>{t.stopPropagation(),T(e.path)},type:`button`,children:n&&(0,$.jsx)(Ze,{size:8})}),(0,$.jsx)(dc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,$.jsxs)(Nc,{children:[(0,$.jsx)(Pc,{children:e.name}),(0,$.jsx)(Fc,{children:z(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},ie=e=>{mc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(xc,{$dragging:g,"data-tray":`true`,ref:x,style:{left:i.x,top:i.y},onDragEnter:ie,onDragOver:ie,onDrop:e=>{let{paths:t}=hc(e);t.length>0&&(e.preventDefault(),s(t))},children:[(0,$.jsxs)(Sc,{onPointerDown:ee,onPointerMove:D,onPointerUp:O,children:[(0,$.jsxs)(Cc,{children:[(0,$.jsx)(qt,{size:12}),p(`tray`),(0,$.jsx)(Fe,{filled:!0,padding:`0 5px`,tone:`count`,children:w})]}),(0,$.jsxs)(wc,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(Tc,{onClick:E,title:p(C?`select_none`:`select_all`),type:`button`,children:p(C?`none`:`all`)}),(0,$.jsx)(Tc,{onClick:l,title:p(`remove_everything_from_the_tray`),type:`button`,children:p(`clear`)}),(0,$.jsx)(Ec,{onClick:u,title:p(`hide_the_tray`),type:`button`,children:(0,$.jsx)(et,{size:10})})]})]}),(0,$.jsxs)(Dc,{children:[(0,$.jsxs)(kc,{children:[p(`in_this_app`),(0,$.jsx)(Fe,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,$.jsx)(Oc,{children:p(`drag_files_or_folders_here`)}),e.map(e=>k(e,!0)),t.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(kc,{$clipboard:!0,children:[p(`clipboard`),(0,$.jsx)(Fe,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,$.jsx)(Ac,{children:p(`cut`)})]}),t.map(e=>k(e,n))]})]}),(0,$.jsxs)(Ic,{children:[(0,$.jsx)(Lc,{$plain:!0,disabled:y.length===0,onClick:ne,title:p(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:p(`to_clipboard`)}),(0,$.jsx)(Lc,{disabled:m.size===0||!a,onClick:re,type:`button`,children:p(`move_here`)}),(0,$.jsx)(Lc,{$danger:!0,disabled:y.length===0,onClick:te,type:`button`,children:p(`remove`)})]})]})}var xc=V.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Yt}
    ${rn}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,Sc=V.div`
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
`,Cc=V.span`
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
`,wc=V.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Tc=V.button`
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
`,Ec=V.button`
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
`,Dc=V.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Oc=V.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,kc=V.div`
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
`,Ac=V.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,jc=V.div`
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
`,Mc=V.button`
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
`,Nc=V.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Pc=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Fc=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ic=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Lc=V.button`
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
`,Rc=200,zc=3e3,Bc=new Set,Vc={},Hc=`yafm.columnWidths`,Uc=64,Wc=720,Gc=160;function Kc({listing:e,loading:t,error:n,find:a=fi,view:s,showImages:c,imageStripHeight:l=190,onImageStripHeight:u,onSort:d,onSetTags:f,onOpen:p,onOpenFile:h,onSelectEntry:g,onOpenExternally:_,showCheckboxes:v=!0,openOnSingleClick:y=!1,shortcuts:b=Qr(),enableShortcuts:x=!0,refreshToken:S=0,onRefresh:w,onRename:E,onClipboardChanged:D,cutPaths:te=Bc,onTransfer:ne,onAddToTray:re,platform:k,onAddFavorite:oe,onRemoveFavorite:se,favoritePaths:A,onExtractArchive:ce,onOpenAsArchive:le,onAddToStartMenu:ue,onPaste:fe,confirmDelete:pe=!1,previewVideoAudio:me=!1,previewVideoAutoplay:M=!1,showDetails:he=!0,onPreviewInfo:ge,onActivate:_e,groupOf:ye,onGridScroll:be,gridFooter:N,allowBackgroundMenu:P=!0,readOnly:F=!1,onSelectionChange:xe,onSelectionCountChange:Se,selectionMenuRequest:we,selectionMenuId:De,singleSelect:Oe=!1,pendingRename:ke=null,pendingRenameToken:Ae=0,selectMatchesToken:je=0,selectRequest:I=null,onLoadMore:Me,onLoadRest:Ne,onEnsureComplete:Pe,busyPaths:L=Vc}){let R=H(),Fe=la(),Ie=(0,Y.useRef)(null),Le=(0,Y.useRef)(null),Re=(0,Y.useRef)(null),ze=(0,Y.useRef)(0),Ve=(0,Y.useRef)(null),He=(0,Y.useRef)(null),Ue=(0,Y.useRef)(0),Ge=(0,Y.useRef)(null),[Ke,z]=(0,Y.useState)({top:0,height:640}),qe=(0,Y.useRef)(null),Je=(0,Y.useRef)(!1),Ye=(0,Y.useRef)(!1),Xe=(0,Y.useRef)(null),Qe=(0,Y.useRef)(null),[$e,B]=(0,Y.useState)(null),et=ve(l,u),[tt,nt]=(0,Y.useState)(Rc),[rt,it]=(0,Y.useState)(()=>new Set),[at,ot]=(0,Y.useState)(()=>_i(Hc)??{}),st=(0,Y.useRef)(rt),ct=(0,Y.useRef)([]);st.current=rt,(0,Y.useEffect)(()=>xe?.([...rt]),[rt,xe]),(0,Y.useEffect)(()=>Se?.(rt.size),[rt,Se]),(0,Y.useEffect)(()=>{let e=we;if(!e||e.token===dt.current)return;dt.current=e.token;let t=[...st.current].filter(e=>!Q(L,e));t.length!==0&&(ut({x:e.x,y:e.y,paths:t,background:!1}),yr().then(Et,()=>Et(!1)))},[L,we]);let[lt,ut]=(0,Y.useState)(null),dt=(0,Y.useRef)(0),[ft,pt]=(0,Y.useState)(null),[mt,ht]=(0,Y.useState)(null),[gt,_t]=(0,Y.useState)(null),[vt,yt]=(0,Y.useState)(null),bt=(0,Y.useRef)(vt);bt.current=vt;let xt=(0,Y.useRef)(0),V=(0,Y.useRef)(_e);V.current=_e;let[St,Ct]=(0,Y.useState)(()=>{let e=pi(`yafm.preview.width`,320);return e>=220?e:320}),wt=(0,Y.useCallback)(e=>{Ct(e),gi(`yafm.preview.width`,e)},[]),[Tt,Et]=(0,Y.useState)(!1),Dt=(0,Y.useCallback)((e,t)=>{let n=[...st.current];n.length!==0&&(ut({x:e,y:t,paths:n,background:!1}),yr().then(Et,()=>Et(!1)))},[]);(0,Y.useEffect)(()=>{if(De)return Si(De,rt.size>0?Dt:null),()=>Si(De,null)},[De,rt,Dt]),(0,Y.useEffect)(()=>{it(new Set),yt(null),ut(null),qe.current=null},[e?.path]),(0,Y.useEffect)(()=>{it(new Set),yt(null),qe.current=null},[S]);let Ot=a.query.length>0,kt=(0,Y.useMemo)(()=>We.filter(e=>s.columns?.includes(e.id)),[s.columns]),At=s.columns?.includes(`linkTarget`)??!1,jt=(0,Y.useCallback)(e=>Math.min(Wc,Math.max(Uc,at[e.id]??e.width)),[at]),Mt=(0,Y.useMemo)(()=>`minmax(160px, 1fr) ${kt.map(e=>`${jt(e)}px`).join(` `)}`.trim(),[kt,jt]),Nt=(0,Y.useRef)(null),Pt=(0,Y.useRef)(null),Ft=()=>Math.floor(Pt.current?.getBoundingClientRect().width??Gc),It=e=>{let t=kt[0];t&&(e.preventDefault(),e.stopPropagation(),Nt.current={left:{id:t.id,start:jt(t)},startX:e.clientX,nameStart:Ft()})},Lt=(e,t)=>{let n=kt[t],r=kt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Nt.current={left:{id:n.id,start:jt(n)},right:{id:r.id,start:jt(r)},startX:e.clientX,nameStart:0})},Rt=e=>ot(t=>{let n={...t};return delete n[e],di(Hc,n),n});(0,Y.useEffect)(()=>{let e=e=>{let t=Nt.current;if(!t)return;let n=e.clientX-t.startX;ot(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Gc),i=Math.min(Math.min(Wc,t.left.start+r),Math.max(Uc,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Wc,Math.max(Uc,t.left.start+n)),a=Math.min(Math.min(Wc,r-Uc),Math.max(Math.max(Uc,r-Wc),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Nt.current&&(Nt.current=null,ot(e=>(di(Hc,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,Y.useEffect)(()=>{let e=()=>ot(()=>(di(Hc,{}),{}));return window.addEventListener(Be,e),()=>window.removeEventListener(Be,e)},[]);let zt=(0,Y.useMemo)(()=>({query:a?.query??``,matchCase:a?.matchCase??!1,regex:a?.regex??!1}),[a?.query,a?.matchCase,a?.regex]),Bt=a?.mode??`dim`,Vt=(0,Y.useDeferredValue)(zt),Ht=(0,Y.useRef)(null),U=(0,Y.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,s.sort===`size`||s.sort===`items`?e.folderSizes:null,s.sort===`size`||s.sort===`items`?e.counts:null,Ot,Vt,Bt,Fe,s.sort,s.sortDescending,R,te],i=r=>{let i=r.isDirectory?ua(Fe,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:Ot?bi(a,Vt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:te.has(r.fullPath)}},a=Ht.current,o=a!==null&&r.length===a.shape.length&&r.every((e,t)=>e===a.shape[t]),c=a!==null&&o&&a.entries.length<=e.entries.length&&(a.entries.length===0||a.entries[0]===e.entries[0]&&a.entries[a.entries.length-1]===e.entries[a.entries.length-1]),l=e.ordered&&(s.sort===`modified`||s.sort===`created`),u=$c(s,e,R),d;if(c&&a!==null){let t=[];for(let n=a.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);Ot&&Bt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?a.rows:[...a.rows,...t]:t.length>4e3?el([...a.rows,...t],s,e,R):tl(a.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!Ot||Bt===`dim`||e.ranges!==null);d=l?t:el(t,s,e,R)}return Ht.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,s.sort===`size`||s.sort===`items`?e?.folderSizes:null,s.sort===`size`||s.sort===`items`?e?.counts:null,Ot,Vt,Bt,Fe,s.sort,s.sortDescending,R,te]);ct.current=U,(0,Y.useEffect)(()=>{je!==0&&it(new Set(ct.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[je]);let Ut=Math.max(40,s.iconSize+20),Wt=(Me!==void 0||Ne!==void 0)&&!Ot?Math.max(U.length,e?.total??0):U.length,Gt=Math.min(Math.max(0,Math.floor(Ke.top/Ut)-4),Wt),Kt=Math.min(Wt,Gt+Math.ceil(Ke.height/Ut)+10),W=Math.min(Kt,U.length),qt=(0,Y.useMemo)(()=>U.slice(Math.min(Gt,U.length),W),[U,Gt,W]),Jt=Math.max(0,Kt-Math.max(Gt,U.length));(0,Y.useEffect)(()=>{U.length===0||Wt<=U.length||(Gt>=U.length?Ne?Ne():Me?.():Kt>=U.length&&Me?.())},[Me,Ne,U.length,Wt,Gt,Kt]),(0,Y.useEffect)(()=>{let e=He.current;if(!e||s.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),z({top:0,height:e.clientHeight});let t=()=>z(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[s.mode]),(0,Y.useEffect)(()=>{z(e=>({...e,top:0})),He.current&&He.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,Y.useEffect)(()=>{if(a.currentPath){if(s.mode===`list`){let e=U.findIndex(e=>e.entry.fullPath===a.currentPath),t=He.current;if(e<0||!t)return;let n=e*Ut;(n<t.scrollTop||n+Ut>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ie.current?.scrollIntoView({block:`nearest`})}},[a.currentPath,s.mode,U,Ut]);let[Yt,Xt]=(0,Y.useState)({section:0,line:0}),[Zt,Qt]=(0,Y.useState)({columns:0,header:44,gap:10,margin:22}),$t=(0,Y.useRef)(null),en=s.mode===`grid`,tn=(0,Y.useMemo)(()=>{if(!en)return[];if(!ye)return Ti(U,Di,e=>e.entry);let e=[];for(let t of U){let n=ye(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[U,en,ye]);(0,Y.useLayoutEffect)(()=>{let e=Xe.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Zt.margin;Qt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,nn]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let e=Xe.current;if(!e||s.mode!==`grid`)return;let t=new ResizeObserver(()=>nn(e=>e+1));return t.observe(e),()=>t.disconnect()},[s.mode]);let rn=(0,Y.useMemo)(()=>{let e=s.gridSize,t=Math.max(1,Zt.columns),{header:n,gap:r,margin:i}=Zt,a=0;return{items:tn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===tn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[tn,Zt,s.gridSize]),an=(0,Y.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=rn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Yt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Yt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[rn,Yt]),on=(0,Y.useRef)(null);(0,Y.useLayoutEffect)(()=>{let e=Xe.current,t=$t.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=pl(rn,Math.max(0,r-e.clientHeight/2));Xt(e=>e.section===i.section&&e.line===i.line?e:i)},[rn.columns,rn.tile,rn.header,rn.gap,rn.margin]),(0,Y.useLayoutEffect)(()=>{let e=on.current,t=Xe.current,n=$t.current;if(on.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Yt]);let sn=(0,Y.useRef)(0),cn=(0,Y.useCallback)(e=>{sn.current===0&&(sn.current=requestAnimationFrame(()=>{sn.current=0;let t=$t.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=an;if(r<a-2||r+i*1.5>a+o){let e=pl(rn,Math.max(0,r-i));Xt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Me?.()}))},[rn,an,Me]);(0,Y.useEffect)(()=>()=>{Ue.current!==0&&cancelAnimationFrame(Ue.current),sn.current!==0&&cancelAnimationFrame(sn.current)},[]);let ln=(0,Y.useCallback)(e=>{for(let t=0;t<rn.items.length;t++){let n=rn.items[t].section.items.findIndex(t=>m(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/rn.columns),i=rn.items[t].start+(r>0?rn.header+r*(rn.tile+rn.gap):0);return on.current={top:i},Xt({section:t,line:r}),!0}return!1},[rn]),un=(0,Y.useCallback)(e=>{let t=e.filter(e=>U.some(t=>m(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=U.findIndex(e=>m(e.entry.fullPath,n));return it(new Set(t)),qe.current=n,s.mode===`list`&&He.current&&r>=0?He.current.scrollTo({top:Math.max(0,r*Ut-He.current.clientHeight/2),behavior:`instant`}):ln(n),!0},[U,Ut,s.mode,ln]);(0,Y.useEffect)(()=>{let e=Le.current;e&&e.length!==0&&un(e)&&(Le.current=null)},[un]);let dn=(0,Y.useRef)(0);(0,Y.useEffect)(()=>{I&&m(I.directory,e?.path??``)&&I.token!==dn.current&&un(I.paths)&&(dn.current=I.token)},[I,e?.path,un]),(0,Y.useEffect)(()=>{on.current=null,Xt({section:0,line:0}),Xe.current&&Xe.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,Y.useEffect)(()=>{Yt.section<tn.length||(on.current=null,Xt({section:0,line:0}),Xe.current&&Xe.current.scrollTo({top:0,behavior:`instant`}))},[tn.length,Yt.section]),(0,Y.useEffect)(()=>{a.currentPath&&s.mode===`grid`&&ln(a.currentPath)},[a.currentPath,ln,s.mode]);let fn=(0,Y.useMemo)(()=>c?U.filter(e=>!e.entry.isDirectory&&Ci(e.entry.name)):[],[U,c]),pn=fn.length,mn=(0,Y.useMemo)(()=>fn.map(e=>e.entry.fullPath),[fn]),hn=(0,Y.useMemo)(()=>fn.slice(0,tt),[fn,tt]),gn=(0,Y.useMemo)(()=>c?Ti(hn,wi,e=>e.entry):[],[hn,c]),_n=(0,Y.useMemo)(()=>gn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[gn]),vn=mn.filter(e=>rt.has(e)).length,yn=mn.length>0&&vn===mn.length,bn=vn>0&&!yn;(0,Y.useEffect)(()=>{nt(Rc),Re.current=null,window.clearTimeout(ze.current)},[e?.path]),(0,Y.useEffect)(()=>{c&&s.mode===`list`||(Je.current=!1)},[c,s.mode]);let xn=(0,Y.useMemo)(()=>U.map(e=>e.entry.fullPath),[U]),Sn=(0,Y.useMemo)(()=>en?tn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):xn,[xn,en,tn]),Cn=U.length>0&&rt.size>=U.length,wn=rt.size>0&&!Cn,Tn=!Pe||Ot||(e?.entries.length??0)>=(e?.total??0),En=e=>{if(Oe)return;if(!Tn){Re.current=e,Pe?.(),window.clearTimeout(ze.current),ze.current=window.setTimeout(()=>{Re.current&&(Re.current=null,it(new Set(ct.current.map(e=>e.entry.fullPath))))},zc);return}let t=e===`rows`?xn:mn;window.clearTimeout(ze.current),Re.current=null,it(new Set(t)),qe.current=t[0]??null};(0,Y.useEffect)(()=>{let e=Re.current;if(!e||!Tn)return;window.clearTimeout(ze.current),Re.current=null;let t=e===`rows`?U.map(e=>e.entry.fullPath):mn;it(new Set(t)),qe.current=t[0]??null},[mn,U,Tn]);let Dn=()=>{Oe||(Cn?Pn():En(`rows`))},On=(0,Y.useCallback)((e,t)=>{Oe||e.length===0||(it(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(qe.current=e[0]??null))},[Oe]),kn=e?.path??``,An=(0,Y.useCallback)((e,t)=>{if(Oe){qe.current=t,it(new Set([t]));return}let n=e.ctrlKey||e.metaKey;it(r=>{if(e.shiftKey&&qe.current!==null){let e=xn.indexOf(qe.current),i=xn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(xn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),qe.current=t,e}return qe.current=t,new Set([t])})},[xn,Oe]),jn=(0,Y.useCallback)((e,t)=>{Ye.current=!1,An(e,t)},[An]),Mn=(0,Y.useCallback)((e,t)=>{Ye.current=!0,An(e,t)},[An]),Nn=(0,Y.useCallback)(e=>{Oe?(qe.current=e,it(new Set([e]))):(qe.current=e,it(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[Oe]),Pn=(0,Y.useCallback)(()=>{qe.current=null,Ye.current=!1,Re.current=null,window.clearTimeout(ze.current),it(new Set)},[]);(0,Y.useEffect)(()=>{if(Ae===0||!ke||xt.current===Ae||!e?.entries.some(e=>e.fullPath===ke))return;xt.current=Ae,qe.current=ke,it(new Set([ke])),yt({path:ke,value:ae(ke)});let t=U.findIndex(e=>e.entry.fullPath===ke),n=He.current;if(!(t<0||!n)){if(s.mode===`list`){let e=t*Ut;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ke)}"]`)?.scrollIntoView({block:`nearest`})})}},[He,e,ke,Ae,Ut,U,s.mode]),(0,Y.useEffect)(()=>{if(!vt)return;let e=U.findIndex(e=>e.entry.fullPath===vt.path),t=He.current;if(!(e<0||!t)){if(s.mode===`list`){let n=e*Ut;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(vt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[He,vt,Ut,U,s.mode]);let Fn=(0,Y.useCallback)(()=>ut(null),[]),In=(0,Y.useCallback)((e,t)=>{Q(L,e.fullPath)||(e.isDirectory?p(e.fullPath,$r(t)):h?.(e.fullPath,$r(t)))},[L,p,h]),Ln=(0,Y.useCallback)((e,t,n)=>{Q(L,e.fullPath)||B({entry:e,x:t,y:n})},[L]),Rn=(0,Y.useRef)(null),zn=(0,Y.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=rt.has(n)?[...rt]:[n];r.some(e=>Q(L,e))?e.preventDefault():yc(e,r)},[L,rt]),Bn=(0,Y.useCallback)(e=>{if(!mc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Rn.current=t?.dataset.directory===`true`?t.dataset.path??kn:kn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[kn]),Vn=(0,Y.useCallback)(e=>{if(F)return;let{paths:t,move:n}=hc(e),r=Rn.current??kn;Rn.current=null,t.length!==0&&ne&&(e.preventDefault(),ne(t,r,!e.ctrlKey&&n))},[kn,ne,F]),Hn=(0,Y.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),F||Q(L,t??kn)||!t&&!P||t&&Q(L,t))return;let n=st.current;t&&!n.has(t)&&it(new Set([t])),t&&(qe.current=t);let r=t?n.has(t)?[...n]:[t]:[];ut({x:e.clientX,y:e.clientY,paths:r,background:!t}),yr().then(Et,()=>Et(!1))},[P,L,kn]),Un=(0,Y.useCallback)(()=>w?.(),[w]),Wn=(e,t)=>{qe.current=e,it(new Set([e])),t&&yt({path:e,value:ae(e)}),Un()},Gn=ft&&(0,$.jsx)($a,{initialDirectory:kn,initialName:ft.name,onCancel:()=>pt(null),onCompress:async e=>{let t=await kr(ft.paths,e);return t.cancelled?!0:!t.ok||!t.path?(wa(t.error??R(`could_not_create_the_archive`)),!1):(Wn(t.path,!1),!0)}}),Kn=mt&&(0,$.jsx)(ho,{confirmLabel:R(`git_commit`),initial:``,onCancel:()=>ht(null),onConfirm:e=>{let t=mt;ht(null),Na(kn,e,t).then(e=>{e.ok?Un():wa(e.message??R(`git_operation_failed`))})},title:R(`git_commit_message`)}),qn=async(e,t=!1)=>{let n=e.filter(e=>!Q(L,e));if(n.length===0)return;let r=t;if(e.some(de)){let t=[];for(let n of e)if(!de(n))t.push(n);else{if(ct.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){wa(R(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await ai(n))}catch(e){wa(e instanceof Error?e.message:R(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Mr(n,r)&&(Et(!0),D?.())},Jn=async e=>{if(!e||Q(L,e))return;let t=await zr(e);t.cancelled||(t.ok?(Le.current=t.created,Un(),fe?.()):wa(R(`nothing_on_the_clipboard_could_be_pasted_here`)))},Yn=async(e,t=!1)=>{if(!kn)return;let n=e===null?await Cr(kn,t):await Or(kn,e);!n.ok||n.path===null?wa(n.error??R(`could_not_create_the_item`)):(qe.current=n.path,it(new Set([n.path])),yt({path:n.path,value:ae(n.path)}),Un())},Xn=e=>{Q(L,e.fullPath)||(it(new Set([e.fullPath])),qe.current=e.fullPath,yt({path:e.fullPath,value:e.name}))},Zn=(0,Y.useCallback)(e=>yt(t=>t&&{...t,value:e}),[]),Qn=(0,Y.useCallback)(()=>yt(null),[]),$n=(0,Y.useCallback)(async()=>{let e=bt.current;if(yt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=ct.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Q(L,e.path))return;let r=await Rr(e.path,t);r.ok?(Pn(),r.path&&E?.(e.path,r.path),Un(),window.setTimeout(()=>Un(),250)):wa(r.error??R(`could_not_rename_the_entry`))},[L,Pn,E,Un,R]),er=async(e,t=!1)=>{let n=e.filter(e=>!Q(L,e));if(n.length===0||(t||pe)&&!await tr(n,t))return;let r=t,i=await Ar(n,r);if(!i.ok&&i.needsPermanent){if(!await tr(n,!0))return;r=!0,i=await Ar(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await nr(n,r,i.running??[],!1))return;i=await Ar(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await nr(n,r,i.running??[],!0);else if(i.ok)Pn(),Un();else{if(i.cancelled){Un();return}wa(i.error??R(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},tr=(0,Y.useCallback)((e,t)=>new Promise(n=>_t({paths:e,permanent:t,resolve:n})),[]),nr=(0,Y.useCallback)((e,t,n,r)=>new Promise(i=>_t({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),rr=(0,Y.useCallback)(e=>{_t(t=>(t?.resolve(e),null))},[]),ir=(0,Y.useCallback)(()=>Ye.current&&Qe.current!==null,[]),ar=(0,Y.useCallback)(()=>ir()?_n:Sn,[ir,_n,Sn]),or=(0,Y.useCallback)(e=>{let t=ir(),n=t?Qe.current:s.mode===`grid`?Xe.current:He.current;if(!n||!t&&s.mode===`list`&&(e===`left`||e===`right`))return;let r=ar();if(r.length===0)return;let i=qe.current&&r.includes(qe.current)?qe.current:rt.size===1?[...rt][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=o?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Jc(a,o.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(it(new Set([u])),qe.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[ar,rt,ir,s.mode]);(0,Y.useEffect)(()=>{if(!x||lt)return;let e=e=>{if(Zr(e.target))return;V.current?.();let t=Br(e),n=[...rt],r=n.length===1?U.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),or(t.slice(5));else if(t===`home`||t===`end`){let n=ar();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];it(new Set([r])),qe.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(b,`copy`,t)&&i(()=>{n.length>0&&qn(n)}),!F&&J(b,`duplicate`,t)&&i(()=>{n.length!==0&&kn&&sr(n,kn,!1).then(e=>{e.ok&&(e.created.length>0&&it(new Set(e.created)),Un())})}),J(b,`cut`,t)&&i(()=>{n.length>0&&qn(n,!0)}),!F&&J(b,`paste`,t)&&i(()=>void Jn(kn)),!F&&J(b,`delete`,t)&&i(()=>{n.length>0&&er(n)}),!F&&J(b,`deletePermanently`,t)&&i(()=>{n.length>0&&er(n,!0)}),J(b,`selectAll`,t)&&i(()=>{En(Je.current&&c&&mn.length>0?`previews`:`rows`)}),J(b,`invertSelection`,t)&&i(()=>{it(new Set(xn.filter(e=>!rt.has(e)))),qe.current=xn[0]??null}),!F&&J(b,`rename`,t)&&r&&i(()=>void Xn(r)),J(b,`open`,t)&&r&&!Q(L,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):h?.(r.fullPath)}),!F&&J(b,`newFolder`,t)&&i(()=>void Yn(null)),!F&&J(b,`terminal`,t)&&i(()=>void Sr(kn)),!F&&J(b,`properties`,t)&&i(()=>void hr(n.length>0?n:kn?[kn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[xn,L,qn,Yn,kn,x,lt,p,h,ar,Jn,mn,F,er,Xn,U,rt,b,c,or]);let cr=gt?.running?(0,$.jsx)(Co,{confirmLabel:gt.permanent?R(`delete`):R(`move`),message:gt.blocked?R(`programs_are_using_target_close_them_and_try_again`,{programs:hl(gt.programs),target:gt.paths.length===1?R(`this_item`):R(`count_items`,{count:gt.paths.length})}):R(`programs_are_using_target_continue`,{programs:hl(gt.programs),target:gt.paths.length===1?R(`this_item`):R(`count_items`,{count:gt.paths.length})}),onCancel:()=>rr(!1),onConfirm:gt.blocked?void 0:()=>rr(!0),programs:gt.programs??[]}):gt?(0,$.jsx)(fo,{confirmLabel:gt.permanent?R(`delete`):R(`move`),danger:gt.permanent,message:gt.permanent?R(`permanently_delete_target_this_cannot_be_undone`,{target:gt.paths.length===1?R(`this_item`):R(`count_items`,{count:gt.paths.length})}):R(`move_target_to_the_recycle_bin`,{target:gt.paths.length===1?R(`this_item`):R(`count_items`,{count:gt.paths.length})}),onCancel:()=>rr(!1),onConfirm:()=>rr(!0),open:!0,title:gt.permanent?R(`delete_permanently`):R(`move_to_the_recycle_bin`)}):null,G=(0,Y.useMemo)(()=>{if(!e||rt.size===0)return null;let t=xn.find(e=>rt.has(e));return t?U.find(e=>e.entry.fullPath===t)?.entry??null:null},[xn,e,U,rt]),lr=(0,Y.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:ae(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:R(`type`),value:R(`folder`)},{label:R(`location`),value:e.parent??`—`},{label:R(`path`),value:e.path},{label:R(`size`),value:o(t)},{label:R(`items`),value:r(R,n,`k_1_item`,`count_items`)},{label:R(`modified`),value:`—`},{label:R(`created`),value:`—`},{label:R(`attributes`),value:`—`}]}},[e,R]),ur=(0,Y.useMemo)(()=>{if(!G||!e)return null;let t=G.isDirectory?e.folderSizes[G.name]:void 0,n=e.tags[G.name]??[],r=G.name.lastIndexOf(`.`),i=r>0&&r<G.name.length-1?G.name.slice(r+1).toUpperCase():`—`;return{name:G.name,path:G.fullPath,isDirectory:G.isDirectory,size:G.size,modified:G.modified,created:G.created,fields:[{label:R(`type`),value:pa(G.name,G.isDirectory,G.linkTarget,R)},...G.isDirectory&&e.repositories?.includes(G.name)?[{label:R(`git`),value:R(`git_repository`)}]:[],...G.isEncrypted?[{label:R(`encryption`),value:R(`password_required`)}]:[],{label:R(`extension`),value:G.isDirectory?`—`:i},{label:R(`location`),value:e.path},{label:R(`full_path`),value:G.fullPath},{label:R(`size`),value:G.isDirectory?t===void 0?`—`:o(t):o(G.size)},...G.isDirectory?[{label:R(`items`),value:`${e.counts[G.name]??`—`}`}]:[],{label:R(`modified`),value:Ee(G.modified),time:G.modified},{label:R(`created`),value:Ee(G.created),time:G.created},{label:R(`link_status`),value:G.linkTarget==null?G.linkCount>1?R(`hard_link`):`—`:G.linkValid?`ok`:R(`broken`)},...G.linkTarget?[{label:R(`target`),value:G.linkTarget}]:[],...G.linkCount>1?[{label:R(`links`),value:String(G.linkCount)}]:[],{label:R(`attributes`),value:[G.isHidden?R(`hidden`):``,G.isSystem?R(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:R(`tags`),value:n.join(`, `)}]:[]]}},[e,G,R]),dr=lt?.paths.length===1?lt.paths[0]:null,fr=dr?U.find(e=>e.entry.fullPath===dr)?.entry:void 0,pr=fr?{path:fr.fullPath,isDirectory:fr.isDirectory}:null,mr=(0,Y.useMemo)(()=>{let e=new Map(U.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(lt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[lt,U]),gr=ur??lr,_r=(0,Y.useRef)(ge);_r.current=ge,(0,Y.useEffect)(()=>{_r.current?.(gr)},[ge,gr]);let vr=he&&gr&&(0,$.jsx)(Vo,{info:gr,onWidth:wt,selectionNote:rt.size>1?r(R,rt.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:me,videoAutoplay:M,width:St});return n&&!e?(0,$.jsx)(lu,{children:(0,$.jsx)(du,{children:n})}):!e&&!t?(0,$.jsx)(lu,{children:(0,$.jsx)(uu,{children:R(`nothing_selected`)})}):s.mode===`grid`?(0,$.jsxs)(Ml,{onPointerDown:_e,children:[(0,$.jsxs)(Nl,{children:[(0,$.jsxs)(i,{ref:Xe,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Pn()},onContextMenu:e=>Hn(e),onDragOver:Bn,onDragStart:zn,onDrop:Vn,onScroll:e=>{let t=e.currentTarget;be?.(t),cn(t)},children:[v&&U.length>0&&(0,$.jsxs)(ee,{children:[(0,$.jsx)(Te,{$checked:!Oe&&Cn,$partial:!Oe&&wn,"aria-label":R(Cn?`select_none`:`select_all`),disabled:Oe,onClick:e=>{e.stopPropagation(),Dn()},title:R(Cn?`select_none`:`select_all`),type:`button`,children:Cn?(0,$.jsx)(Ze,{size:10}):wn?(0,$.jsx)(ie,{}):null}),(0,$.jsx)(`span`,{children:R(Cn?`select_none`:`select_all`)})]}),t&&!e?(0,$.jsx)(j,{$size:s.gridSize,children:(0,$.jsx)(bl,{size:s.gridSize})}):(0,$.jsxs)(`div`,{ref:$t,children:[(0,$.jsx)(Ll,{"aria-hidden":`true`,style:{height:an.top}}),(0,$.jsx)(Sl,{busyPaths:L,counts:e?.counts,currentPath:Ot?a.currentPath:null,groups:an.parts,gridSize:s.gridSize,innerRef:Ie,onContextMenu:Hn,onOpen:p,onOpenFile:h,onRenameCancel:Qn,onRenameChange:Zn,onRenameCommit:$n,onSelect:jn,onToggle:Nn,onTogglePaths:Oe?void 0:On,openOnSingleClick:y,renaming:vt,searching:Ot,selected:rt,showCheckboxes:v,showTarget:At}),(0,$.jsx)(Ll,{"aria-hidden":`true`,style:{height:Math.max(0,an.total-an.top-an.height)}})]}),!t&&e&&U.length===0&&(0,$.jsx)(cu,{children:(0,$.jsx)(uu,{children:n??(Ot&&a.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`))})}),N]}),lt&&(0,$.jsx)(Ua,{canPaste:Tt,directory:kn,platform:k,allowCompression:!0,menu:lt,onAddToTray:re,onAddFavorite:oe,onRemoveFavorite:se,favoritePaths:A,onExtractArchive:ce,onOpenAsArchive:le,onAddToStartMenu:ue,onArchiveCreated:Wn,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Un,onGitCommit:ht,onClose:Fn,onCompressTo:(e,t)=>pt({paths:e,name:t}),onCopy:qn,onCreateFile:e=>void Yn(e),onCreateFolder:e=>void Yn(null,e),onDelete:er,onOpen:p,onOpenFile:h,onPaste:Jn,onRefresh:Un,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Xn(t)},shortcuts:b,target:pr,targets:mr}),Gn,Kn,cr]}),vr]}):(0,$.jsxs)(Ml,{onPointerDown:_e,children:[(0,$.jsxs)(Nl,{children:[(0,$.jsxs)(Pl,{"data-scrollbar":`none`,onScroll:e=>{He.current&&He.current.scrollLeft!==e.currentTarget.scrollLeft&&(He.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ve,style:{gridTemplateColumns:Mt},children:[(0,$.jsxs)(Dl,{ref:Pt,children:[v&&(0,$.jsx)(Te,{$checked:!Oe&&Cn,$partial:!Oe&&wn,"aria-label":R(Cn?`select_none`:`select_all`),disabled:Oe,onClick:e=>{e.stopPropagation(),Dn()},title:R(Cn?`select_none`:`select_all`),type:`button`,children:Cn?(0,$.jsx)(Ze,{size:10}):wn?(0,$.jsx)(ie,{}):null}),(0,$.jsxs)(Fl,{onClick:()=>d(`name`),type:`button`,children:[R(`name`),qc(s,`name`)]}),(0,$.jsx)(kl,{"aria-label":R(`resize_column`),onDoubleClick:()=>kt[0]&&Rt(kt[0].id),onPointerDown:It,role:`separator`})]}),kt.map((e,t)=>(0,$.jsxs)(Ol,{children:[(0,$.jsxs)(Fl,{onClick:()=>d(e.id),type:`button`,children:[R(e.label),qc(s,e.id)]}),t<kt.length-1&&(0,$.jsx)(kl,{"aria-label":R(`resize_column`),onDoubleClick:()=>Rt(e.id),onPointerDown:e=>Lt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(Il,{onClick:e=>{e.target===e.currentTarget&&Pn()},onContextMenu:e=>Hn(e),onDragOver:Bn,onDragStart:zn,onDrop:Vn,onScroll:e=>{let t=e.currentTarget;Ve.current&&Ve.current.scrollLeft!==t.scrollLeft&&(Ve.current.scrollLeft=t.scrollLeft),Ge.current=t,Ue.current===0&&(Ue.current=requestAnimationFrame(()=>{Ue.current=0;let e=Ge.current;e&&z(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:He,children:[t&&!e?(0,$.jsx)(vl,{template:Mt,columns:kt.length}):(0,$.jsxs)($.Fragment,{children:[Gt>0&&(0,$.jsx)(`div`,{style:{height:Gt*Ut}}),qt.map(t=>{let n=t.entry.fullPath;return(0,$.jsx)(wl,{busy:Q(L,n),current:Ot&&n===a.currentPath,dim:Ot&&t.ranges===null,height:Ut,iconSize:s.iconSize,innerRef:Ie,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Hn,onOpen:In,onRenameCancel:Qn,onRenameChange:Zn,onRenameCommit:$n,onSelect:jn,onTagEdit:Ln,onToggle:Nn,openOnSingleClick:y,renaming:vt?.path===n?{value:vt.value}:null,row:t,selected:rt.has(n),showCheckboxes:v,showTarget:At,template:Mt,visible:kt},n)}),Jt>0&&Array.from({length:Jt},(e,t)=>(0,$.jsx)(yl,{height:Ut},`pending-${t}`)),Kt<Wt&&(0,$.jsx)(`div`,{style:{height:(Wt-Kt)*Ut}})]}),!t&&e&&U.length===0&&(0,$.jsx)(lu,{children:(0,$.jsx)(uu,{children:n??(Ot&&a.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`))})})]}),c&&fn.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ce,{onDoubleClick:et.reset,onPointerDown:et.onPointerDown,onPointerMove:et.onPointerMove,onPointerUp:et.onPointerUp,title:R(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(C,{onPointerEnter:()=>{Je.current=!0},onPointerLeave:()=>{Je.current=!1},style:{height:et.height},children:[(0,$.jsxs)(O,{children:[v&&!Oe&&mn.length>0&&(0,$.jsx)(Te,{$checked:yn,$partial:bn,"aria-label":R(yn?`select_none`:`select_all`),disabled:Oe,onClick:e=>{e.stopPropagation(),yn?(Re.current=null,On(mn,!1)):En(`previews`)},title:R(yn?`select_none`:`select_all`),type:`button`,children:yn?(0,$.jsx)(Ze,{size:10}):bn?(0,$.jsx)(ie,{}):null}),R(`preview`),(0,$.jsx)(T,{children:pn>tt?`${hn.length} / ${pn}`:pn})]}),(0,$.jsx)(i,{ref:Qe,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Pn()},onContextMenu:e=>Hn(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||nt(e=>e<pn?Math.min(pn,e+Rc):e)},children:(0,$.jsx)(Sl,{busyPaths:L,counts:e?.counts,currentPath:Ot?a.currentPath:null,groups:gn,gridSize:s.gridSize,onContextMenu:Hn,onOpen:p,onOpenFile:h,onSelect:Mn,onToggle:Nn,onTogglePaths:Oe?void 0:On,openOnSingleClick:y,searching:Ot,selected:rt,showCheckboxes:v,showTarget:At})})]})]}),$e&&e&&(0,$.jsx)(ec,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.($e.entry.name,e,t),onClose:()=>B(null),tags:e.tags[$e.entry.name]??[],x:$e.x,y:$e.y}),lt&&(0,$.jsx)(Ua,{canPaste:Tt,directory:kn,platform:k,allowCompression:!0,menu:lt,onAddToTray:re,onAddFavorite:oe,onRemoveFavorite:se,favoritePaths:A,onExtractArchive:ce,onOpenAsArchive:le,onAddToStartMenu:ue,onArchiveCreated:Wn,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Un,onGitCommit:ht,onClose:Fn,onCompressTo:(e,t)=>pt({paths:e,name:t}),onCopy:qn,onCreateFile:e=>void Yn(e),onCreateFolder:e=>void Yn(null,e),onDelete:er,onOpen:p,onOpenExternally:_,onOpenFile:h,onSelectEntry:g,onPaste:Jn,onRefresh:Un,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Xn(t)},shortcuts:b,target:pr,targets:mr}),Gn,Kn,cr]}),vr]})}function qc(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Jc(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Yc=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Xc(e,t,n,r){switch(t.sort){case`type`:return pa(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Zc(e,t){return e(t===`move`?`moving`:`deleting`)}function Qc(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function $c(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Xc(r.entry,e,t,n),o=Xc(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Yc.compare(String(a),String(o));return e.sortDescending?-s:s}}function el(e,t,n,r){let i=new Map(e.map(e=>[e,Xc(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Yc.compare(String(r),String(a));return t.sortDescending?-o:o})}function tl(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}function nl(e,t,n,r,i){switch(e){case`type`:return pa(t.name,t.isDirectory,t.linkTarget,i);case`size`:return gl(t,n);case`modified`:return Ee(t.modified);case`created`:return Ee(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function rl(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function il(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(rl(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function al(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function ol(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function sl(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(rl(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${ol(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${ol(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function cl(e,t){return`${e(`git_changes_inside`)}\n${sl(e,t)}`}function ll({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(su,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var ul=new WeakMap,dl=new Map;function fl(e){let t=dl.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=ul.get(n.target);ul.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),dl.set(e,t)),t}function pl(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function ml(e,t,n){let r=fl(n);return ul.set(e,t),r.observe(e),()=>{ul.delete(e),r.unobserve(e)}}function hl(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function gl(e,t){if(!e.isDirectory)return o(e.size);let n=t[e.name];return n===void 0?`—`:o(n)}function _l({entry:e,size:t=18}){let n=H(),r=(0,Y.useRef)(null),[i,a]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return ml(e,()=>a(!0),`250px`)}},[i]);let o=Yn(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=zn(s);return(0,$.jsxs)(Tl,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)(Wr,{name:e.iconSource.slice(5),size:t}):c?(0,$.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,$.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,$.jsx)(ot,{size:t}):(0,$.jsx)(Wr,{name:Kr(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(El,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(Bt,{size:Math.max(8,Math.round(t*.52))})})]})}function vl({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(Rl,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(Hl,{children:[(0,$.jsx)(Bl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Bl,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)(Bl,{style:{width:t%2==0?44:92}},t))]},r))})}function yl({height:e}){return(0,$.jsxs)(zl,{style:{height:e},children:[(0,$.jsx)(Bl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Bl,{style:{width:`34%`}})]})}function bl({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,$.jsxs)(l,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(re,{children:(0,$.jsx)(Bl,{style:{height:e,width:e}})}),(0,$.jsx)(h,{children:(0,$.jsx)(Bl,{style:{height:9,width:`${t}%`}})})]},n))})}var xl=(0,Y.memo)(function({row:e,busy:t,current:r,dim:i,iconSize:a,itemCount:s,showTarget:c,innerRef:u,selected:d,showCheckboxes:f,openOnSingleClick:p,renaming:m,onRenameChange:h,onRenameCommit:g,onRenameCancel:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:S,onOpenFile:C}){let w=H(),T=la(),E=!e.entry.isDirectory&&Ci(e.entry.name),ee=(0,Y.useRef)(null),[D,O]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{if(!E||D)return;let e=ee.current;if(e){if(!(`IntersectionObserver`in window))O(!0);else return ml(e,()=>O(!0),`400px`)}},[E,D]);let te=Zn(E&&D?e.entry.fullPath:null,192,e.entry.modified),[ne,k]=(0,Y.useState)(!1),ie=E&&te!==null&&!ne,ae=e.entry.fullPath,oe=n=>{t||(e.entry.isDirectory?S(ae,$r(n)):C?.(ae,$r(n)))};return(0,$.jsxs)(l,{$busy:t!==null,$current:r,$dim:i,$image:ie,$selected:d,onClick:e=>{v(e,ae),p&&oe(e)},onContextMenu:e=>b(e,ae),onDoubleClick:e=>{p||oe(e)},ref:e=>{ee.current=e,r&&u&&(u.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":ae,draggable:!m&&!t,children:[f&&(0,$.jsx)(Al,{$checked:d,onClick:e=>{e.stopPropagation(),y(ae)},onDoubleClick:e=>e.stopPropagation(),title:w(d?`deselect`:`select`),type:`button`,children:d&&(0,$.jsx)(Ze,{size:10})}),(0,$.jsxs)(re,{children:[ie?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>k(!0),src:te}):(0,$.jsx)(x,{children:e.place&&T.useIcons?(0,$.jsx)(ds,{place:e.place,size:a}):(0,$.jsx)(_l,{entry:e.entry,size:a})}),e.git&&(0,$.jsx)(Yl,{code:e.git,mark:!0,title:e.entry.isDirectory?cl(w,e.git):sl(w,e.git)}),e.repository&&(0,$.jsx)(Gl,{title:w(`git_repository`),children:(0,$.jsx)(pt,{size:9})})]}),(0,$.jsxs)(jl,{children:[m?(0,$.jsx)(Cl,{onCancel:()=>_?.(),onChange:e=>h?.(e),onCommit:()=>g?.(),value:m.value}):(0,$.jsx)(n,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)(ll,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(_e,{tone:`amber`,title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Bt,{size:9}),w(`encrypted`)]}),t&&(0,$.jsxs)(_e,{gap:4,tone:`danger`,title:Qc(w,t),children:[(0,$.jsx)(Wl,{}),Zc(w,t)]}),e.cut&&(0,$.jsxs)($l,{tone:`accent`,title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(it,{size:9}),w(`cut`)]}),(0,$.jsx)(Ke,{children:e.entry.isDirectory?s===void 0?pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,w):w(`type_count_items`,{type:pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,w),count:s}):w(`type_size`,{type:pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,w),size:o(e.entry.size)})}),c&&e.entry.linkTarget&&(0,$.jsxs)(tu,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)($t,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Sl({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:o,currentPath:c,innerRef:l,selected:u,showCheckboxes:d,openOnSingleClick:f,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=H();return(0,$.jsx)($.Fragment,{children:t.map(t=>{let T=t.items.map(e=>e.entry.fullPath),E=T.filter(e=>u.has(e)).length,ee=T.length>0&&E===T.length,D=E>0&&!ee,O=t.total!==void 0&&t.items.length<t.total;return(0,$.jsxs)(a,{children:[t.headerShown!==!1&&(0,$.jsxs)(oe,{children:[d&&_&&!O&&T.length>0&&(0,$.jsx)(Te,{$checked:ee,$partial:D,"aria-label":w(ee?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(T,!ee)},title:w(ee?`select_none`:`select_all`),type:`button`,children:ee?(0,$.jsx)(Ze,{size:10}):D?(0,$.jsx)(ie,{}):null}),w(t.label),(0,$.jsx)(Ve,{children:t.total??t.items.length}),(0,$.jsx)(s,{})]}),(0,$.jsx)(j,{$size:n,children:t.items.map(t=>(0,$.jsx)(xl,{busy:Q(e,t.entry.fullPath),current:o&&t.entry.fullPath===c,dim:o&&t.ranges===null,iconSize:p(n),innerRef:l,itemCount:r?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:f,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:m?.path===t.entry.fullPath?m:null,row:t,selected:u.has(t.entry.fullPath),showCheckboxes:d,showTarget:i},t.entry.fullPath))})]},t.id)})})}function Cl({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(eu,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var wl=(0,Y.memo)(function({row:e,busy:n,current:r,dim:i,selected:a,showCheckboxes:o,showTarget:s,openOnSingleClick:c,iconSize:l,height:u,template:d,visible:f,folderSizes:p,counts:m,tagColors:h,innerRef:g,renaming:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onTagEdit:S,onRenameChange:C,onRenameCommit:w,onRenameCancel:T}){let E=H(),ee=la(),D=e.entry.fullPath;return(0,$.jsxs)(Vl,{$busy:n!==null,$current:r,$dim:i,$height:u,$hidden:e.entry.isHidden,$selected:a,onClick:t=>{v(t,D),c&&!n&&x(e.entry,t)},onContextMenu:e=>b(e,D),onDoubleClick:t=>{!c&&!n&&x(e.entry,t)},ref:r?g:void 0,style:{gridTemplateColumns:d},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":D,draggable:!_&&!n,children:[(0,$.jsxs)(Hl,{children:[o&&(0,$.jsx)(t,{$checked:a,onClick:e=>{e.stopPropagation(),y(D)},onDoubleClick:e=>e.stopPropagation(),title:E(a?`deselect`:`select`),type:`button`,children:a&&(0,$.jsx)(Ze,{size:10})}),e.place&&ee.useIcons?(0,$.jsx)(Tl,{children:(0,$.jsx)(ds,{place:e.place,size:l})}):(0,$.jsx)(_l,{entry:e.entry,size:l}),_?(0,$.jsx)(Cl,{onCancel:T,onChange:C,onCommit:w,value:_.value}):(0,$.jsx)(Ul,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)(ll,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(_e,{tone:`amber`,title:E(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Bt,{size:9}),E(`encrypted`)]}),n&&(0,$.jsxs)(_e,{gap:4,tone:`danger`,title:Qc(E,n),children:[(0,$.jsx)(Wl,{}),Zc(E,n)]}),e.git&&(0,$.jsx)(Yl,{code:e.git,title:e.entry.isDirectory?cl(E,e.git):sl(E,e.git)}),e.repository&&(0,$.jsxs)(_e,{tone:`violet`,title:E(`git_repository`),children:[(0,$.jsx)(pt,{size:9}),E(`git`)]}),e.cut&&(0,$.jsxs)($l,{tone:`accent`,title:E(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(it,{size:9}),E(`cut`)]}),s&&e.entry.linkTarget&&(0,$.jsxs)(tu,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)($t,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),f.map(t=>(0,$.jsx)(nu,{children:t.id===`tags`?(0,$.jsx)(ru,{onClick:t=>{t.stopPropagation(),S(e.entry,t.clientX,t.clientY)},title:E(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=h?.[e]??`#64748b`;return(0,$.jsx)(iu,{$color:t,$ink:$s(t),children:e},e)}):(0,$.jsx)(au,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(ou,{children:E(`broken`)}):t.id===`modified`?(0,$.jsx)(ba,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(ba,{value:e.entry.created}):nl(t.id,e.entry,p,m,E)},t.id))]})}),Tl=V.span`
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
`,El=V.span`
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
`,Dl=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Ol=V.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,kl=V.span`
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
`,Al=V(t)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,jl=V(h)`
    user-select: none;
`,Ml=V.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Nl=V.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Pl=V.div`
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
`,Fl=V.button`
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
`,Il=V.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Ll=V.div`
    flex: none;
`,Rl=V.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,zl=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Bl=V.span`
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
`,Vl=V.div`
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
`,Hl=V.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Ul=V.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Wl(){return(0,$.jsx)(Ie,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Gl=V.span`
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
`;function Kl(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function ql(e){return`color-mix(in srgb, ${Kl(e)} 62%, var(--text-primary))`}function Jl(e,t){return`color-mix(in srgb, ${Kl(e)} ${t}%, transparent)`}function Yl({code:e,title:t,mark:n=!1}){let r=n?Ql:Zl;return(0,$.jsx)(Xl,{$mark:n,title:t,children:il(e).map(t=>(0,$.jsx)(r,{$tone:al(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Xl=V.span`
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
`,Zl=V.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Jl(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Jl(e,12)};
    color: ${({$tone:e})=>ql(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Ql=V.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Jl(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Jl(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>ql(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,$l=V(_e)`
    opacity: 0.85;
`,eu=V.input`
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
`,tu=V.span`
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
`,nu=V.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,ru=V.button`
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
`,iu=V.span`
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
`,au=V.span`
    color: var(--text-muted);
    font-size: 11px;
`,ou=V.span`
    color: #fca5a5;
`,su=V.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,cu=V.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,lu=V.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,uu=V.p`
    font-size: 13px;
    color: var(--text-muted);
`,du=V.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,fu=50,pu=160;function mu({git:e}){let t=H(),n=(0,Y.useRef)(null),i=(0,Y.useRef)(null),a=(0,Y.useRef)(0),o=(0,Y.useRef)(!1),[s,c]=(0,Y.useState)(!1),[l,u]=(0,Y.useState)(null),[d,f]=(0,Y.useState)([]),[p,m]=(0,Y.useState)(!1),[h,g]=(0,Y.useState)(!1),[_,v]=(0,Y.useState)(null),y=hu(e),b=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,Y.useCallback)(async(e,n,r)=>{if(!r&&o.current)return;o.current=!0;let i=++a.current;g(!0),v(null);try{let t=await Oa(e,n,fu);if(i!==a.current)return;f(e=>r?t.commits:[...e,...t.commits]),m(t.hasMore)}catch(e){i===a.current&&v(e instanceof Error?e.message:t(`git_log_failed`))}finally{i===a.current&&(o.current=!1,g(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(u({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),c(!0),f([]),m(!1),o.current=!1,x(e.root,0,!0))},C=(0,Y.useCallback)(()=>c(!1),[]),w=(0,Y.useCallback)(()=>{p&&!o.current&&x(e.root,d.length,!1)},[d.length,e.root,p,x]);N(n,C,{enabled:s,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,Y.useEffect)(()=>{c(!1)},[e.root]),(0,Y.useEffect)(()=>{let e=i.current;s&&e&&p&&!h&&e.scrollHeight<=e.clientHeight+4&&w()},[s,d.length,p,h,w]);let T=y===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(y===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Su,{$open:s,$state:y,"aria-expanded":s,"data-git-chip":!0,onClick:()=>s?C():S(),ref:n,title:[b,T,e.changed>0?r(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)(pt,{size:11}),(0,$.jsx)(Cu,{children:b}),y===`synced`&&(0,$.jsx)(Tu,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)(Ze,{size:9})}),y===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(Tu,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(Tu,{$state:`pending`,children:[`↓`,e.behind]})]}),y===`local`&&(0,$.jsx)(wu,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(Eu,{children:e.changed})]}),s&&l&&(0,Ka.createPortal)((0,$.jsxs)(Du,{$bottom:l.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:l.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Ou,{children:[(0,$.jsxs)(F,{children:[(0,$.jsx)(pt,{size:12}),t(`git`)]}),(0,$.jsx)(Ne,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),(0,$.jsx)(ku,{title:e.root,children:e.root}),(0,$.jsxs)(Au,{children:[(0,$.jsxs)(ju,{title:b,children:[(0,$.jsx)(pt,{size:10}),b]}),e.upstream&&(0,$.jsxs)(Mu,{children:[`→ `,e.upstream]}),(0,$.jsxs)(Nu,{$state:y,children:[y===`synced`&&(0,$.jsx)(Ze,{size:9}),T]})]}),e.changed>0&&(0,$.jsxs)(Pu,{children:[(0,$.jsx)(Fu,{}),r(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)(Iu,{children:[t(`commits`),d.length>0&&(0,$.jsxs)(Lu,{children:[d.length,p?`+`:``]})]}),(0,$.jsxs)(Ru,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-pu&&w()},ref:i,children:[d.length===0&&!_&&(0,$.jsx)(Ju,{children:t(h?`git_loading_commits`:`no_commits_yet`)}),d.map(e=>(0,$.jsx)(_u,{commit:e},e.hash)),h&&d.length>0&&(0,$.jsx)(Zu,{children:t(`git_loading_commits`)}),_&&(0,$.jsxs)(Yu,{children:[(0,$.jsx)(`span`,{children:_}),(0,$.jsx)(Xu,{onClick:()=>void x(e.root,d.length,d.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function hu(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function gu(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function _u({commit:e}){let t=gu(e),n=t.slice(0,2);return(0,$.jsxs)(zu,{children:[(0,$.jsxs)(Bu,{children:[(0,$.jsx)(Vu,{title:e.hash,children:e.short}),(0,$.jsx)(Hu,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(Uu,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(Wu,{children:`·`}),(0,$.jsx)(ba,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(Gu,{children:[n.map(e=>(0,$.jsx)(Ku,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(qu,{children:[`+`,t.length-n.length]})]})]})]})}function vu(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function yu(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var bu=`#58c982`,xu=`#e7b341`,Su=V.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?yu(bu,50):yu(xu,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?yu(bu,10):yu(xu,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>vu(e===`synced`?bu:xu)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?yu(bu,70):yu(xu,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Cu=V.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wu=V.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${vu(xu)};
`,Tu=V.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>vu(e===`synced`?bu:xu)};
`,Eu=V.span`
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
`,Du=V(Se)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Ou=V(ke)`
    gap: 10px;
    padding: 10px 12px;
`,ku=V.div`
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
`,Au=V.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,ju=V.span`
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
`,Mu=V.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nu=V.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?yu(bu,50):yu(xu,55)};
    background: ${({$state:e})=>e===`synced`?yu(bu,10):yu(xu,12)};
    color: ${({$state:e})=>vu(e===`synced`?bu:xu)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Pu=V.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Fu=V.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Iu=V.div`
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
`,Lu=V.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Ru=V(P)`
    flex: 1;
    padding: 0 6px;
`,zu=V.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Bu=V.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Vu=V.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Hu=V.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Uu=V.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Wu=V.span`
    opacity: 0.6;
`,Gu=V.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Ku=V.span`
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
`,qu=V.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Ju=V.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Yu=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Xu=V.button`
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
`,Zu=V.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Qu=1500,$u=40;function ed(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function td(){let e=H(),t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(!1),[o,s]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{let e=!0,t=()=>Pn().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Qu);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,Y.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,Y.useCallback)(()=>a(!1),[]);return N(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(ad,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)(od,{$busy:f.length>0,children:(0,$.jsx)(Rt,{size:11})}),(0,$.jsx)(sd,{children:h>9?`9+`:h})]}),i&&o&&(0,Ka.createPortal)((0,$.jsxs)(cd,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)(ke,{children:[(0,$.jsxs)(F,{children:[(0,$.jsx)(Rt,{size:12}),e(`background_tasks`),(0,$.jsx)(Fe,{filled:!0,tone:`count`,children:h})]}),(0,$.jsx)(Ne,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),(0,$.jsxs)(P,{$gap:`8px`,$padding:`10px 12px 12px`,children:[(0,$.jsx)(nd,{busy:!0,glyph:(0,$.jsx)(pd,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,$.jsx)(nd,{glyph:(0,$.jsx)(ot,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,$.jsx)(nd,{glyph:(0,$.jsx)(ot,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,$.jsx)(nd,{glyph:(0,$.jsx)(Rt,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,$.jsx)(nd,{glyph:(0,$.jsx)(zt,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,$.jsx)(vd,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function nd({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,$.jsxs)(ld,{children:[(0,$.jsxs)(ud,{children:[(0,$.jsxs)(dd,{$active:r===`active`,children:[n,e]}),(0,$.jsx)(fd,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,$u).map(e=>(0,$.jsx)(rd,{busy:i,path:e},e)),t.length>$u&&(0,$.jsxs)(_d,{children:[`+`,t.length-$u]})]})}function rd({path:e,busy:t=!1}){let{name:n,parent:r}=ed(e);return(0,$.jsxs)(md,{$busy:t,title:e,children:[(0,$.jsx)(hd,{children:n}),r&&(0,$.jsx)(gd,{children:r})]})}var id=Ht`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,ad=V.button`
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
`,od=V.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,sd=V.span`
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
`,cd=V(Se)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,ld=V.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${en}
`,ud=V.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,dd=V(Me)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,fd=V(Fe)`
    margin-left: auto;
`,pd=V.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${id} 1.35s ease-in-out infinite;
`,md=V.div`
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
`,hd=V.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gd=V.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_d=V.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,vd=V.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,yd={},bd=!1,xd=new Set;function Sd(e){yd=e;for(let e of xd)e()}async function Cd(){let e=await ri(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Sd(t)}function wd(){bd||(bd=!0,Cd().catch(()=>void 0),W.on(e=>{e.type===`share.peers`&&Cd().catch(()=>void 0)}))}function Td(e){return wd(),xd.add(e),()=>{xd.delete(e)}}var Ed=()=>yd;function Dd(){return(0,Y.useSyncExternalStore)(Td,Ed)}var Od={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},kd=`yafm://`,Ad={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function jd(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Md(e){return`${kd}${e===`home`?`overview`:e}`}function Nd(e){return jd(e)?Ad[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Pd(e){let t=e.trim();if(t.length===0)return null;if(!jd(t))return t;let n=Ad[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Md(n):null}function Fd({location:e,size:t=13}){switch(Nd(e)){case`home`:return(0,$.jsx)(Zt,{size:t});case`settings`:return(0,$.jsx)(bt,{size:t});case`recycle`:return(0,$.jsx)(at,{size:t});case`gallery`:return(0,$.jsx)(ot,{size:t});default:return w(e)?(0,$.jsx)(sn,{size:t}):(0,$.jsx)(ot,{size:t})}}function Id(e){return ae(e)}function Ld(){let e=H(),t=Dd();return n=>{let r=Nd(n);return r?e(Od[r]):L(n,t)??Id(n)}}function Rd({destination:e,count:t,inPlace:n,nested:r,onCancel:i,onExtract:a}){let o=H(),s=(0,Y.useRef)(null),[c,l]=(0,Y.useState)(e),[u,d]=(0,Y.useState)(n),[f,p]=(0,Y.useState)(r);qa({onCancel:i,initialFocus:s,stopOtherKeys:!1}),(0,Y.useEffect)(()=>{s.current?.select()},[]);let m=c.trim(),h=()=>{m.length!==0&&a({destination:m,deleteAfter:u,inPlace:u,nested:f})};return(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(zd,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Oi,{children:o(`extract_archive`)}),t>1&&(0,$.jsx)(qd,{children:o(`the_destination_is_used_for_every_selected_archive`)}),(0,$.jsxs)(Bd,{children:[(0,$.jsx)(Vd,{children:o(`destination`)}),(0,$.jsxs)(Hd,{children:[(0,$.jsx)(Ud,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),h())},ref:s,spellCheck:!1,value:c}),(0,$.jsx)(Yd,{onClick:()=>void Vr(m).then(e=>{e&&l(e)}),type:`button`,children:o(`choose_folder`)})]})]}),(0,$.jsxs)(Wd,{children:[(0,$.jsx)(`input`,{checked:u,onChange:e=>d(e.target.checked),type:`checkbox`}),(0,$.jsxs)(Gd,{children:[(0,$.jsx)(`span`,{children:o(`free_the_archive_s_space_while_extracting`)}),(0,$.jsx)(Kd,{children:o(`the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted`)})]})]}),(0,$.jsxs)(Wd,{children:[(0,$.jsx)(`input`,{checked:f,onChange:e=>p(e.target.checked),type:`checkbox`}),(0,$.jsxs)(Gd,{children:[(0,$.jsx)(`span`,{children:o(`also_unpack_the_archives_inside`)}),(0,$.jsx)(Kd,{children:o(`unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only`)})]})]}),(0,$.jsxs)(Jd,{children:[(0,$.jsx)(Yd,{onClick:i,type:`button`,children:o(`cancel`)}),(0,$.jsx)(Xd,{disabled:m.length===0,onClick:h,type:`button`,children:o(`extract`)})]})]})}),document.body)}var zd=V(ki)`
    width: min(520px, 100%);
    padding: 18px;
`,Bd=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,Vd=V.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Hd=V.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`,Ud=V(d)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Wd=V.label`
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
`,Gd=V.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`,Kd=V.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,qd=V.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,Jd=V(ji)`
    margin-top: 18px;
`,Yd=V(I)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Xd=V(e)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function Zd({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):te(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=jn(i),o=n?.startsWith(`builtin:`)?De(n,t):r??a,s=r===null?i===null?n!==null&&ze(n):u(i):u(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=e?.backgroundBlur??bn().backgroundBlur,l=e?.backgroundSaturation??bn().backgroundSaturation,d=e?.backgroundBrightness??bn().backgroundBrightness;return(0,$.jsx)(ge,{blur:c,brightness:d,saturation:l,url:o,video:s})}function Qd({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=H(),s=(0,Y.useRef)(null),[c,l]=(0,Y.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return qa({onCancel:i,initialFocus:s}),(0,Y.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(nf,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Oi,{children:o(`protected_folder`)}),(0,$.jsx)(rf,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(af,{children:t.map(e=>(0,$.jsxs)(of,{children:[(0,$.jsx)(sf,{children:e.path}),(0,$.jsx)(cf,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(lf,{children:$d(o,u,r??!1)}),(0,$.jsx)(uf,{children:ef(o,u)}),(0,$.jsx)(df,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(ji,{children:[(0,$.jsx)(I,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)(ff,{disabled:c>0,onClick:a,type:`button`,children:c>0?tf(o,u,c):tf(o,u,0)})]})]})}),document.body)}function $d(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function ef(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function tf(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var nf=V(ki)`
    width: min(560px, 100%);
`,rf=V.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,af=V.div`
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
`,of=V.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,sf=V.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,cf=V.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,lf=V.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,uf=V.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,df=V.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,ff=V(me)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function pf(){let e=H(),[t,n]=(0,Y.useState)(null),r=(0,Y.useRef)(null),i=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(Ca(e=>new Promise(t=>{r.current=t,n(e)})),()=>Ca(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return qa({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(mf,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Oi,{children:e(`notice`)}),(0,$.jsx)(hf,{children:t}),(0,$.jsx)(ji,{children:(0,$.jsx)(I,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var mf=V(ki)`
    width: min(440px, 100%);
`,hf=V.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function gf({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=H(),a=(0,Y.useRef)(null),o=(0,Y.useRef)(null),[s,c]=(0,Y.useState)(null);return(0,Y.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,Y.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,Y.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,Ka.createPortal)((0,$.jsxs)(_f,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(li).map(n=>(0,$.jsx)(vf,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:li[n](16)},n)),(0,$.jsx)(vf,{onClick:async()=>{let e=await Jr(he);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(ht,{size:13})}),r&&(0,$.jsx)(vf,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(et,{size:12})})]}),document.body)]})}var _f=V.div`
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
`,vf=V.button`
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
`,yf=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function bf({request:e}){let t=H(),n=(0,Y.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,s]=(0,Y.useState)(`general`),[c,l]=(0,Y.useState)(e.items[0]),[u,d]=(0,Y.useState)(c.name),[f,p]=(0,Y.useState)(jf(c,`ReadOnly`)),[m,h]=(0,Y.useState)(jf(c,`Hidden`)),[g,_]=(0,Y.useState)(jf(c,`Archive`)),[v,y]=(0,Y.useState)(c.unixModeValue??0),[b,x]=(0,Y.useState)(!1),[S,C]=(0,Y.useState)(null),[w,T]=(0,Y.useState)(null),[E,ee]=(0,Y.useState)(!1),D=(0,Y.useRef)(!1),[O,te]=(0,Y.useState)(null),[ne,re]=(0,Y.useState)(0),[k,ie]=(0,Y.useState)(``),[oe,se]=(0,Y.useState)([]),[A,ce]=(0,Y.useState)({}),[j,le]=(0,Y.useState)(!1),[ue,de]=(0,Y.useState)(!1),[fe,pe]=(0,Y.useState)(!1),me=(0,Y.useRef)(!1),M=r&&!c.error,he=r&&!c.directory&&!c.error,ge=M&&u.trim()!==c.name,_e=M&&i&&(f!==jf(c,`ReadOnly`)||m!==jf(c,`Hidden`)||!c.directory&&g!==jf(c,`Archive`)),ve=M&&!i&&v!==(c.unixModeValue??0),ye=M&&!i&&(ve||j&&c.directory),be=O!==null&&!Ef(oe,O.tags),N=O!==null&&ne!==O.rating,P=O!==null&&k!==(O.comment??``),F=O!==null&&!Df(A,O.colors),xe=be||N||P||F,Se=ge||_e||ye||xe,Ce=e=>{l(e),d(e.name),p(jf(e,`ReadOnly`)),h(jf(e,`Hidden`)),_(jf(e,`Archive`)),y(e.unixModeValue??0)},we=async()=>{if(!Se||b)return!0;x(!0),C(null);try{let e=c.path;if(ge){let n=await Rr(e,u.trim());if(!n.ok)return C(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(_e||ye){let n=await ar({path:e,readOnly:i?f:void 0,hidden:i?m:void 0,archive:i&&!c.directory?g:void 0,unixMode:i?void 0:v,recursive:!i&&c.directory?j:void 0});if(!n.ok)return C(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Ce(n.info),e=n.info.path)}if(xe){if(!await G({path:e,tags:be?oe:void 0,rating:N?ne:void 0,comment:P?k:void 0,colors:F?A:void 0}))return C(t(`could_not_change_the_properties`)),!1;te({tags:[...oe],rating:ne,comment:k.length>0?k:null,editable:!0,allTags:(O?.allTags??[]).map(e=>({...e,color:A[e.name]??e.color})),colors:{...A}})}if(ge&&!_e&&!ve){let t=await pr(e);t&&Ce(t)}return!0}finally{x(!1)}},Te=()=>Tr(),Ee=async()=>{await we()&&Te()};(0,Y.useEffect)(()=>{a===`hashes`&&!D.current&&he&&(D.current=!0,ee(!0),dr(c.path).then(e=>T(e),()=>T({items:[]})).finally(()=>ee(!1)))},[a,he,c.path]),(0,Y.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,ur(c.path).then(e=>{e&&(te(e),re(e.rating),ie(e.comment??``),se(e.tags),ce(e.colors))},()=>void 0))},[a,r,c.path]);let De=async()=>{let e=await pr(c.path);e&&Ce(e)},Oe=async e=>{if(pe(!1),!M)return;let n=c.path.replace(/[\\/][^\\/]+$/,``),r=ae(c.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await xn(n,r,i)?(l(e=>({...e,iconSource:i})),gn()):C(t(`could_not_change_the_properties`))};return qa({onCancel:Tr,initialFocus:n}),(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&Te()},children:(0,$.jsxs)(Nf,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(Pf,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(If,{disabled:!M,onClick:()=>pe(e=>!e),title:M?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(Af,{info:c})}),fe&&(0,$.jsx)(gf,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void Oe(e),value:c.iconSource?.startsWith(`icon:`)?c.iconSource.slice(5):void 0}),(0,$.jsxs)(Lf,{children:[(0,$.jsx)(zf,{"aria-label":t(`name`),disabled:!M,onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ee()},spellCheck:!1,value:u}),(0,$.jsx)(Bf,{children:pa(c.name,c.directory,c.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(If,{children:(0,$.jsx)(ot,{size:30})}),(0,$.jsxs)(Lf,{children:[(0,$.jsx)(Rf,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(Bf,{children:t(`selection`)})]})]})}),(0,$.jsx)(Vf,{}),r&&(0,$.jsxs)(Hf,{role:`tablist`,children:[(0,$.jsx)(Uf,{$active:a===`general`,onClick:()=>s(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(Uf,{$active:a===`details`,onClick:()=>s(`details`),role:`tab`,type:`button`,children:t(`details`)}),he&&(0,$.jsx)(Uf,{$active:a===`hashes`,onClick:()=>s(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(Uf,{$active:a===`permissions`,onClick:()=>s(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(Wf,{children:[r?c.error?(0,$.jsx)(Fp,{children:c.error}):a===`general`?(0,$.jsx)(xf,{info:c,readOnly:f,hidden:m,archive:g,windows:i,editable:M,onRefresh:()=>void De(),onReadOnly:p,onHidden:h,onArchive:_}):a===`details`?(0,$.jsx)(Sf,{info:c,editable:M&&O!==null,allTags:O?.allTags??[],tags:oe,colors:A,rating:ne,comment:k,onTags:se,onColors:ce,onRating:re,onComment:ie}):a===`hashes`?(0,$.jsx)(Cf,{hashes:w,hashing:E}):(0,$.jsx)(wf,{info:c,mode:v,recursive:j,advanced:ue,onAdvanced:de,onRecursive:le,onChange:y}):(0,$.jsx)(jp,{children:e.items.map(e=>(0,$.jsxs)(Mp,{children:[(0,$.jsx)(Np,{title:e.path,children:e.name}),(0,$.jsx)(Pp,{children:e.error?e.error:e.directory?t(`folder`):o(e.size)})]},e.path))}),S&&(0,$.jsx)(Fp,{children:S})]}),(0,$.jsx)(Vf,{}),(0,$.jsxs)(Ip,{children:[i&&(0,$.jsx)(Rp,{onClick:()=>void cr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(Lp,{}),(0,$.jsx)(zp,{disabled:b,onClick:()=>void Ee(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(zp,{disabled:b,onClick:Te,type:`button`,children:t(`cancel`)}),(0,$.jsx)(zp,{disabled:b||!Se,onClick:()=>void we(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function xf({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=H(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,$.jsxs)(Kf,{children:[(0,$.jsxs)(qf,{children:[(0,$.jsx)(Jf,{children:d(`general`)}),(0,$.jsx)(Yf,{onClick:s,title:d(`refresh`),type:`button`,children:(0,$.jsx)(un,{size:12})})]}),(0,$.jsxs)(Gf,{children:[(0,$.jsx)(Of,{label:d(`type`),value:pa(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(Of,{label:d(`location`),value:f,wrap:!0}),(0,$.jsx)(Of,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:o(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,$.jsx)(Of,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,$.jsx)(Of,{label:d(`size_on_disk`),value:o(e.sizeOnDisk)}),e.fileSystem&&(0,$.jsx)(Of,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,$.jsx)(Of,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,$.jsx)(Of,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,$.jsx)(Of,{label:d(`attributes`),value:(0,$.jsxs)(bp,{children:[(0,$.jsx)(kf,{checked:t,disabled:!a,label:d(`read_only`),onChange:c}),(0,$.jsx)(kf,{checked:n,disabled:!a,label:d(`hidden`),onChange:l}),!e.directory&&(0,$.jsx)(kf,{checked:r,disabled:!a,label:d(`archive`),onChange:u})]})}):(0,$.jsx)(Of,{label:d(`attributes`),value:e.attributes.map(e=>Mf(d,e)).join(`, `)||`—`}),(0,$.jsx)(Of,{label:d(`created`),value:(0,$.jsx)(Tf,{value:e.created})}),(0,$.jsx)(Of,{label:d(`modified`),value:(0,$.jsx)(Tf,{value:e.modified})}),(0,$.jsx)(Of,{label:d(`accessed`),value:(0,$.jsx)(Tf,{value:e.accessed})})]}),e.volumeTotal>0&&(0,$.jsxs)(Zf,{children:[(0,$.jsxs)(Qf,{children:[(0,$.jsx)(`span`,{children:d(`free_space`)}),(0,$.jsxs)(`span`,{children:[o(e.volumeFree),` / `,o(e.volumeTotal)]})]}),(0,$.jsx)(be,{height:6,radius:3,ratio:Math.round(m*100)/100,tone:ce(m),track:`var(--bg-input)`}),(0,$.jsxs)($f,{children:[Math.round((1-m)*100),`%`]})]})]})}function Sf({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=H(),[f,p]=(0,Y.useState)(``),[m,h]=(0,Y.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(Kf,{children:[(0,$.jsx)(qf,{children:(0,$.jsx)(Jf,{children:d(`details`)})}),(0,$.jsxs)(Gf,{children:[(0,$.jsx)(Of,{label:d(`type`),value:pa(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(Of,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(Of,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(Of,{label:d(`permissions`),value:(0,$.jsx)(Sp,{children:e.unixMode})})]}),(0,$.jsxs)(ep,{children:[(0,$.jsx)(tp,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(rp,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)(ip,{children:[(0,$.jsx)(Ms,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(ap,{$color:n,$ink:$s(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)(Ze,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(np,{children:[(0,$.jsx)(Ms,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(op,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(sp,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(ht,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(ep,{children:[(0,$.jsx)(tp,{children:d(`rating`)}),(0,$.jsx)(cp,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(lp,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(Xe,{size:16})},e))})]}),(0,$.jsxs)(ep,{children:[(0,$.jsx)(tp,{children:d(`comment`)}),(0,$.jsx)(up,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Cf({hashes:e,hashing:t}){let n=H(),[r,i]=(0,Y.useState)(``);if(t||!e)return(0,$.jsxs)(Cp,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(Fp,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(Gf,{children:a.map(e=>(0,$.jsx)(Of,{label:e.name,value:(0,$.jsxs)(wp,{children:[(0,$.jsx)(Tp,{children:e.value}),(0,$.jsx)(Ep,{onClick:()=>void xi(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(dt,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(Dp,{children:[(0,$.jsx)(Op,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)(kp,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(Ap,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function wf({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=H(),c=(0,Y.useMemo)(()=>yf.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>yf.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=yf.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(Kf,{children:[(0,$.jsx)(qf,{children:(0,$.jsx)(Jf,{children:s(`permissions`)})}),(0,$.jsxs)(Gf,{children:[(0,$.jsx)(Of,{label:s(`permissions`),value:(0,$.jsx)(Sp,{children:c})}),e.owner&&(0,$.jsx)(Of,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(Of,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(ep,{children:[(0,$.jsx)(tp,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(dp,{children:[(0,$.jsx)(fp,{children:s(e)}),(0,$.jsx)(pp,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(ep,{children:[(0,$.jsxs)(mp,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(hp,{children:[(0,$.jsx)(_p,{}),(0,$.jsx)(_p,{children:s(`read`)}),(0,$.jsx)(_p,{children:s(`write`)}),(0,$.jsx)(_p,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(gp,{children:[(0,$.jsx)(_p,{children:s(e)}),yf.filter(t=>t.group===e).map(e=>(0,$.jsx)(_p,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(ep,{children:(0,$.jsx)(kf,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Tf({value:e}){let t=(0,Y.useSyncExternalStore)(va,ya),n=Ee(e),r=we(e,t);return(0,$.jsxs)(`span`,{children:[n,r!==n&&(0,$.jsxs)(Xf,{children:[` · `,r]})]})}function Ef(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Df(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Of({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(vp,{children:e}),(0,$.jsx)(yp,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function kf({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(xp,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Af({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=zn(n),i=Yn(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)(Wr,{name:t.slice(5),size:30}):r?(0,$.jsx)(Ff,{alt:``,src:r}):i?(0,$.jsx)(Ff,{alt:``,src:i}):e.directory?(0,$.jsx)(ot,{size:30}):(0,$.jsx)(Jt,{size:30})}function jf(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Mf(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Nf=V(ki)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,Pf=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Ff=V.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,If=V.button`    display: grid;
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
`,Lf=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Rf=V.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zf=V(Pe)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,Bf=V.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vf=V.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Hf=V.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Uf=V.button`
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
`,Wf=V.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Gf=V.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Kf=V.div`
    display: flex;
    flex-direction: column;
`,qf=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Jf=V.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Yf=V.button`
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
`,Xf=V.span`
    color: var(--text-muted);
`,Zf=V.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Qf=V.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,$f=V.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,ep=V.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,tp=V.div`
    color: var(--text-muted);
    font-size: 11px;
`,np=V.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,rp=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,ip=V.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,ap=V.button`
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
`,op=V(Pe)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,sp=V(Re)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,cp=V.div`
    display: flex;
    gap: 2px;
`,lp=V.button`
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
`,up=V.textarea`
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
`,dp=V.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,fp=V.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,pp=V.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,mp=V.button`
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
`,hp=V.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,gp=V.div`
    display: contents;
`,_p=V.div`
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
`,vp=V.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,yp=V.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,bp=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,xp=V.label`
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
`,Sp=V.span`
    font-family: var(--font-mono);
`,Cp=V.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,wp=V.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Tp=V.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Ep=V.button`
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
`,Dp=V.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Op=V.span`
    color: var(--text-muted);
    font-size: 11px;
`,kp=V(Pe)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Ap=V.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,jp=V.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Mp=V.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Np=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pp=V.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Fp=V.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Ip=V(ji)`
    align-items: center;
    padding: 10px 14px;
`,Lp=V.div`
    flex: 1;
`,Rp=V.button`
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
`,zp=V(I)`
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
`,Bp=`yafm.conflicts.last`;function Vp(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Hp({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:s}){let c=H(),l=(r?Vp(_i(Bp)):null)??Vp(n),[u,d]=(0,Y.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&l===`overwrite`?`skip`:l,name:e.suggestedName}]))),f=(0,Y.useRef)(null),p=(e,t)=>d(n=>({...n,[e]:{...n[e],...t}})),m=t=>d(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),h=e.every(e=>{let t=u[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return qa({onCancel:()=>i(null),initialFocus:f}),(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,$.jsxs)(Wp,{"aria-label":c(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(Gp,{children:[(0,$.jsx)(Kp,{children:a??c(`copy_conflicts`)}),(0,$.jsx)(qp,{children:s??(0,$.jsxs)($.Fragment,{children:[c(t?`move_1_item`:`copy_1_item`),` · `,c(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)($p,{children:[(0,$.jsx)(em,{children:c(`apply_to_all`)}),(0,$.jsx)(lm,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:c(`overwrite`)}),(0,$.jsx)(lm,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:c(`rename`)}),(0,$.jsx)(lm,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:c(`skip`)})]}),(0,$.jsx)(Jp,{children:e.map(e=>{let t=u[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,s=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,l=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)(Yp,{children:[(0,$.jsxs)(Xp,{children:[(0,$.jsxs)(Zp,{title:e.source,children:[(0,$.jsx)(Up,{directory:e.directory,path:e.source}),(0,$.jsx)(tm,{children:e.name})]}),(0,$.jsx)(Qp,{children:`→`}),(0,$.jsxs)(Zp,{title:e.destination,children:[(0,$.jsx)(Up,{directory:e.directory,path:e.destination}),(0,$.jsx)(tm,{children:e.name})]}),e.samePath?(0,$.jsx)(rm,{children:c(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(nm,{$older:!1,$newer:!1}):(0,$.jsx)(nm,{$older:i,$newer:a,children:c(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(im,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(am,{children:c(`source`)}),(0,$.jsx)(am,{children:c(`destination`)}),(0,$.jsxs)(om,{children:[c(`modified`),n&&(0,$.jsxs)($.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,$.jsx)(sm,{$new:a,children:Ee(e.sourceModified)}),(0,$.jsx)(sm,{$new:i,children:e.targetModified>0?Ee(e.targetModified):`—`}),(0,$.jsxs)(om,{children:[c(`created`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,$.jsx)(sm,{$new:s,children:Ee(e.sourceCreated)}),(0,$.jsx)(sm,{$new:l,children:e.targetCreated>0?Ee(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(om,{children:c(`size`)}),(0,$.jsx)(sm,{$new:e.sourceSize>e.targetSize,children:o(e.sourceSize)}),(0,$.jsx)(sm,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?o(e.targetSize):`—`})]})]}),(0,$.jsxs)(cm,{children:[(0,$.jsx)(lm,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:c(`overwrite`)}),(0,$.jsx)(lm,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:c(`rename`)}),(0,$.jsx)(lm,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:c(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(um,{children:[(0,$.jsx)(dm,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)(fm,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:c(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)(rm,{children:c(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(pm,{children:[(0,$.jsx)(mm,{}),(0,$.jsx)(hm,{onClick:()=>i(null),type:`button`,children:c(`cancel`)}),(0,$.jsx)(gm,{disabled:!h,onClick:()=>{if(!h)return;let t=new Set,n=e.map(e=>{let n=u[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];di(Bp,e)}i(n)},ref:f,type:`button`,children:c(`ok`)})]})]})}),document.body)}function Up({path:e,directory:t}){let n=Yn(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(ot,{size:22}):(0,$.jsx)(Jt,{size:22})}var Wp=V(ki)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Gp=V.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Kp=V.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,qp=V.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Jp=V.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Yp=V.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Xp=V.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Zp=V.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Qp=V.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,$p=V.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,em=V.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,tm=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nm=V.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,rm=V.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,im=V.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,am=V.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,om=V.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,sm=V.span`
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
`,cm=V.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,lm=V.button`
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
`,um=V.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,dm=V(Pe)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,fm=V(Re)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,pm=V(ji)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,mm=V.div`
    flex: 1;
`,hm=V(I)`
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
`,gm=V(hm)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function _m(){let e=H(),[t,n]=(0,Y.useState)(null);(0,Y.useEffect)(()=>Hi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&W.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(fo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function vm(){let t=H(),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(``),o=(0,Y.useRef)(null),s=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(Ta((e,t)=>new Promise(n=>{o.current=n,a(``),r({archive:e,wrong:t})})),()=>Ta(null)),[]);let c=e=>{let t=o.current;o.current=null,r(null),t?.(e)};if(qa({onCancel:()=>c(null),initialFocus:s,open:n!==null,stopOtherKeys:!1}),!n)return null;let l=()=>{i.length>0&&c(i)};return(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&c(null)},children:(0,$.jsxs)(ym,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Oi,{children:t(`archive_password`)}),(0,$.jsx)(bm,{children:n.wrong?t(`that_password_did_not_open_the_archive_try_again`):t(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(xm,{title:n.archive,children:n.archive}),(0,$.jsx)(Sm,{onChange:e=>a(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),l()):e.key===`Escape`&&(e.preventDefault(),c(null))},ref:s,spellCheck:!1,type:`password`,value:i}),(0,$.jsxs)(Cm,{children:[(0,$.jsx)(I,{onClick:()=>c(null),type:`button`,children:t(`cancel`)}),(0,$.jsx)(e,{disabled:i.length===0,onClick:l,type:`button`,children:t(`ok`)})]})]})}),document.body)}var ym=V(ki)`
    width: min(430px, 100%);
`,bm=V.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,xm=V.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sm=V(d)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Cm=V(ji)`
    margin-top: 16px;
`;function wm({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=H(),v=(0,Y.useRef)(null),y=c??_(`search_this_folder`);(0,Y.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)(Tm,{children:[(0,$.jsx)(gt,{}),(0,$.jsx)(Em,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Dm,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(Om,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)(Ze,{size:12})}),(0,$.jsx)(Om,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(lt,{size:12})}),(0,$.jsx)(Om,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(lt,{size:12})})]}),(0,$.jsx)(km,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)(km,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(Am,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(st,{size:12}):(0,$.jsx)(tt,{size:12})}),(0,$.jsx)(Om,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(et,{size:12})})]})}var Tm=V.div`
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
    ${kt}
`,Em=V.input`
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
`,Dm=V.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Om=V.button`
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
`,km=V.button`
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
`,Am=V(km)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function jm({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=H(),s=la(),[c,l]=(0,Y.useState)(!1),[u,d]=(0,Y.useState)(``),[p,m]=(0,Y.useState)([]),[h,g]=(0,Y.useState)(0),[_,v]=(0,Y.useState)(null),[y,b]=(0,Y.useState)(null),x=Dd(),S=(0,Y.useRef)(null),C=(0,Y.useRef)(null),w=(0,Y.useRef)(0),T=f(e),E=T?x[`${T.deviceId}/${T.shareId}`]??null:null;(0,Y.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,Y.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,Y.useEffect)(()=>{c&&S.current?.select()},[c]),(0,Y.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let ee=()=>{d(e.replace(/\\/g,`/`)),l(!0)},D=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,Y.useEffect)(()=>{if(!c){m([]);return}let e=Fm(u);if(!e){m([]);return}let t=!1,n=window.setTimeout(()=>{In(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));m(i),g(0)},()=>{t||m([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let O=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,Y.useLayoutEffect)(()=>{if(!c){v(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);v({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,$.jsxs)(Vm,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,$.jsxs)(Gm,{children:[(0,$.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&p.length>0)e.preventDefault(),g(e=>(e+1)%p.length);else if(e.key===`ArrowUp`&&p.length>0)e.preventDefault(),g(e=>(e-1+p.length)%p.length);else if(e.key===`Tab`&&p.length>0){e.preventDefault();let t=p[Math.min(h,p.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?p.length>0?O(p[Math.min(h,p.length-1)],e.ctrlKey||e.metaKey):D(e):e.key===`Escape`&&(p.length>0?m([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,$.jsx)(ue,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(et,{size:12})}),(0,$.jsx)(ue,{$apply:!0,onClick:D,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)(Ze,{size:14})})]}),p.length>0&&_&&(0,Ka.createPortal)((0,$.jsx)(Hm,{onPointerDown:e=>e.stopPropagation(),style:{left:_.left,top:_.top,width:_.width},children:p.map((e,t)=>(0,$.jsxs)(Um,{$active:t===h,onClick:t=>O(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>g(t),type:`button`,children:[(0,$.jsx)(dc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(Wm,{children:e.name})]},e.path))}),document.body)]});let te=t?[{label:t,path:e,icon:n}]:Mm(e,E)??Pm(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Im,{onClick:ee,title:o(`click_to_type_a_path`),children:te.map((t,n)=>(0,$.jsxs)(Lm,{$last:n===te.length-1,children:[n>0&&(0,$.jsx)(zm,{children:(0,$.jsx)(lt,{size:9})}),(0,$.jsxs)(Bm,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):b({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(Rm,{children:(0,$.jsx)(ds,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(Rm,{children:t.icon}),t.label]})]},t.path))}),y&&(0,$.jsx)(Ei,{items:[{label:o(`open`),icon:(0,$.jsx)(Tt,{size:14}),onSelect:()=>i(y.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>i(y.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void xi(y.path)},...jd(y.path)?[{label:o(`open_with`),icon:(0,$.jsx)(vt,{size:14}),onSelect:()=>void gr(y.path)},{label:o(`properties`),icon:(0,$.jsx)(bt,{size:14}),onSelect:()=>void hr([y.path])}]:[]],onClose:()=>b(null),x:y.x,y:y.y})]})}function Mm(e,t){let n=f(e);if(!n)return null;let r=b(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(B,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function Nm(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Pm(e,t){let n=Nm(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>m(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function Fm(e){if(jd(e)||de(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Im=V.div`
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
`,Lm=V.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Rm=V.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,zm=V.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Bm=V.button`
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
`,Vm=V.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Hm=V.div`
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
`,Um=V.button`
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
`,Wm=V.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gm=V(y)`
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
`;function Km({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:s=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,onNavigate:p,onOpenView:h}){let[g,_]=(0,Y.useState)([]),v=H(),[y,b]=(0,Y.useState)(null),x=la();(0,Y.useEffect)(()=>{vn().then(e=>{b(e),_(Xr(e,s).filter(e=>e.pinned))},()=>{b(null),_([])})},[c,s]),(0,Y.useEffect)(()=>{if(!W.available)return;let e=g.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return W.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>W.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[g,s]);let S=a===`files`;return(0,$.jsxs)(eh,{ref:f,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(th,{children:[!u.includes(`home`)&&(0,$.jsxs)(oh,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>h(`home`,$r(e)),title:v(`overview`),type:`button`,children:[(0,$.jsx)(At,{}),(0,$.jsx)(ch,{children:v(`overview`)})]}),!u.includes(`recycle`)&&(0,$.jsxs)(oh,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>h(`recycle`,$r(e)),title:v(`recycle_bin`),type:`button`,children:[(0,$.jsx)(at,{}),(0,$.jsx)(ch,{children:v(`recycle_bin`)})]}),!u.includes(`gallery`)&&(0,$.jsxs)(oh,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>h(`gallery`,$r(e)),title:v(`gallery`),type:`button`,children:[(0,$.jsx)(wt,{}),(0,$.jsx)(ch,{children:v(`gallery`)})]}),!u.includes(`history`)&&(0,$.jsxs)(oh,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>h(`history`,$r(e)),title:v(`history`),type:`button`,children:[(0,$.jsx)(zt,{}),(0,$.jsx)(ch,{children:v(`history`)})]})]}),g.filter(e=>!d.includes(e.kind)).map(a=>(0,$.jsxs)(rh,{children:[(0,$.jsxs)(oh,{as:`div`,$active:!1,children:[(0,$.jsx)(sh,{children:(0,$.jsx)(K,{panel:a,size:16})}),(0,$.jsx)(ch,{children:v(a.title)})]}),(0,$.jsx)(ih,{children:(0,$.jsxs)(ah,{"data-scrollbar":`none`,children:[a.kind===`quick`&&q(a,e,y).map(e=>(0,$.jsxs)(oh,{$active:S&&m(i,e.path),"data-sidebar-active":S&&m(i,e.path)?`true`:void 0,onClick:t=>p(e.path,$r(t)),title:e.path,type:`button`,children:[(0,$.jsx)(ds,{place:e}),(0,$.jsx)(ch,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=ua(x,e.path);return(0,$.jsxs)(oh,{$active:S&&m(i,e.path),onClick:t=>e.isDirectory?p(e.path,$r(t)):void nr(e.path),title:e.path,type:`button`,children:[t&&x.useIcons?(0,$.jsx)(ds,{place:t}):(0,$.jsx)(dc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(ch,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,$.jsx)(Ym,{historyVersion:l,onNavigate:p}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,$.jsxs)(oh,{$active:S&&m(i,e.name),onClick:t=>p(e.name,$r(t)),title:e.name,type:`button`,children:[(0,$.jsx)(nt,{}),(0,$.jsxs)(ch,{children:[He(e),(0,$.jsxs)(lh,{children:[o(e.freeSpace),` free`]}),(0,$.jsx)(uh,{duration:130,ratio:t,tone:ce(t)})]})]},e.name)}),a.kind===`favorites`&&(0,$.jsx)(Zm,{favorites:y?.favorites??[],onNavigate:p}),a.kind===`share`&&(0,$.jsx)(Xm,{onNavigate:p}),a.kind===`folder`&&(0,$.jsx)(Qm,{onNavigate:p,path:a.path||s})]})})]},a.id)),!u.includes(`settings`)&&(0,$.jsx)(nh,{children:(0,$.jsxs)(oh,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>h(`settings`,$r(e)),title:v(`settings`),type:`button`,children:[(0,$.jsx)(bt,{}),(0,$.jsx)(ch,{children:v(`settings`)})]})})]})}var qm=10,Jm=40;function Ym({historyVersion:e=0,onNavigate:t}){let n=H(),[i,a]=(0,Y.useState)(null),o=la();return(0,Y.useEffect)(()=>{Ln().then(a,()=>a([]))},[e]),(i??[]).slice(0,15).map(e=>{let i=ua(o,e.path);return(0,$.jsxs)(oh,{$active:!1,onClick:n=>t(e.path,$r(n)),title:r(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[i&&o.useIcons?(0,$.jsx)(ds,{place:i}):(0,$.jsx)(dc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(ch,{children:i?.name||e.name})]},e.path)})}function Xm({onNavigate:e}){let t=H(),[n,r]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{ri().then(r,()=>r([]))},[]),(0,Y.useEffect)(()=>W.on(e=>{e.type===`share.peers`&&ri().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,$.jsx)(oh,{as:`div`,$active:!1,children:(0,$.jsx)(ch,{children:t(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:i.map(({peer:t,share:n})=>(0,$.jsxs)(oh,{$active:!1,onClick:r=>e(b(t.id,n.id),$r(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,$.jsx)(B,{size:16}),(0,$.jsxs)(ch,{children:[n.name,(0,$.jsx)(lh,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Zm({favorites:e,onNavigate:t}){let n=H(),r=la();return e.length===0?(0,$.jsx)(oh,{as:`div`,$active:!1,children:(0,$.jsx)(ch,{children:n(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let n=ua(r,e.path);return(0,$.jsxs)(oh,{$active:!1,onClick:n=>e.isDirectory?t(e.path,$r(n)):void nr(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,$.jsx)(ds,{place:n}):(0,$.jsx)(dc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(ch,{children:n?.name||e.name})]},e.path)})})}function Qm({path:e,onNavigate:t}){let[n,r]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{e&&(r(null),In(e,!1).then(r,()=>r(null)))},[e]),(0,Y.useEffect)(()=>{if(e&&W.available)return Hi(`fs.changed`,t=>{typeof t?.path==`string`&&m(t.path,e)&&In(e,!1).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,qm),o=i.filter(e=>!e.isDirectory).slice(0,Jm);return(0,$.jsxs)($.Fragment,{children:[a.map(e=>(0,$.jsx)($m,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,$.jsx)($m,{entry:e,onNavigate:t},e.fullPath))]})}function $m({entry:e,onNavigate:t}){let n=la(),r=ua(n,e.fullPath);return(0,$.jsxs)(oh,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,$r(n)):void nr(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,$.jsx)(ds,{place:r}):(0,$.jsx)(dc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(ch,{children:r?.name||e.name})]})}var eh=V.aside`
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

    &:not(:hover):not(:focus-within) ${()=>lh},
    &:not(:hover):not(:focus-within) ${()=>uh} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,th=V.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,nh=V(th)`
    margin-top: auto;
`,rh=V.div`
    display: flex;
    flex-direction: column;
`,ih=V.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${eh}:hover ${rh}:hover > &,
    ${eh}:focus-within ${rh}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,ah=V.div`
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
`,oh=V.button`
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
`,sh=V.span`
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
`,ch=V.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lh=V.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,uh=V(be)`
    margin-top: 1px;
`;function dh({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=H(),o=Ld(),s=(0,Y.useRef)(null),c=r;return N(s,()=>c(!1),{enabled:n}),(0,$.jsxs)(fh,{ref:s,children:[(0,$.jsx)(M,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)(Ye,{size:15})}),n&&(0,$.jsxs)(Se,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(ke,{children:[(0,$.jsxs)(F,{children:[(0,$.jsx)(Ye,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(Ne,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),e.length===0?(0,$.jsx)(_h,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(P,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Nd(n);return(0,$.jsxs)(ph,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)(Fd,{location:n}),(0,$.jsxs)(mh,{children:[(0,$.jsx)(hh,{children:o(n)}),(0,$.jsx)(gh,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var fh=V.div`
    position: relative;
    display: flex;
`,ph=V.button`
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
`,mh=V.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,hh=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gh=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_h=V.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function vh({tabs:e,groups:t,savedGroups:n,onSelect:i,onRestoreGroup:a,onOpenHistory:o,open:s,onOpenChange:c}){let l=H(),u=(0,Y.useRef)(null),d=c;return N(u,()=>d(!1),{enabled:s}),(0,$.jsxs)(bh,{ref:u,children:[(0,$.jsx)(M,{$active:s,onClick:()=>d(!s),title:l(`all_tabs`),type:`button`,children:(0,$.jsx)(ct,{size:15})}),s&&(0,$.jsxs)(Se,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,$.jsxs)(ke,{children:[(0,$.jsxs)(F,{children:[(0,$.jsx)(ct,{size:12}),l(`all_tabs`)]}),(0,$.jsx)(Ne,{onClick:()=>d(!1),title:l(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),(0,$.jsxs)(P,{children:[(0,$.jsx)(xh,{children:l(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,$.jsxs)(Sh,{onClick:()=>{d(!1),i(e.id)},title:e.path||e.title,type:`button`,children:[(0,$.jsx)(Ch,{children:(0,$.jsx)(yh,{tab:e})}),(0,$.jsxs)(wh,{children:[(0,$.jsxs)(Th,{children:[e.pinned&&(0,$.jsx)(Eh,{children:(0,$.jsx)(Et,{size:9})}),e.title]}),(0,$.jsxs)(Oh,{children:[n&&(0,$.jsxs)(kh,{children:[(0,$.jsx)(Ah,{$color:n.color}),n.name]}),(0,$.jsx)(Dh,{children:e.path})]})]})]},e.id)}),(0,$.jsx)(xh,{children:l(`saved_groups`)}),n.length===0?(0,$.jsx)(Mh,{children:l(`no_closed_groups`)}):n.map((e,t)=>(0,$.jsxs)(Sh,{onClick:()=>{d(!1),a(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,$.jsx)(Ch,{children:(0,$.jsx)(jh,{$color:e.color})}),(0,$.jsxs)(wh,{children:[(0,$.jsx)(Th,{children:e.name}),(0,$.jsx)(Dh,{children:r(l,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,$.jsxs)(Nh,{onClick:e=>{d(!1),o(e.ctrlKey||e.metaKey)},title:l(`history`),type:`button`,children:[(0,$.jsx)(zt,{size:14}),l(`history`)]})]})]})}function yh({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(Zt,{size:13});case`settings`:return(0,$.jsx)(bt,{size:13});case`recycle`:return(0,$.jsx)(at,{size:13});case`gallery`:return(0,$.jsx)(wt,{size:13});case`history`:return(0,$.jsx)(zt,{size:13});default:return e.archive?(0,$.jsx)(sn,{size:13}):(0,$.jsx)(ot,{size:13})}}var bh=V.div`
    position: relative;
    display: flex;
`,xh=V.span`
    padding: 9px 12px 5px;
    ${Oe}
    font-size: 9px;
`,Sh=V.button`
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
`,Ch=V.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,wh=V.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Th=V.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Eh=V.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,Dh=V.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Oh=V.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,kh=V.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Ah=V.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,jh=V.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,Mh=V.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Nh=V.button`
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
`,Ph=V.span`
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
`;function Fh({tasks:e,onClear:t,onCancel:n,open:i,onOpenChange:a,shortcut:o=``}){let s=H(),c=(0,Y.useRef)(null),l=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,u=e.length;return N(c,()=>a(!1),{enabled:i}),(0,$.jsxs)(Lh,{ref:c,children:[(0,$.jsxs)(Rh,{$active:i,"data-shortcut":o||void 0,onClick:()=>a(!i),title:l>0?r(s,l,`k_1_operation_running`,`count_operations_running`):s(`status_center`),type:`button`,children:[(0,$.jsx)(Rt,{size:13}),u>0&&(0,$.jsx)(Ph,{children:u>9?`9+`:u})]}),i&&(0,$.jsxs)(Se,{$maxHeight:`396px`,$width:`348px`,children:[(0,$.jsxs)(zh,{children:[(0,$.jsxs)(F,{children:[(0,$.jsx)(Rt,{size:12}),s(`status_center`)]}),(0,$.jsxs)(Bh,{children:[(0,$.jsx)(Vh,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:s(`clear_finished`)}),(0,$.jsx)(Ne,{onClick:()=>a(!1),title:s(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]})]}),e.length===0?(0,$.jsx)(Hh,{children:s(`no_operations_yet`)}):(0,$.jsx)(P,{$padding:`4px`,children:e.map(e=>(0,$.jsx)(Ih,{onCancel:n,task:e},e.id))})]})]})}function Ih({task:e,onCancel:t}){let n=H(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,s=e.state===`running`||e.state===`cancelling`,c=e.state===`cancelling`;return(0,$.jsxs)(Uh,{children:[(0,$.jsxs)(Wh,{children:[(0,$.jsx)(Gh,{$state:e.state,children:e.state===`done`?(0,$.jsx)(Ze,{size:10}):e.state===`failed`?(0,$.jsx)(et,{size:10}):(0,$.jsx)(Ie,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,$.jsx)(Kh,{title:e.label,children:e.label}),c&&(0,$.jsx)(qh,{children:n(`cancelling`)}),!c&&e.bytesTotal>0&&(0,$.jsxs)(qh,{children:[o(e.bytesDone),` / `,o(e.bytesTotal)]}),!c&&e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(qh,{children:[e.done,` / `,e.total]}),e.cancellable&&s&&(0,$.jsx)(Jh,{disabled:c,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,$.jsx)(et,{size:9})})]}),s&&(0,$.jsx)(Yh,{children:(0,$.jsx)(Xh,{$percent:a,$indeterminate:r===0})}),e.error&&(0,$.jsx)(Zh,{children:e.error})]})}var Lh=V.div`
    position: relative;
    display: flex;
`,Rh=V(M)`
    position: relative;
`,zh=V(ke)`
    gap: 10px;
`,Bh=V.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Vh=V.button`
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
`,Hh=V.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Uh=V.div`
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
`,Wh=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Gh=V.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,Kh=V.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,qh=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Jh=V.button`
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
`,Yh=V.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Xh=V.div`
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
`,Zh=V.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Qh(){if(!W.available)return[];try{return(await Cn.readBlock(`/history`)).rows.map(e=>{let t=eg(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await W.request(`fs.history.list`)).entries}}async function $h(e){return W.available?(await W.request(`fs.history.undoTo`,{id:e})).ok:!1}function eg(e){return typeof e==`string`?e:``}function tg({open:e,onOpenChange:t,shortcut:n=``}){let r=H(),[i,a]=(0,Y.useState)([]),[o,s]=(0,Y.useState)(!1),c=(0,Y.useRef)(null),l=t,u=()=>void Qh().then(a,()=>a([]));(0,Y.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3);return()=>window.clearInterval(t)},[e]),N(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await $h(e),u()}finally{s(!1)}};return(0,$.jsxs)(ig,{ref:c,children:[(0,$.jsx)(M,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,$.jsx)(zt,{size:14})}),e&&(0,$.jsxs)(Se,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(ke,{children:[(0,$.jsxs)(F,{children:[(0,$.jsx)(zt,{size:12}),r(`history`)]}),(0,$.jsx)(Ne,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),i.length===0?(0,$.jsx)(fg,{children:r(`no_operations_yet`)}):(0,$.jsx)(P,{children:i.map(e=>(0,$.jsxs)(ag,{children:[(0,$.jsxs)(og,{children:[(0,$.jsxs)(sg,{children:[(0,$.jsx)(rg,{label:e.label}),ng(r,e.label)]}),(0,$.jsx)(cg,{children:D(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(lg,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(ug,{children:(0,$.jsx)(dg,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function ng(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function rg({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(at,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(dt,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(ln,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(sn,{size:13}):e.startsWith(`new`)?(0,$.jsx)(ht,{size:13}):(0,$.jsx)(Tt,{size:13})}var ig=V.div`
    position: relative;
    display: flex;
`,ag=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,og=V.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,sg=V.span`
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
`,cg=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,lg=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ug=V.div`
    display: flex;
    justify-content: flex-end;
`,dg=V(Re)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,fg=V.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,pg=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(pg||{}),mg=[0,1],hg=[1,0],gg=[2,3],_g=[3,2],vg={L:mg,M:hg,Q:gg,H:_g},yg=/^\d*$/,bg=/^[A-Z0-9 $%*+./:-]*$/,xg=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Sg=1,Cg=40,wg=3,Tg=3,Eg=40,Dg=10,Og=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],kg=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Ag=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Sg||e>Cg)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,pg.Timing),this.setFunctionModule(e,6,e%2==0,pg.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Mg(r,e));this.setFunctionModule(8,7,Mg(r,6)),this.setFunctionModule(8,8,Mg(r,7)),this.setFunctionModule(7,8,Mg(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Mg(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Mg(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Mg(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Mg(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,pg.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,pg.Alignment)}setFunctionModule(e,t,n,r=pg.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==qg(t,n))throw RangeError(`Invalid argument`);let r=kg[n[0]][t],i=Og[n[0]][t],a=Math.floor(Kg(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Jg(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Yg(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Kg(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Mg(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=wg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Eg),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Eg}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=wg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Eg),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Eg}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Tg)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Dg,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function jg(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Mg(e,t){return!!(e>>>t&1)}var Ng=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Pg=[1,10,12,14],Fg=[2,9,11,13],Ig=[4,8,16,16];function Lg(e,t){return e[Math.floor((t+7)/17)+1]}function Rg(e){let t=[];for(let n of e)jg(n,8,t);return new Ng(Ig,e.length,t)}function zg(e){if(!Hg(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);jg(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Ng(Pg,e.length,t)}function Bg(e){if(!Ug(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=xg.indexOf(e.charAt(n))*45;r+=xg.indexOf(e.charAt(n+1)),jg(r,11,t)}return n<e.length&&jg(xg.indexOf(e.charAt(n)),6,t),new Ng(Fg,e.length,t)}function Vg(e){return e===``?[]:Hg(e)?[zg(e)]:Ug(e)?[Bg(e)]:[Rg(Gg(e))]}function Hg(e){return yg.test(e)}function Ug(e){return bg.test(e)}function Wg(e,t){let n=0;for(let r of e){let e=Lg(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Gg(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Kg(e){if(e<Sg||e>Cg)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function qg(e,t){return Math.floor(Kg(e)/8)-Og[t[0]][e]*kg[t[0]][e]}function Jg(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Xg(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Xg(n,2)}return t}function Yg(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Xg(t,e))}return n}function Xg(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Zg(e,t,n=1,r=40,i=-1,a=!0){if(!(Sg<=n&&n<=r&&r<=Cg)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=qg(o,t)*8,i=Wg(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[hg,gg,_g])a&&s<=qg(o,e)*8&&(t=e);let c=[];for(let t of e){jg(t.mode[0],4,c),jg(t.numChars,Lg(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=qg(o,t)*8;jg(0,Math.min(4,l-c.length),c),jg(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)jg(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Ag(o,t,u,i)}function Qg(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Vg(e):Array.isArray(e)?[Rg(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Zg(c,vg[n],i,a,o,r),u=$g({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function $g(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=pg.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function e_(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function t_(e,t={}){let n=Qg(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${e_(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${e_(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function n_({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=H(),[a,o]=(0,Y.useState)(null),[s,c]=(0,Y.useState)(!1),l=(0,Y.useRef)(null),u=n;(0,Y.useEffect)(()=>{if(!t)return;let e=()=>void oi().then(o,()=>void 0);e();let n=window.setInterval(e,2500);return()=>window.clearInterval(n)},[t]),N(l,()=>u(!1),{enabled:t}),(0,Y.useEffect)(()=>{let e=()=>void oi().then(o,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>m(t.path,e))??!1;return(0,$.jsxs)(r_,{ref:l,children:[(0,$.jsxs)(i_,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,$.jsx)(B,{size:15}),a&&a.shares.length>0&&(0,$.jsx)(Ph,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,$.jsxs)(Se,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,$.jsxs)(ke,{children:[(0,$.jsxs)(F,{children:[(0,$.jsx)(Qe,{size:12}),i(`share`)]}),(0,$.jsx)(Ne,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),(0,$.jsxs)(P,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,$.jsxs)(a_,{children:[(0,$.jsx)(xt,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,$.jsx)(u_,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,$.jsx)(d_,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,$.jsxs)(f_,{children:[(0,$.jsxs)(p_,{children:[(0,$.jsx)(m_,{title:e.path,children:e.name}),(0,$.jsx)(g_,{disabled:s,onClick:()=>void d(()=>ni(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),(0,$.jsx)(h_,{title:e.path,children:e.path}),(0,$.jsxs)(__,{children:[(0,$.jsxs)(v_,{$active:e.mode===`client`,onClick:()=>void d(()=>ui(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(xt,{size:11}),i(`app`)]}),(0,$.jsxs)(v_,{$active:e.mode===`web`,onClick:()=>void d(()=>ui(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(qe,{size:11}),i(`web`)]})]})]},e.id)),(0,$.jsxs)(y_,{disabled:s||e.length===0||f,onClick:()=>void d(()=>si(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,$.jsx)(ht,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,$.jsxs)(b_,{children:[(0,$.jsxs)(x_,{children:[(0,$.jsx)(qe,{size:12}),i(`browser_access`)]}),(0,$.jsxs)(s_,{children:[(0,$.jsx)(c_,{children:a.urls.map(e=>(0,$.jsx)(S_,{onClick:()=>void yt(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,$.jsx)(o_,{value:a.preferredUrl})]}),(0,$.jsx)(u_,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var r_=V.div`
    position: relative;
    display: flex;
`,i_=V(M)`
    position: relative;
`,a_=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${en}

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
`;function o_({value:e}){let t=H(),n=(0,Y.useMemo)(()=>t_(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(l_,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var s_=V.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,c_=V.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,l_=V.div`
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
`,u_=V.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,d_=V.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,f_=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${en}
`,p_=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,m_=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,h_=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,g_=V.button`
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
`,__=V.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,v_=V.button`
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
`,y_=V.button`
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
`,b_=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,x_=V.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,S_=V.button`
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
`,C_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),w_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),T_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),E_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),D_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),O_=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function k_({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:ee,groups:D=[],selectedTabs:O,onToggleGroup:te,onTabContextMenu:ne,onGroupContextMenu:re,onTabSelect:k,onReorderGroup:ie,onReorderToEnd:ae,onReorderGroupToEnd:oe,savedGroups:se=[],onRestoreSavedGroup:A,onOpenHistory:ce}){let j=H(),le=Ut(),ue=Lt(),[de,fe]=(0,Y.useState)({left:!1,right:!1}),[pe,me]=(0,Y.useState)(null),[M,he]=(0,Y.useState)(null),[ge,_e]=(0,Y.useState)(null),[ve,ye]=(0,Y.useState)(null),[be,N]=(0,Y.useState)(`before`),[P,F]=(0,Y.useState)(null),[xe,Se]=(0,Y.useState)(null),Ce=(0,Y.useRef)(null),we=(0,Y.useRef)(null),Te=(0,Y.useRef)(null),Ee=e.find(e=>e.id===t)?.kind,De=Ee===`files`||Ee===`recycle`||Ee===`gallery`,Oe=(0,Y.useCallback)(()=>{let e=we.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;fe(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,Y.useEffect)(()=>{Oe();let e=we.current;if(!e)return;let t=new ResizeObserver(Oe);return t.observe(e),()=>t.disconnect()},[Oe,e.length]),(0,Y.useEffect)(()=>()=>{Ce.current&&window.clearTimeout(Ce.current.timer)},[]),(0,Y.useEffect)(()=>{Te.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let ke=e=>we.current?.scrollBy({left:e,behavior:`smooth`}),Ae=()=>{Ce.current&&window.clearTimeout(Ce.current.timer),Ce.current=null,ye(null)},je=(0,Y.useRef)(void 0),I=()=>{window.clearTimeout(je.current),je.current=void 0,_e(null)},Me=()=>{P||(window.clearTimeout(je.current),je.current=window.setTimeout(()=>_e(null),160))},Ne=()=>{window.clearTimeout(je.current),je.current=void 0},Pe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();_e({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,Y.useEffect)(()=>()=>window.clearTimeout(je.current),[]),(0,Y.useEffect)(()=>{ge&&!D.find(e=>e.id===ge.id)?.collapsed&&_e(null)},[D,ge]);let L=e=>e.groupId?D.find(t=>t.id===e.groupId):void 0,Fe=[],Ie=new Map;for(let n of e){let e=L(n);if(!e){Fe.push({kind:`tab`,tab:n});continue}let r=Ie.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Ie.set(e.id,r),Fe.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Le=e=>(0,$.jsxs)(K_,{$active:e.id===t,$dragging:pe===e.id,$dropTarget:ve===e.id,$dropAfter:be===`after`,$pinned:!!e.pinned,$selected:O?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!mc(t.dataTransfer)||!A_(e)||(t.preventDefault(),Ce.current?.id===e.id))return;Ae(),ye(e.id);let n=window.setTimeout(()=>{i(e.id),Ce.current=null},500);Ce.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Ce.current?.id===e.id||ve===e.id)&&Ae()},onDragEnd:()=>{me(null),Ae()},onDragOver:t=>{if(M||pe){if(e.id!==pe&&e.groupId!==M){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(ve!==e.id||be!==r)&&(ye(e.id),N(r))}t.preventDefault()}else mc(t.dataTransfer)&&A_(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>me(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(M)ie?.(M,e.id,r),he(null);else if(pe)s(pe,e.id,r,e.groupId??null);else if(A_(e)&&mc(t.dataTransfer)){let{paths:n,move:r}=hc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}me(null),Ae()},onClick:t=>{k?k(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ne?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Te:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(j_,{tab:e}),!e.pinned&&(0,$.jsx)(q_,{children:e.title}),!e.pinned&&e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(J_,{children:`|`}),(0,$.jsx)(M_,{place:e.partner.place}),(0,$.jsx)(q_,{children:e.partner.title})]}),!e.pinned&&(0,$.jsx)(Y_,{"data-shortcut":Hr(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:j(`close_tab`),children:(0,$.jsx)(T_,{})})]},e.id),Re={onDragOver:e=>{(pe||M)&&e.preventDefault()},onDrop:e=>{(pe||M)&&(e.preventDefault(),M?(oe?.(M),he(null)):pe&&(ae?.(pe),me(null),Ae()))}};return(0,$.jsxs)(N_,{children:[(0,$.jsx)(P_,{children:(0,$.jsx)(xt,{size:19})}),(0,$.jsxs)(F_,{children:[de.left&&(0,$.jsx)(G_,{onClick:()=>ke(-180),title:j(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(C_,{})}),(0,$.jsx)(I_,{"data-scrollbar":`none`,onScroll:Oe,onWheel:e=>{let t=we.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:we,children:Fe.map(t=>t.kind===`group`?(0,$.jsxs)(L_,{$color:t.group.color,children:[(0,$.jsxs)(R_,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{I(),te?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),I(),re?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>he(null),onDragOver:e=>{(M&&M!==t.group.id||pe)&&e.preventDefault()},onDragStart:e=>{he(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(M){if(M===t.group.id)return;n.preventDefault(),o&&ie?.(M,o.id,a),he(null)}else pe&&!r.some(e=>e.id===pe)&&(n.preventDefault(),o&&s(pe,o.id,a,t.group.id),me(null))},onPointerEnter:e=>Pe(t.group,e.currentTarget),onPointerLeave:Me,title:t.group.collapsed?j(`expand_group`):j(`collapse_group`),type:`button`,children:[(0,$.jsx)(z_,{style:{background:t.group.color}}),(0,$.jsx)(B_,{children:t.group.name}),(0,$.jsx)(V_,{children:t.group.count}),(0,$.jsx)(H_,{$collapsed:t.group.collapsed,children:(0,$.jsx)(w_,{})})]}),t.tabs.map(Le)]},`group-${t.group.id}`):Le(t.tab))}),de.right&&(0,$.jsx)(G_,{onClick:()=>ke(180),title:j(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(w_,{})}),(0,$.jsx)(Z_,{"data-shortcut":Hr(E.newTab),onClick:o,title:j(`new_tab`),type:`button`,children:(0,$.jsx)(ht,{size:13})}),(0,$.jsx)(X_,{...Re})]}),ge&&(()=>{let t=D.find(e=>e.id===ge.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,Ka.createPortal)((0,$.jsx)(U_,{onPointerEnter:Ne,onPointerLeave:Me,style:{left:ge.left,top:ge.top},children:n.map(e=>(0,$.jsxs)(W_,{$drop:xe?.id===e.id?xe.after?`after`:`before`:null,$dragging:P===e.id,draggable:!0,onClick:()=>{I(),i(e.id)},onDragEnd:()=>{F(null),Se(null)},onDragOver:t=>{if(!P||P===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(xe?.id!==e.id||xe.after!==r)&&Se({id:e.id,after:r}),Ne()},onDragStart:t=>{F(e.id),t.dataTransfer.effectAllowed=`move`,Ne()},onDrop:n=>{if(!P||P===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(P,e.id,n.clientY>r.top+r.height/2,t.id),F(null),Se(null),Ne()},type:`button`,children:[(0,$.jsx)(j_,{tab:e}),(0,$.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,$.jsx)(Q_,{...ue,...Re}),(0,$.jsxs)($_,{children:[(0,$.jsx)(tv,{$active:b,"data-shortcut":Hr(E.splitView),disabled:!x,onClick:S,title:j(b?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(ut,{size:15})}),(0,$.jsx)(tv,{$active:C,"data-shortcut":Hr(E.detailsPanel),disabled:!w,onClick:T,title:j(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(Ft,{size:15})}),(0,$.jsxs)(ev,{$active:v,"data-shortcut":Hr(E.fileTray),onClick:y,title:j(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)(qt,{size:14}),_>0&&(0,$.jsx)(Ph,{children:_>9?`9+`:_})]}),(0,$.jsx)(vh,{tabs:e,groups:D,savedGroups:se,onSelect:e=>i(e),onRestoreGroup:e=>A?.(e),onOpenHistory:e=>ce?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,$.jsx)(dh,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Hr(E.closedTabsPanel)}),(0,$.jsx)(tg,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Hr(E.historyPanel)}),(0,$.jsx)(n_,{currentFolder:ee,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Hr(E.sharePanel)}),(0,$.jsx)(Fh,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Hr(E.statusCenter)}),(0,$.jsx)(R,{...l,disabled:!De,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Hr(E.viewMenu)}),(0,$.jsx)(nv,{onClick:le.minimize,title:j(`minimize`),type:`button`,children:(0,$.jsx)(E_,{})}),(0,$.jsx)(nv,{onClick:le.toggleMaximize,title:le.maximized?j(`restore`):j(`maximize`),type:`button`,children:le.maximized?(0,$.jsx)(O_,{}):(0,$.jsx)(D_,{})}),(0,$.jsx)(rv,{onClick:le.close,title:j(`close`),type:`button`,children:(0,$.jsx)(T_,{})})]})]})}function A_(e){return e.kind===`files`&&(!w(e.path)||g(e.path))}function j_({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(Zt,{size:13});case`settings`:return(0,$.jsx)(bt,{size:13});case`recycle`:return(0,$.jsx)(at,{size:13});default:return e.archive?(0,$.jsx)(sn,{size:13}):(0,$.jsx)(M_,{place:e.place})}}function M_({place:e}){return e?(0,$.jsx)(ds,{place:e,size:13}):(0,$.jsx)(ot,{size:13})}var N_=V.header`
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
`,P_=V.span`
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
`,F_=V.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,I_=V.div`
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
`,L_=V.div`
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
`,R_=V.button`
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
`,z_=V.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,B_=V.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,V_=V.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,H_=V.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,U_=V.div`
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
`,W_=V.button`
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
`,G_=V.button`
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
`,K_=V.button`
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
`,q_=V.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,J_=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Y_=V.span`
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
`,X_=V.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Z_=V.button`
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
`,Q_=V.div`
    flex: 1;
    min-width: 28px;
`,$_=V.div`
    display: flex;
    flex-shrink: 0;
`,ev=V.button`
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
`,tv=V.button`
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
`,nv=V.button`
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
`,rv=V(nv)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function iv(){let[e,t]=(0,Y.useState)(null),n=(0,Y.useRef)(null),r=(0,Y.useRef)(void 0);return(0,Y.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,Ka.createPortal)((0,$.jsx)(av,{tooltip:e}),document.body):null}function av({tooltip:e}){let t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,Y.useState)(()=>e.bottom+6);return(0,Y.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(ov,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(sv,{children:e.text}),e.shortcut&&(0,$.jsx)(cv,{children:e.shortcut})]})}var ov=V.div`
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
`,sv=V.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,cv=V.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,lv=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function uv(e){return`"${e.replaceAll(`"`,``)}"`}function dv(e){let t=document.documentElement.style;for(let n of lv){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${uv(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function fv(){return W.available?(await W.request(`app.fonts`)).fonts??[]:[]}var pv=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],mv=`yafm.recycle.columns`,hv=`yafm.recycle.preview`,gv=`yafm.recycle.mode`,_v=`yafm.recycle.gridSize`,vv=`yafm.recycle.iconSize`;function yv(){let e=_i(mv),t=pv.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function bv(e){di(mv,e)}function xv(){return _i(hv)??!0}function Sv(e){di(hv,e)}function Cv(){return _i(gv)===`grid`?`grid`:`list`}function wv(e){di(gv,e)}function Tv(){return pi(_v,148)}function Ev(e){gi(_v,e)}function Dv(){return pi(vv,18)}function Ov(e){gi(vv,e)}function kv({deviceName:e,code:t,onAccept:n,onReject:r}){let i=H(),a=(0,Y.useRef)(null);return qa({onCancel:r,onConfirm:n,initialFocus:a}),(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:4500,children:(0,$.jsxs)(Av,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(jv,{children:[(0,$.jsx)(B,{size:15}),i(`pair_for_sharing`)]}),(0,$.jsx)(Mv,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,$.jsx)(Nv,{children:t}),(0,$.jsx)(Pv,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(Fv,{children:[(0,$.jsx)(ne,{onClick:r,type:`button`,children:i(`reject`)}),(0,$.jsx)(Iv,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Av=V(ki)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,jv=V(Oi)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,Mv=V.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Nv=V.div`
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
`,Pv=V.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Fv=V(ji)`
    margin-top: 4px;
`,Iv=V(e)`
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
`,Lv=new Map;function Rv(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function zv(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Bv(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Rv(e,t);if(r.length===0)return;let i=Lv.get(n);i||(i=new Map,Lv.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Vv(e){Lv.delete(e)}function Hv(e,t){let n=Lv.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=zv(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Uv=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function Wv(e){return e?e instanceof HTMLInputElement?!Uv.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function Gv(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(Wv(t))return t;return null}function Kv(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function qv(e){e.focus(),document.execCommand(`delete`)}function Jv(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function Yv(){let e=H(),[t,n]=(0,Y.useState)(null);if((0,Y.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=Gv(e.target)??Gv(document.activeElement),r=t?Kv(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,$.jsx)(it,{size:14}),disabled:!t.cuttable,onSelect:()=>{xi(t.text),r&&qv(r)}},{label:e(`copy`),icon:(0,$.jsx)(dt,{size:14}),disabled:!i,onSelect:()=>void xi(t.text)},{label:e(`paste`),icon:(0,$.jsx)(Nt,{size:14}),onSelect:()=>void qi().then(e=>{r&&e&&Jv(r,e)})}]:[{label:e(`copy`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void xi(t.text)}];return(0,$.jsx)(Ei,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var Xv=V.button`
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
`,Zv=V.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Qv=`modulepreload`,$v=function(e){return`/`+e},ey={},ty=function(e){return e.pathname.endsWith(`.css`)},ny=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},ry=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=$v(t,n);let r=s(t),i=ty(r);return ny(ey,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Qv,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},iy=(0,Y.lazy)(()=>ry(()=>import(`./OverviewView-aIrBj_kh.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),ay=(0,Y.lazy)(()=>ry(()=>import(`./SettingsView-g8WQM-x1.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),oy=(0,Y.lazy)(()=>ry(()=>import(`./GalleryView-DAjzsp0D.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),sy=(0,Y.lazy)(()=>ry(()=>import(`./RecycleView-MmV09QC6.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,8,6,5]))),cy=(0,Y.lazy)(()=>ry(()=>import(`./HistoryView-BOLPXFN3.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),ly=0,uy=new Set;function dy(e){uy.add(e),W.send({type:`app.navigate.done`,payload:{path:e}})}var fy=20,py=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],my=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function hy(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var gy=4e3,_y=2e4,vy=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function yy(e){return e.history[e.index]??Md(`home`)}function by(e){return Nd(yy(e))??`files`}function xy(e){let t=yy(e);return Nd(t)?``:e.listing?.path||t}function Sy(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||by(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function Cy(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function wy(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Rn().iconSize,gridSize:e.view?.gridSize||t.gridSize||Rn().gridSize,sort:e.view?.sort??Rn().sort,sortDescending:e.view?.sortDescending??Rn().sortDescending,columns:t.columns??Rn().columns??[]}}function Ty(e=Md(`home`)){return ly+=1,{id:`tab-${ly}`,listing:null,loading:!Nd(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Ey(e){let t=ae(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Dy(e){return w(e)?Hn(e):void 0}function Oy(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return r(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:o(n)})}function ky(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Ay(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function jy(){let e=H(),[t,n]=(0,Y.useState)(()=>[Ty()]),[i,a]=(0,Y.useState)(()=>t[0].id),[o,s]=(0,Y.useState)(()=>new Set([t[0].id])),c=(0,Y.useRef)(t[0].id),[l,u]=(0,Y.useState)([]),[d,f]=(0,Y.useState)([]),[p,h]=(0,Y.useState)(null),[_,v]=(0,Y.useState)(null),[y,b]=(0,Y.useState)(null),[x,C]=(0,Y.useState)(()=>{let e=pi(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[T,ee]=(0,Y.useState)(!1),[D,O]=(0,Y.useState)(!1),[te,ne]=(0,Y.useState)(!1),re=(0,Y.useRef)(null),ie=(0,Y.useRef)(null),[oe,ce]=(0,Y.useState)([]),[j,ue]=(0,Y.useState)([]),[fe,pe]=(0,Y.useState)(null),[me,M]=(0,Y.useState)(null),[he,ge]=(0,Y.useState)(null),_e=Xt(),ve=lr(),[be,N]=(0,Y.useState)(null);(0,Y.useEffect)(()=>(Er(e=>N(e)),()=>Er(null)),[]),(0,Y.useEffect)(()=>{if(!be)return;let t=null,n=!0;return ra(be.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:ia(e)},()=>void 0),()=>{n=!1,ia(t)}},[be]);let[P,F]=(0,Y.useState)(vi),[Se,Ce]=(0,Y.useState)(0),[we,Te]=(0,Y.useState)(0),[Ee,De]=(0,Y.useState)(0),[Oe,ke]=(0,Y.useState)(null),je=(0,Y.useRef)(0),[I,Me]=(0,Y.useState)(vi),[Ne,Pe]=(0,Y.useState)(0),[R,Fe]=(0,Y.useState)(0),[Ie,Le]=(0,Y.useState)(0),[Re,ze]=(0,Y.useState)(0),Be=(0,Y.useRef)(Re);Be.current=Re;let[Ve,He]=(0,Y.useState)([]),[We,Ke]=(0,Y.useState)(10),[z,Ye]=(0,Y.useState)(null),Xe=Je(xe(z?.themeMode)),Ze=(0,Y.useMemo)(()=>(z?.favorites??[]).map(e=>S(e.path)),[z?.favorites]),[Qe,$e]=(0,Y.useState)(0),[B,tt]=(0,Y.useState)(()=>Qr()),[nt,it]=(0,Y.useState)(0),[ot,st]=(0,Y.useState)(0),[ct,ut]=(0,Y.useState)(0),[ft,pt]=(0,Y.useState)(!0),[mt,vt]=(0,Y.useState)(()=>{let e=pi(`yafm.preview.width`,320);return e>=220?e:320}),[yt,xt]=(0,Y.useState)(null),[V,St]=(0,Y.useState)(null),[Ct,Dt]=(0,Y.useState)({kind:null,info:null}),[kt,jt]=(0,Y.useState)(`primary`),[Mt,Nt]=(0,Y.useState)(null),[Pt,Ft]=(0,Y.useState)(null),[It,Lt]=(0,Y.useState)(null),[Rt,Vt]=(0,Y.useState)(null),[Ht,Ut]=(0,Y.useState)(null),[Wt,Gt]=(0,Y.useState)(null),[Kt,Jt]=(0,Y.useState)({primary:0,secondary:0}),[Yt,Zt]=(0,Y.useState)({primary:null,secondary:null}),[Qt,$t]=(0,Y.useState)(null),[en,nn]=(0,Y.useState)([]),[rn,an]=(0,Y.useState)({}),[cn,un]=(0,Y.useState)(!1),[fn,pn]=(0,Y.useState)(null),hn=(0,Y.useRef)(null),[xn,Cn]=(0,Y.useState)(null),[wn,En]=(0,Y.useState)(null),jn=(0,Y.useRef)([]),Pn=(0,Y.useRef)([]),[Ln,zn]=(0,Y.useState)([]),[Wn,Gn]=(0,Y.useState)([]),[Jn,Yn]=(0,Y.useState)(!1),[Zn,ir]=(0,Y.useState)(yv),[ar,or]=(0,Y.useState)(xv),[cr,G]=(0,Y.useState)(Cv),[ur,dr]=(0,Y.useState)(Tv),[pr,mr]=(0,Y.useState)(Dv),hr=(0,Y.useCallback)(e=>{ir(e),bv(e)},[]),gr=(0,Y.useCallback)(e=>{or(e),Sv(e)},[]),_r=(0,Y.useCallback)(e=>{e.mode&&(G(e.mode),wv(e.mode)),e.gridSize!==void 0&&(dr(e.gridSize),Ev(e.gridSize)),e.iconSize!==void 0&&(mr(e.iconSize),Ov(e.iconSize))},[]),yr=(0,Y.useMemo)(()=>Jn?new Set(Wn.map(e=>e.path)):new Set,[Wn,Jn]),[br,xr]=(0,Y.useState)(!1),[Sr,wr]=(0,Y.useState)([]),[Tr,jr]=(0,Y.useState)(null),Fr=(0,Y.useRef)(0),[Ir,Lr]=(0,Y.useState)(()=>{let e=_i(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?Cy({x:e.x,y:e.y}):Cy({x:Math.max(20,window.innerWidth-340),y:110})}),Rr=(0,Y.useCallback)(()=>{Lr(e=>Cy(e)),xr(!0)},[]),K=t.find(e=>e.id===i)??t[0],q=by(K),Vr=yy(K),Wr=xy(K),Kr=q===`files`?K.listing?.parent??k(Wr):null,qr=K.splitWith?t.find(e=>e.id===K.splitWith):void 0,Jr=q===`files`&&qr!==void 0,Yr=T||D,ni=qr?xy(qr):``,ri=qr?qr.listing?.parent??k(ni):null,ai=Jr&&qr&&kt===`secondary`?qr:K,oi=z?.defaultView??Rn(),si=wy(ai,oi);(0,Y.useEffect)(()=>{Ae(z?.accentColor,z?.secondaryColor,Xe)},[z?.accentColor,z?.secondaryColor,Xe]),(0,Y.useEffect)(()=>{dv(z?.fonts)},[z?.fonts]),(0,Y.useEffect)(()=>{ye(z?.timeFormat,z?.timeFormatPattern),Ge(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),(0,Y.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),(0,Y.useEffect)(()=>(qn(e=>new Promise(t=>{jr({id:++Fr.current,prompt:e,resolve:t})})),()=>qn(null)),[]),(0,Y.useEffect)(()=>{jt(`primary`)},[i]),(0,Y.useEffect)(()=>{Me(vi),Fe(0),Le(0)},[q]),(0,Y.useEffect)(()=>{Fe(0)},[I.query,I.matchCase,I.regex]),(0,Y.useEffect)(()=>{Fe(e=>Ie===0?0:Math.min(e,Ie-1))},[Ie]);let li=si.columns.includes(`linkCount`),ui=(0,Y.useMemo)(()=>{let e={},t=Xr(z),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[S(e)]=t;for(let t of oe)e[S(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=S(t),i=oe.find(e=>S(e.path)===r);e[r]={name:n[r]??i?.name??(ae(t)||t),path:t,kind:`folder`,icon:i?.icon??z?.placeIcons?.[t]??null}}return e},[oe,z]),fi=Dd(),hi=(0,Y.useMemo)(()=>({places:ui,useIcons:z?.systemIcons===!1}),[ui,z?.systemIcons]),yi=z?.defaultView?.showImages??Rn().showImages,bi=z?.defaultView?.imageStripHeight??Rn().imageStripHeight,xi=q===`home`?(0,$.jsx)(At,{size:13}):q===`settings`?(0,$.jsx)(bt,{size:13}):q===`recycle`?(0,$.jsx)(at,{size:13}):q===`gallery`?(0,$.jsx)(wt,{size:13}):q===`history`?(0,$.jsx)(zt,{size:13}):void 0,Si=P.open&&P.query.length>0,Ci=(0,Y.useDeferredValue)(P),wi=(0,Y.useMemo)(()=>Si&&ai.listing?ai.listing.entries.filter(e=>mi(e.isDirectory?da(hi,e.fullPath,e.name):e.name,Ci)).map(e=>e.fullPath):[],[Si,Ci,ai.listing,hi]);(0,Y.useEffect)(()=>{Ce(0)},[P.query,P.matchCase,P.regex,ai.listing?.path]);let Ti=wi.length===0?-1:Math.min(Se,wi.length-1);(0,Y.useEffect)(()=>{s(e=>e.has(i)?e:new Set([i]))},[i]);let Di=(0,Y.useRef)(null),Oi=(0,Y.useRef)(ai.id);Oi.current=ai.id;let ki=ai.id,Ai=yy(ai);(0,Y.useEffect)(()=>{let e=Di.current;if(!e)return;let t=t=>Bv(e,t.target,Oi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let ji=(0,Y.useRef)(null);(0,Y.useEffect)(()=>{let e=ji.current;ji.current={id:ki,location:Ai},e&&e.id===ki&&e.location!==Ai&&Vv(ki)},[ki,Ai]),(0,Y.useEffect)(()=>{let e=Di.current;if(e)return Hv(e,ki)},[ki,Ai]);let Mi=(0,Y.useCallback)(()=>{F(e=>({...e,open:!1,query:``})),Ce(0)},[]),Ni=(0,Y.useCallback)(()=>{F(e=>({...e,open:!0})),Te(e=>e+1)},[]),Pi=(0,Y.useCallback)(()=>{Me(e=>({...e,open:!0})),Pe(e=>e+1)},[]),Li=(0,Y.useCallback)(()=>{Me(vi),Fe(0),Le(0)},[]),Ri=(0,Y.useCallback)(e=>{Fe(t=>Ie===0?0:(Math.min(t,Ie-1)+e+Ie)%Ie)},[Ie]),zi=(0,Y.useCallback)(e=>{F(t=>({...t,open:!0,query:t.open?t.query+e:e})),Te(e=>e+1)},[]),Bi=(0,Y.useCallback)(e=>{Ce(t=>wi.length===0?0:(Math.min(t,wi.length-1)+e+wi.length)%wi.length)},[wi.length]),X=(0,Y.useRef)({tabs:t,activeId:i,activePane:kt});X.current={tabs:t,activeId:i,activePane:kt};let Vi=(0,Y.useRef)(z);Vi.current=z;let Ui=(0,Y.useRef)(!1),Wi=(0,Y.useRef)([]),Z=(0,Y.useCallback)((e,t)=>{n(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Gi=(0,Y.useRef)(new Map),Ki=(0,Y.useCallback)(e=>{let t=(Gi.current.get(e)??0)+1;return Gi.current.set(e,t),()=>Gi.current.get(e)===t},[]),qi=(0,Y.useRef)(new Map),Ji=(0,Y.useRef)(new Map),Yi=(0,Y.useRef)(new Map),Xi=(0,Y.useCallback)((e,t)=>{let n=Yi.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Zi=(0,Y.useCallback)(e=>{let t=qi.current.get(e.path),n=Ji.current.get(e.path),r=Xi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Xi]),Qi=(0,Y.useCallback)((e,t)=>{W.available&&t&&e===Sy(X.current)&&W.send({type:`fs.focus`,payload:{path:t}})},[]),$i=(0,Y.useCallback)(async(e,t,n)=>{if(!(t&&de(t)))try{let r=(await Kn(t,li)).listing;if(!n()||!r)return;Z(e,e=>e.loading?{listing:Zi({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[li,Z,Zi]),Q=(0,Y.useCallback)(async(e,t,n=!1)=>{let r=Ki(e);Mi(),Qi(e,t);let i=!n||!X.current.tabs.find(t=>t.id===e)?.listing,a=!n&&t!==void 0;Z(e,e=>{if(!a)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&m(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{i&&$i(e,t,r);let o=t&&de(t)?await ci(t,n?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await In(t,!0,li,Be.current,t?Dy(t):void 0,e,n);if(!r())return;if(o.unchanged){Z(e,()=>({loading:!1}));return}Z(e,e=>({listing:Zi(o),view:o.view??null,loading:!1,fresh:!1,history:a?e.history.map((t,n)=>n===e.index?o.path:t):e.history,index:e.index})),!n&&!de(o.path)&&tr(o.path).then(()=>$e(e=>e+1))}catch(i){if(!r())return;let a=X.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?xy(a):``,s=k(o),c=se(i);if(o&&$n(c)){let i=Ue(o),a=await Ea(i,!!Hn(i));if(a){Fn(i,a),r()&&Q(e,t,n);return}}Z(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...n?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Ki,li,Z,Qi,Mi,$i,Zi]),sa=(0,Y.useRef)(new Set),la=(0,Y.useRef)(new Set),fa=(0,Y.useCallback)((e,t,n)=>la.current.has(e)?Ii(t,n):t,[]),pa=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||by(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||ma.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(sa.current.add(i))try{let i=await An(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);Z(e,a=>{let o=a.listing;if(!o||!m(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...Xi(o.path,i.entries)],c=i.total,l=fa(e,s,wy(t,oi));return c>0&&l.length>=c&&la.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{sa.current.delete(i)}},[Xi,Z,fa,oi]),ma=(0,Y.useRef)(new Set),ha=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&by(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&ma.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await An(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(gy,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(Xi(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;Z(e,r=>{let a=r.listing;return!a||!m(a.path,n.path)||a.entries.length!==n.entries.length?{}:(la.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{ma.current.delete(e)}},[Xi,Z]),ga=(0,Y.useCallback)(async e=>{await ha(e)},[ha]),_a=ai.id,va=by(ai),ya=ai.listing?.entries.length??0,ba=ai.listing?.total??0;(0,Y.useEffect)(()=>{P.open&&P.query.length!==0&&(va!==`files`||ya>=ba||ha(_a))},[P.open,P.query,_a,va,ya,ba,ha]),(0,Y.useEffect)(()=>{if(si.mode!==`grid`||va!==`files`||ya>=ba||ba>_y||de(ai.listing?.path??``))return;let e=window.setTimeout(()=>void ha(_a),300);return()=>window.clearTimeout(e)},[si.mode,_a,va,ya,ba,ha,ai.listing?.path]);let xa=(0,Y.useCallback)((e,t)=>{let n=Pd(t);n&&(Nd(n)?(Mi(),Ki(e),Z(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[Ki,Q,Z,Mi]),Sa=(0,Y.useCallback)(async(e,t,n)=>{if(Mi(),Nd(t)){Ki(e),Z(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Ki(e);Qi(e,t),Z(e,()=>({index:n,listing:null,loading:!0,error:null}));try{de(t)||$i(e,t,r);let n=de(t)?await ci(t):await In(t,!0,li,Be.current,Dy(t),e);if(!r())return;Z(e,()=>({listing:Zi(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=se(i);if($n(a)){let i=Ue(t),a=await Ea(i,!!Hn(i));if(a){Fn(i,a),r()&&Sa(e,t,n);return}}Z(e,()=>({listing:{path:t,parent:k(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:se(i)}))}},[Ki,li,Z,Qi,Mi,$i,Zi]),Ca=(0,Y.useCallback)((e,t=!0,r=!0)=>{let{tabs:i,activeId:o}=X.current,s=(r?i.find(e=>e.id===o&&!e.hidden):void 0)?.group,c={...Ty(e??Md(`home`)),group:s};return n(e=>{if(!s||!e.some(e=>e.group===s))return[...e,c];let t=e.reduce((e,t,n)=>t.group===s?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&a(c.id),e&&!Nd(e)&&Q(c.id,e),c.id},[Q]),Ta=(0,Y.useCallback)(e=>{for(let t of X.current.tabs)by(t)===`files`&&m(xy(t),e)&&Q(t.id,e,!0)},[Q]),Da=(0,Y.useCallback)((e,t)=>{let n=ae(t);for(let r of X.current.tabs)r.listing?.entries.some(t=>m(t.fullPath,e))&&Z(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>m(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[Z]),Oa=(0,Y.useRef)([]);(0,Y.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&w(t)&&e.add(S(Ue(t)))}let n=Oa.current.filter(t=>!e.has(t));Oa.current=[...e],n.length>0&&yn(n)},[t]);let ka=(0,Y.useCallback)((e,t=!1)=>{t?Ca(Md(e)):xa(X.current.activeId,Md(e))},[Ca,xa]),Aa=(0,Y.useCallback)(()=>{let e=hn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),ja=(0,Y.useCallback)(e=>{let{tabs:t,activeId:r}=X.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let o=t.filter(e=>i.has(e.id));if(o.length===0)return;let s=!1;for(let e of o)e.hidden||(s=!0,Pn.current.push(yy(e)),Pn.current.length>fy&&Pn.current.shift());s&&zn([...Pn.current]);let c=t.filter(e=>!i.has(e.id));if(c.length===0){let e=Ty();n([e]),a(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);n(c),i.has(r)&&a(c[Math.min(l,c.length-1)].id)},[]),Ma=(0,Y.useCallback)(e=>ja([e]),[ja]),Na=(0,Y.useCallback)(()=>{let e=Pn.current.pop();if(!e)return;zn([...Pn.current]);let t={...Ty(e),fresh:!1};n(e=>[...e,t]),a(t.id),by(t)===`files`&&Q(t.id,xy(t))},[Q]),Pa=(0,Y.useCallback)(e=>{let t=Pn.current,r=t[e];if(!r)return;t.splice(e,1),zn([...t]);let i={...Ty(r),fresh:!1};n(e=>[...e,i]),a(i.id),by(i)===`files`&&Q(i.id,xy(i))},[Q]),Fa=(0,Y.useCallback)(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let r={...Ty(yy(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};n(t=>{let n=t.findIndex(t=>t.id===e);return n<0?[...t,r]:[...t.slice(0,n+1),r,...t.slice(n+1)]}),a(r.id),by(r)===`files`&&Q(r.id,xy(r),!0)},[Q]),Ia=(e,t)=>{if(t.ctrlKey||t.metaKey)s(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),c.current=e;else{if(t.shiftKey&&c.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(c.current),r=t.indexOf(e);if(n>=0&&r>=0){s(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),a(e);return}}s(new Set([e])),c.current=e,a(e)}},La=(0,Y.useCallback)((e,t)=>{n(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Ra=(t,n)=>{let r={id:hy(),name:t.trim()||e(`group`),color:n??py[l.length%py.length],collapsed:!1};return u(e=>[...e,r]),r},za=(e,t)=>{n(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Ba=(e,t)=>u(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Va=(e,t)=>u(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Ha=e=>{u(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Wa=e=>{u(t=>t.filter(t=>t.id!==e)),n(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Ga=e=>{let t=X.current.tabs.filter(t=>t.group===e);u(t=>t.filter(t=>t.id!==e)),t.length>0&&ja(t.map(e=>e.id))},Ka=e=>{let t=l.find(t=>t.id===e);if(!t)return;let r=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(r.length===0)return;let i={id:hy(),name:t.name,color:t.color,collapsed:!1},o=r.map(e=>({...Ty(yy(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));u(e=>[...e,i]),n(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...o),r}),a(o[0].id);for(let e of o)by(e)===`files`&&Q(e.id,xy(e),!0)},qa=e=>{let t=l.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(f(e=>[...e,{name:t.name,color:t.color,tabs:n.map(yy)}]),u(t=>t.filter(t=>t.id!==e)),ja(n.map(e=>e.id)))},Ja=e=>{let t=d[e];if(!t)return;let r={id:hy(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...Ty(e),fresh:!1,group:r.id}));if(i.length!==0){u(e=>[...e,r]),n(e=>[...e,...i]),f(t=>t.filter((t,n)=>n!==e)),a(i[0].id);for(let e of i){if(by(e)!==`files`)continue;let t=xy(e);Q(e.id,t,!0),Nd(t)||tr(t).then(()=>$e(e=>e+1))}}},Ya=(e,t)=>{if(!d[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(yy);r.length!==0&&(f(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),ja(t))},Xa=e=>{let t={...Ty(),group:e};n(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),u(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),a(t.id)},Za=(e,t,r=!1)=>{n(n=>{let i=n.filter(t=>t.group===e),a=n.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return n;let o=n.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return n;let c=r?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Qa=e=>{n(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},eo=e=>{n(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},to=(e,t)=>{let n=_;v(null),n&&(n.kind===`rename-group`?Ba(n.group,e):za(n.tabs,Ra(e,t).id))},no=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>o.has(e.id)).map(e=>e.id),s=a.includes(n)&&a.length>1?a:[n],c=s.length>1,u=s.every(e=>r.find(t=>t.id===e)?.pinned),f=s.filter(e=>r.find(t=>t.id===e)?.group),p=[{label:e(`new_group`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>v({kind:`new-group`,tabs:s})},...l.map(e=>({label:e.name,icon:(0,$.jsx)(Py,{style:{background:e.color}}),checked:s.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>za(s,e.id)}))];f.length>0&&p.push({label:e(`remove_from_group`),icon:(0,$.jsx)(et,{size:14}),separatorBefore:!0,onSelect:()=>za(s,null)}),d.forEach((t,n)=>{p.push({label:`${t.name} (${t.tabs.length})`,icon:(0,$.jsx)(Fy,{$color:t.color}),onSelect:()=>Ya(n,s),...n===0?{group:e(`saved_groups`)}:{}})});let m=[];return c||m.push({label:e(`duplicate`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>Fa(i.id)}),m.push({label:c?`${e(u?`unpin_tabs`:`pin_tabs`)} (${s.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,$.jsx)(Et,{size:14}),onSelect:()=>La(s,!u)}),m.push({label:e(`group`),icon:(0,$.jsx)(qt,{size:16}),children:p,onSelect:()=>void 0}),m.push({label:c?`${e(`close_tabs`)} (${s.length})`:e(`close_tab`),icon:(0,$.jsx)(et,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of s)Ma(e)}}),m},ro=(e,t,n)=>{o.has(e)||(s(new Set([e])),c.current=e),h({x:t,y:n,tab:e})},io=t=>{let n=l.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>Xa(n.id)},{label:e(`duplicate_group`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>Ka(n.id)},{label:e(`save_group`),icon:(0,$.jsx)(sn,{size:14}),onSelect:()=>qa(n.id)},{label:e(`rename_group`),icon:(0,$.jsx)(ln,{size:14}),separatorBefore:!0,onSelect:()=>v({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,$.jsx)(lt,{size:12}),onSelect:()=>Ha(n.id)},{label:e(`color`),icon:(0,$.jsx)(U,{size:16}),children:py.map((t,r)=>({label:e(my[r]),icon:(0,$.jsx)(Py,{style:{background:t}}),checked:n.color===t,onSelect:()=>Va(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,$.jsx)(et,{size:14}),separatorBefore:!0,onSelect:()=>Wa(n.id)},{label:e(`delete_group`),icon:(0,$.jsx)(at,{size:14}),danger:!0,onSelect:()=>Ga(n.id)}]:[]},ao=(0,Y.useCallback)((e,t=!1)=>{t?Ca(e):xa(Sy(X.current),e??Md(`home`))},[xa,Ca]),oo=(0,Y.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;a(r[i].id)},[]),so=(0,Y.useCallback)((e,t)=>{X.current.tabs.find(t=>t.id===e)?.splitWith===t&&(n(e=>e.filter(e=>e.id!==t)),Z(e,()=>({splitWith:void 0})),jt(`primary`))},[Z]),co=(0,Y.useCallback)(()=>{re.current!==null&&window.clearTimeout(re.current),re.current=null,ie.current=null,O(!1)},[]),lo=(0,Y.useCallback)(()=>{let e=ie.current;co(),e&&so(e.hostId,e.paneId)},[co,so]);(0,Y.useEffect)(()=>()=>{re.current!==null&&window.clearTimeout(re.current),re.current=null,ie.current=null},[]),(0,Y.useEffect)(()=>{if(!T)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>ee(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[T]);let uo=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,r=e.find(e=>e.id===t);if(!r||by(r)!==`files`)return;if(ie.current?.hostId===t){co(),ee(!0);return}ie.current&&lo();let i=r.splitWith?e.find(e=>e.id===r.splitWith):void 0;if(i){if(Ot()){so(t,i.id);return}ie.current={hostId:t,paneId:i.id},O(!0),re.current=window.setTimeout(()=>{re.current=null,ie.current=null,so(t,i.id),O(!1)},200);return}let a=xy(r),o={...Ty(a),hidden:!0};O(!1),ee(!Ot()),n(e=>[...e,o]),Z(t,()=>({splitWith:o.id})),Q(o.id,a),jt(`primary`)},[co,lo,Q,Z,so]),fo=(0,Y.useCallback)(e=>{vt(e),gi(`yafm.preview.width`,e)},[]),po=(0,Y.useCallback)((e,t,n)=>Dt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),mo=(0,Y.useCallback)((e,t)=>po(`gallery`,e,t),[po]),go=(0,Y.useCallback)((e,t)=>po(`recycle`,e,t),[po]),_o=(0,Y.useCallback)(e=>En({tabId:i,kind:q,text:e}),[i,q]),vo=Jr?kt===`secondary`?V??yt:yt??V:yt,yo=Jr&&kt===`secondary`?Kt.secondary:Kt.primary,bo=q===`files`?vo:Ct.kind===q?Ct.info:null,xo=q===`files`?yo>1?r(e,yo,`k_1_item_selected`,`count_items_selected`):void 0:Ct.kind===q?Ct.note:void 0,So=(0,Y.useMemo)(()=>q===`files`&&K.listing?Oy(e,K.listing):wn?.tabId===i&&wn.kind===q?wn.text:``,[q,K.listing,i,e,wn]),Co=q===`files`?K.listing?.git??null:null,wo=(0,Y.useRef)(null),To=e=>{e.preventDefault();let t=wo.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);ne(!0);let r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);C(r),gi(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),ne(!1)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},Eo=(e,t,n)=>{t&&Nt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Do=(0,Y.useCallback)((e,t)=>{Jt(n=>n[e]===t?n:{...n,[e]:t})},[]),Oo=(0,Y.useCallback)(e=>Do(`primary`,e),[Do]),ko=(0,Y.useCallback)(e=>Do(`secondary`,e),[Do]);(0,Y.useEffect)(()=>{q!==`files`&&Jt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[q]);let Ao=(e,t)=>{Kt[e]!==0&&Zt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},jo=async(e,t=!1)=>{let n=Mt;if(Nt(null),!n)return;let r=e===null?await Cr(n.directory,t):await Or(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Mi(),$t(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Mo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===Sy(X.current));t&&t.index>0&&Sa(t.id,t.history[t.index-1],t.index-1)},[Sa]),No=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===Sy(X.current));t&&t.index<t.history.length-1&&Sa(t.id,t.history[t.index+1],t.index+1)},[Sa]),Po=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===Sy(X.current));t&&by(t)===`files`&&t.listing?.parent&&ao(t.listing.parent)},[ao]),Fo=(0,Y.useRef)(null),Io=(0,Y.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),Lo=(0,Y.useCallback)(e=>{e.length!==0&&(wr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Rr())},[Rr]),Ro=(0,Y.useCallback)(async e=>{let t=await Dr(e);t.length!==0&&Lo(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Lo]),zo=(0,Y.useCallback)(e=>{let t=new Set(e);wr(e=>e.filter(e=>!t.has(e.path)))},[]),Bo=(0,Y.useCallback)(async e=>{let t=Vi.current;if(!t)return;let n=await Dr(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>S(e.path))),i=n.filter(e=>!r.has(S(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Ye(a),await Dn(a),it(e=>e+1)},[]),Ho=(0,Y.useCallback)(async e=>{let t=Vi.current;if(!t)return;let n=new Set(e.map(S)),r=(t.favorites??[]).filter(e=>!n.has(S(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Ye(i),await Dn(i),it(e=>e+1)},[]),Uo=(0,Y.useCallback)(()=>wr([]),[]),Wo=(0,Y.useRef)(-1),Go=(0,Y.useCallback)(e=>{Gn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Yn(e.move),e.entries.length>0&&Rr()},[Rr]),Ko=(0,Y.useCallback)(async()=>{if(W.available)try{let e=await Nr();Wo.current=e.sequence,Go(e)}catch{}},[Go]),qo=(0,Y.useCallback)(async e=>{e.length!==0&&await Mr(e,!1)&&await Ko()},[Ko]),Jo=(0,Y.useRef)(Sr);Jo.current=Sr;let Yo=(0,Y.useRef)(br);Yo.current=br;let Xo=(0,Y.useRef)(!1);(0,Y.useEffect)(()=>{let e=z?.trayAutoShow??bn().trayAutoShow,t=t=>{e&&mc(t)&&(Yo.current||(Xo.current=!0),Rr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Xo.current&&window.setTimeout(()=>{Xo.current&&Jo.current.length===0&&xr(!1),Xo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Rr,z?.trayAutoShow]),(0,Y.useEffect)(()=>{let e=()=>Lr(e=>Cy(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Zo=(0,Y.useCallback)(async()=>{let e=Jo.current;if(e.length>0){let t=await Dr(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));wr(e=>e.filter(e=>n.has(e.path)))}await Ko()},[Ko]),Qo=(0,Y.useCallback)(()=>{Zo(),ut(e=>e+1),Io()},[Zo,Io]),$o=(0,Y.useCallback)(e=>{let t=Cy(e);Lr(t),di(`yafm.tray.position`,t)},[]),es=(0,Y.useCallback)(()=>{Xo.current=!1,br?xr(!1):Rr()},[Rr,br]),ts=(0,Y.useCallback)(async(t,n,r)=>{let i=await sr(t,n,r);if(i.cancelled)return;if(!i.ok){wa(i.error??e(`the_files_could_not_be_transferred`));return}r&&zo(t),ut(e=>e+1),Io(),Ko();let{tabs:a,activeId:o,activePane:s}=X.current,c=a.find(e=>e.id===Sy({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&m(xy(c),n)&&(je.current+=1,ke({directory:n,paths:i.created,token:je.current}))},[Io,Ko,zo]);(0,Y.useEffect)(()=>{if(!W.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await ea(),t=n&&e.some(e=>{let t=jn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});jn.current=e,nn(e),t&&un(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),W.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let ns=(0,Y.useCallback)(()=>{ta().then(()=>ea().then(e=>{jn.current=e,nn(e)},()=>void 0))},[]),rs=(0,Y.useCallback)(e=>{na(e)},[]);(0,Y.useEffect)(()=>{if(!W.available)return;let e=()=>{aa().then(an,()=>void 0)};return e(),Hi(`fs.busy.changed`,t=>{t?.entries?an(oa(t.entries)):e()})},[]),(0,Y.useEffect)(()=>{if(!W.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Nr();if(!e||t.sequence===Wo.current)return;Wo.current=t.sequence,Go(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Go]);let is=(0,Y.useCallback)(async e=>{let t=e?await fr():await vr();t.ok?(ut(e=>e+1),Io()):t.error&&!t.error.startsWith(`Nothing to`)&&wa(t.error)},[Io]),as=(0,Y.useRef)(li);(0,Y.useEffect)(()=>{as.current!==li&&(as.current=li,Io())},[li,Io]);let os=(0,Y.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||by(r)!==`files`)return;let i=xy(r),a=Vi.current?.defaultView??Rn(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Rn().iconSize,gridSize:r.view?.gridSize||a.gridSize||Rn().gridSize,sort:r.view?.sort??Rn().sort,sortDescending:r.view?.sortDescending??Rn().sortDescending,...t};Z(e,()=>({view:o})),Fo.current!==null&&window.clearTimeout(Fo.current),Fo.current=window.setTimeout(()=>{Fo.current=null,Bn(i,o)},250)},[Z]),ss=(0,Y.useCallback)(e=>{os(Sy(X.current),e)},[os]),cs=(0,Y.useCallback)(e=>{let t=Vi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Rn(),columns:e}};Ye(n),Dn(n)},[]),ls=(0,Y.useCallback)(e=>{let t=Vi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Rn(),showImages:e}};Ye(n),Dn(n)},[]),us=(0,Y.useCallback)(e=>{let t=Vi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Rn(),imageStripHeight:e}};Ye(n),Dn(n)},[]),ds=(0,Y.useCallback)(e=>{let t=Vi.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??Rn(),gridSize:e.gridSize}};Ye(n),Dn(n)},[]),fs=(0,Y.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||by(i)!==`files`||!i.listing)return;let a=xy(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Z(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),_n(a,t,n,r)},[Z]),ps=(0,Y.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=wy(n,Vi.current?.defaultView??Rn());os(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,xy(n),!0)},[os,Q]),ms=(0,Y.useCallback)((e,t,r=!1,i)=>{n(n=>{let a=n.findIndex(t=>t.id===e);if(a<0||e===t)return n;let o=i===void 0?n[a]:{...n[a],group:i??void 0,pinned:!i&&n[a].pinned},s=n.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?n:(s.splice(r?c+1:c,0,o),s)})},[]),hs=(0,Y.useCallback)(()=>{er().then(ce,()=>ce([]))},[]),gs=(0,Y.useCallback)(e=>{f(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Pd).filter(e=>e!==null);if(t.length===0)return!1;let r=new Set(e.pinnedTabs??[]),i=t.map((t,n)=>e.restoreTabs||r.has(n));if(!i.some(Boolean))return!1;let o=t.map((e,t)=>t).filter(e=>i[e]),s=o.map(e=>({...Ty(t[e]),fresh:!1,pinned:r.has(e)})),c=new Map(o.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!s[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)s[n]={...s[n],group:t.id}}}n(s),u(l);let d=Math.min(Math.max(c.get(e.activeTab??0)??0,0),s.length-1),p=s[d].group;if(p&&l.some(e=>e.id===p&&e.collapsed)){let e=s.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(d=e)}a(s[d].id);let m=s[d];return(by(m)===`files`?Q(m.id,xy(m),!0):Promise.resolve()).then(()=>{for(let e of s)e!==m&&by(e)===`files`&&Q(e.id,xy(e),!0)}),!0},[Q]),_s=(0,Y.useCallback)(e=>{let t=Wi.current;if(Wi.current=[],t.length===0)return;let n=t.filter(e=>!uy.has(e));for(let e of t)n.includes(e)||dy(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){xa(r[0].id,n[0]),dy(n[0]);for(let e of n.slice(1))Ca(e,!0,!1),dy(e);return}let i=n.map(e=>{let t=Ca(e,!0,!1);return dy(e),t}).at(-1);i&&setTimeout(()=>a(i),0)},[Ca,xa]),vs=(0,Y.useCallback)(()=>{vn().then(e=>{Ye(e),Ke(e.recentLimit);let t=Gr(e.shortcuts);tt(t),ii(Ur(t,`openInNewTab`)),it(e=>e+1),Ui.current||(Ui.current=!0,_s(gs(e)))},()=>{Ke(10),Ui.current=!0,_s(!1)})},[_s,gs]),ys=(0,Y.useCallback)(()=>{rr().then(He,()=>He([]))},[]),bs=(0,Y.useCallback)(()=>{Un().then(ue,()=>ue([]))},[]),xs=t.filter(e=>!e.hidden),Ss=xs.map(yy),Cs=Math.max(xs.findIndex(e=>e.id===i),0),ws=xs.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Ts=l.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:xs.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Es=JSON.stringify([Ss,Cs,ws,Ts,d]);(0,Y.useEffect)(()=>{if(!z)return;let e=(z.pinnedTabs?.length??0)>0||(z.tabGroups?.length??0)>0||(z.savedTabGroups?.length??0)>0;if(!z.restoreTabs&&!e&&ws.length===0&&Ts.length===0&&d.length===0)return;let t=setTimeout(()=>void Tn(Ss,Cs,ws,Ts,d),700);return()=>clearTimeout(t)},[Es,z?.restoreTabs]),(0,Y.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&by(n)===`files`&&Q(n.id,xy(n),!0),hs(),vs(),bs(),rt().then(pe,()=>pe(null))},[Q,hs,vs,bs]),(0,Y.useEffect)(()=>{if(_t().then(M,()=>M(null)),W.available)return Hi(`update.checked`,()=>{_t().then(M,()=>M(null))})},[]),(0,Y.useEffect)(()=>{if(!W.available)return;let t=Hi(`share.pair.request`,e=>{e.requestId&&e.code&&b({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Hi(`share.pair.code`,t=>{t.code&&wa(e(`pairing_code_code`,{code:t.code}))}),r=Hi(`share.pair.result`,t=>{t.ok===!1&&wa(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,Y.useEffect)(()=>{let e=setInterval(bs,3e4);return()=>clearInterval(e)},[bs]),(0,Y.useEffect)(()=>{q===`home`&&(ys(),bs())},[q,K.id,ys,bs]),(0,Y.useEffect)(()=>{if(W.available)return Hi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;On(t).then(e=>{Object.keys(e).length!==0&&(Ay(Yi.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{if(!W.available)return;let e=W.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>W.send({type:`app.ready`}),200)});return W.send({type:`app.ready`}),e},[]),(0,Y.useEffect)(()=>{if(W.available)return Hi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=X.current,r=e.startup===!0;r&&uy.has(t)?dy(t):r&&!Ui.current?Wi.current.includes(t)||Wi.current.push(t):(r&&n.length===1&&n[0].fresh?xa(n[0].id,t):Nd(t)?xa(Sy(X.current),t):Ca(t,!0,!1),r&&dy(t))})},[xa,Ca]),(0,Y.useEffect)(()=>{if(W.available)return Hi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;kn(t).then(({sizes:e,counts:r})=>{Object.keys(e).length>0&&(ky(qi.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(r).length>0&&(ky(Ji.current,t,r),n(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...r}}}:e):e))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{let e=e=>{if(Zr(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Mo();return}if(e.key===`BrowserForward`){e.preventDefault(),No();return}if(e.key===`Escape`&&P.open){e.preventDefault(),Mi();return}let t=Br(e);if(J(B,`closeTab`,t)&&(e.preventDefault(),Ma(Sy(X.current))),J(B,`newTab`,t)&&(e.preventDefault(),Ca()),J(B,`reopenTab`,t)&&(e.preventDefault(),Na()),J(B,`goBack`,t)&&(e.preventDefault(),Mo()),J(B,`goForward`,t)&&(e.preventDefault(),No()),J(B,`goUp`,t)&&(e.preventDefault(),Po()),J(B,`find`,t)&&(e.preventDefault(),q===`files`?Ni():Pi()),J(B,`location`,t)&&(e.preventDefault(),st(e=>e+1)),J(B,`home`,t)){e.preventDefault();let t=oe.find(e=>e.kind===`home`)?.path;t&&ao(t)}J(B,`iconsView`,t)&&(e.preventDefault(),q===`files`&&ss({mode:`grid`})),J(B,`detailsView`,t)&&(e.preventDefault(),q===`files`&&ss({mode:`list`})),J(B,`nextTab`,t)&&(e.preventDefault(),oo(1)),J(B,`previousTab`,t)&&(e.preventDefault(),oo(-1)),J(B,`hidden`,t)&&(e.preventDefault(),Sn().then(()=>{ut(e=>e+1),Io()})),J(B,`undo`,t)&&(e.preventDefault(),is(!0)),J(B,`redo`,t)&&(e.preventDefault(),is(!1)),J(B,`statusCenter`,t)&&(e.preventDefault(),pn(null),un(e=>!e)),J(B,`historyPanel`,t)&&(e.preventDefault(),un(!1),pn(e=>e===`history`?null:`history`)),J(B,`sharePanel`,t)&&(e.preventDefault(),un(!1),pn(e=>e===`share`?null:`share`)),J(B,`closedTabsPanel`,t)&&(e.preventDefault(),un(!1),pn(e=>e===`closedTabs`?null:`closedTabs`)),J(B,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(un(!1),pn(e=>e===`view`?null:`view`))),J(B,`fileTray`,t)&&(e.preventDefault(),es()),J(B,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&pt(e=>!e)),J(B,`overview`,t)&&(e.preventDefault(),pn(null),un(!1),ka(`home`)),J(B,`recycleBin`,t)&&(e.preventDefault(),pn(null),un(!1),ka(`recycle`)),J(B,`gallery`,t)&&(e.preventDefault(),pn(null),un(!1),ka(`gallery`)),J(B,`settings`,t)&&(e.preventDefault(),pn(null),un(!1),ka(`settings`)),J(B,`sidebar`,t)&&(e.preventDefault(),Aa()),J(B,`splitView`,t)?(e.preventDefault(),uo()):Object.keys(B).some(e=>e!==`openInNewTab`&&J(B,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),zi(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,q,P.open,Ma,Na,Ca,Mo,No,Po,Ni,Pi,Mi,zi,ss,oo,ao,oe,Io,is,uo,ka,Aa,es]),(0,Y.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Mo()):(e.button===4||e.button===9)&&(e.preventDefault(),No())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Mo,No]),(0,Y.useEffect)(()=>{if(W.available)return Hi(`app.navigation`,e=>{switch(e?.direction){case`back`:Mo();break;case`forward`:No()}})},[Mo,No]);let Ds=(0,Y.useMemo)(()=>{let e=new Set;for(let n of t){if(by(n)!==`files`)continue;let t=xy(n);if(t&&!de(t)){if(w(t)){let n=k(Ue(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Os=Ds.join(`\0`);(0,Y.useEffect)(()=>{if(!W.available)return;let e=()=>W.send({type:`fs.watch`,payload:{paths:Ds,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[Os,i]);let ks=by(ai)===`files`?xy(ai):``;(0,Y.useEffect)(()=>{W.available&&W.send({type:`fs.focus`,payload:{path:ks||null}})},[ks]);let As=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||by(n)!==`files`||n.loading)return;let r=xy(n);r&&Q(n.id,r,!0)},[Q]),js=(0,Y.useRef)(new Map),Ms=(0,Y.useRef)(i);(0,Y.useEffect)(()=>{if(Ms.current===i)return;Ms.current=i;let e=Date.now();e-(js.current.get(i)??0)<1e3||(js.current.set(i,e),As())},[i,As]),(0,Y.useEffect)(()=>{if(!W.available)return;let e=()=>{document.visibilityState===`visible`&&As()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[As]),(0,Y.useEffect)(()=>{if(!W.available)return;let e=e=>{let{tabs:t,activeId:n}=X.current;for(let r of t){if(by(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=xy(r);t&&de(t)&&Q(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Q]);let Ns=(0,Y.useCallback)((e,t)=>{let n=!0;for(let r of X.current.tabs){let i=r.listing;if(by(r)!==`files`||!i||!m(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>m(t.fullPath,e.path)))){n=!1;continue}let a=wy(r,oi);Z(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>m(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(Fi(i,l,a),0,l),(n.total??0)>i.length&&la.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[Z,oi]);(0,Y.useEffect)(()=>{if(W.available)return Hi(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&Ns(t,e.entries))return;let n=X.current.tabs.filter(e=>by(e)===`files`&&m(xy(e),t)),r=X.current.tabs.filter(e=>{let n=xy(e);return by(e)===`files`&&n.length>0&&w(n)&&m(Ue(n),t)});if(n.length!==0||r.length!==0){Qn(t);for(let e of r){let n=X.current.tabs.find(t=>t.id===e.id),r=n?xy(n):``;n&&by(n)===`files`&&!n.loading&&w(r)&&m(Ue(r),t)&&Q(e.id,r,!0)}n.length!==0&&In(t,!0,li,0,void 0,void 0,!0).then(e=>{let t=t=>Zi({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),r=(n,i)=>{window.setTimeout(()=>{let a=X.current.tabs.find(e=>e.id===n);a&&by(a)===`files`&&m(xy(a),e.path)&&(a.loading?i>1&&r(n,i-1):Z(n,()=>({listing:t(a.listing??void 0)})))},300)};for(let i of n){let n=X.current.tabs.find(e=>e.id===i.id);n&&by(n)===`files`&&m(xy(n),e.path)&&(n.loading?r(i.id,10):Z(i.id,()=>({listing:t(n.listing??void 0)})))}},()=>void 0)}})},[li,Q,Z,Ns,Zi]);let Ps=K.index>0,Fs=K.index<K.history.length-1,Is=(e,t)=>{let n=wy(e,oi),r=e.listing?.path??e.history[e.index]??``,i=w(r),a=i&&g(r);return(0,$.jsx)(Kc,{platform:fe?.platform,busyPaths:rn,confirmDelete:z?.confirmDelete??bn().confirmDelete,cutPaths:yr,previewVideoAudio:z?.previewVideoAudio??bn().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??bn().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?xt:St,onActivate:()=>jt(t?`primary`:`secondary`),enableShortcuts:!Jr||(t?kt===`primary`:kt===`secondary`),error:e.error,find:e.id===ai.id?{...P,currentPath:Ti<0?null:wi[Ti]}:void 0,selectMatchesToken:e.id===ai.id?Ee:0,selectRequest:e.id===ai.id?Oe:null,imageStripHeight:bi,listing:e.listing,loading:e.loading,onImageStripHeight:us,readOnly:i&&!a||de(e.listing?.path??``),onOpen:(t,n)=>{n?Ca(t):Q(e.id,t)},onOpenFile:(t,n)=>{de(t)?ti(t).catch(e=>void wa(se(e))):E(t)?z?.archiveHandler??bn().archiveHandler?n?Ca(t):Q(e.id,t):nr(t):w(t)?(async()=>{let e=await Mn(t,Be.current,Dy(t));if(!e.path&&$n(e.error)){let n=Ue(t),r=Hn(n);r&&Nn(n);let i=await Ea(n,!!r);i&&(Fn(n,i),e=await Mn(t,Be.current,i))}e.path?nr(e.path):e.error&&wa(e.error)})():nr(t)},onRefresh:()=>{let t=e.listing?.path;t&&Ta(t)},onLoadMore:()=>void pa(e.id),onLoadRest:()=>void ha(e.id),onEnsureComplete:()=>void ga(e.id),onRename:Da,onSelectionCountChange:t?Oo:ko,onSetTags:(t,n,r)=>fs(e.id,t,n,r),selectionMenuRequest:t?Yt.primary:Yt.secondary,onSort:t=>ps(e.id,t),onPaste:Qo,onClipboardChanged:()=>void Ko(),onTransfer:ts,onAddToTray:e=>void Ro(e),onAddFavorite:e=>void Bo(e),onRemoveFavorite:e=>void Ho(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void Ws(e,t),onOpenAsArchive:e=>void qs(e),onAddToStartMenu:(e,t,n)=>void Ks(e,t,n),openOnSingleClick:z?.openOnSingleClick??bn().openOnSingleClick,pendingRename:Qt&&t===(kt===`primary`)&&m(Qt.directory,e.listing?.path??``)?Qt.path:null,pendingRenameToken:Qt?.token??0,refreshToken:ct,shortcuts:B,showCheckboxes:z?.showCheckboxes??bn().showCheckboxes,showImages:yi,view:n})},Ls=P.open&&(0,$.jsx)(wm,{current:Ti,focusToken:we,matchCase:P.matchCase,mode:P.mode,onClose:Mi,onMatchCase:()=>F(e=>({...e,matchCase:!e.matchCase})),onMode:()=>F(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Bi(1),onPrevious:()=>Bi(-1),onQuery:e=>F(t=>({...t,query:e})),onRegex:()=>F(e=>({...e,regex:!e.regex})),query:P.query,regex:P.regex,total:wi.length,onSelectMatches:wi.length>0?()=>De(e=>e+1):void 0}),Rs=q===`files`&&w(Wr),zs=Rs&&g(Wr),Bs=Rs&&K.listing?.archiveEncrypted===!0,Vs=async(e,t,n)=>{let r=Ue(e),i=await Xn(r,t,Be.current,Dy(r),n.deleteAfter,n);if(!i.ok&&$n(i.error)){let e=Hn(r);e&&Nn(r);let a=await Ea(r,!!e);a&&(Fn(r,a),i=await Xn(r,t,Be.current,a,n.deleteAfter,n))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},Hs=async(e,t)=>{let n=k(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t=m(e,Wr)?K.listing?.entries??[]:(await In(e,!1,!1,Be.current,Dy(e))).entries;r=!(t.length===1&&t[0].isDirectory)}let i=n.includes(`\\`)?`\\`:`/`;return r?`${n.replace(/[\\/]+$/,``)}${i}${Ey(e)}`:n},Us=async(t,n)=>{let r=[],i=[];for(let{archive:e,target:a}of t){let o=await Vs(e,a,n);i.push(...o.nested),o.error!==null&&r.push(o.error.length>0&&t.length>1?`${ae(e)}: ${o.error}`:o.error)}gn();for(let e of new Set([...t.map(e=>e.target),Wr]))Ta(e);let a=[];if(r.length>0&&a.push(`${e(`could_not_extract_the_archive`)}\n${r.join(`
`)}`),i.length>0&&a.push(`${e(`some_inner_archives_were_not_extracted`)}\n${i.join(`
`)}`),a.length>0&&wa(a.join(`

`)),r.length>0)return;let o=n.deleteAfter&&w(Wr)?t.find(e=>m(Ue(Wr),e.archive)):void 0;if(o){let e=k(o.archive)??Wr;Z(K.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Q(K.id,e,!0)}},Ws=async(e,t)=>{let n=e.map(Ue),r={deleteAfter:t.deleteAfter??!1,inPlace:t.inPlace??!1,nested:t.nested};if(t.base===`choose`){let t=n[0]?await Hs(n[0],`here`):null;if(!t)return;Lt({paths:e,destination:t,count:n.length,deleteAfter:r.deleteAfter,inPlace:r.inPlace,nested:r.nested??z?.extractNestedArchives??!1});return}let i=[];for(let e of n){let n=await Hs(e,t.base);n&&i.push({archive:e,target:n})}await Us(i,r)},Gs=async(e,t)=>{await Ws([e],t)},Ks=async(t,n,r)=>{let i=await Pr(t,n,r);i.ok?r&&!i.pinned&&wa(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):wa(i.error??e(`could_not_add_the_shortcut`))},qs=async t=>{await Vn(t)?(le(t),Q(K.id,t)):wa(e(`this_file_could_not_be_opened_as_an_archive`))},Js=async e=>{Rs&&await Gs(Wr,e)},Ys=async()=>{Rs&&await Gs(Wr,{base:`choose`})},Xs=e=>{let t=Number(e);ze(t),Be.current=t,Rs&&Q(K.id,Wr,!0)},Zs=q===`home`&&!!z?.overviewBanner,Qs=(0,$.jsxs)(Ry,{children:[(0,$.jsx)(By,{"data-shortcut":Hr(B.goBack),disabled:!Ps,onClick:e=>{K.index>0&&$r(e)?Ca(K.history[K.index-1]):Mo()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(mn,{})}),(0,$.jsx)(By,{"data-shortcut":Hr(B.goForward),disabled:!Fs,onClick:e=>{K.index<K.history.length-1&&$r(e)?Ca(K.history[K.index+1]):No()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Tt,{})}),(0,$.jsx)(By,{"data-shortcut":Hr(B.goUp),disabled:q!==`files`||!Kr,onClick:e=>{Kr&&($r(e)?Ca(Kr):ao(Kr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(dn,{})}),(0,$.jsx)(jm,{focusToken:ot,icon:xi,label:q===`files`?void 0:e(Od[q]),onContextMenu:q===`files`?(e,t,n)=>Ut({x:t,y:n,path:e}):void 0,onNavigate:ao,path:q===`files`?Wr:Vr}),q===`files`&&(!Rs||zs)&&(0,$.jsx)(By,{onClick:e=>Eo(e,Wr,()=>void Q(K.id,Wr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(ht,{})}),(0,$.jsx)(By,{"data-shortcut":Hr(B.find),onClick:()=>q===`files`?Ni():Pi(),title:e(`search`),type:`button`,children:(0,$.jsx)(gt,{})}),q===`files`&&Kt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Zv,{}),(0,$.jsx)(By,{onClick:e=>Ao(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(on,{})})]}),(0,$.jsx)(`span`,{ref:Cn,style:{display:`contents`}}),Rs&&(0,$.jsxs)(Vy,{children:[(0,$.jsx)(Zv,{}),Bs&&(0,$.jsxs)(Hy,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Bt,{size:12}),e(`encrypted`)]}),(0,$.jsx)(By,{onClick:()=>void Ys(),onContextMenu:e=>{e.preventDefault(),Ft({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,$.jsx)(sn,{})}),(0,$.jsx)(A,{icon:(0,$.jsx)(qe,{size:15}),onChange:Xs,options:vy.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(vy.find(e=>e.value===String(Re))?.label??`auto`)}`,value:String(Re)})]})]}),$s=I.open?{...I,index:R}:null,ec=t=>{let n=Nd(t);return n?e(Od[n]):L(t,fi)??da(hi,t,Id(t)||e(`files`))},tc=(0,Y.useMemo)(()=>({columns:Zn,gridSize:ur,iconSize:pr,mode:cr,sort:`name`,sortDescending:!1}),[Zn,ur,pr,cr]),nc=(0,Y.useMemo)(()=>({...si,columns:[],mode:`grid`}),[si]),rc=(0,Y.useMemo)(()=>q===`recycle`?{columnList:pv,columns:Zn,defaults:Rn(),global:!1,onChange:_r,onColumns:hr,onShowImages:gr,resetSizes:{iconSize:18},resetWidths:!1,showImages:ar,view:tc}:q===`gallery`?{columnsPanel:!1,defaults:Rn(),listIconSize:!1,modeSwitch:!1,onChange:ds,view:nc}:{defaults:Rn(),onChange:ss,onColumns:cs,onShowImages:ls,showImages:yi,view:si},[q,Zn,ar,tc,hr,gr,_r,nc,ds,si,ss,cs,yi,ls]);return(0,$.jsx)(ca,{value:hi,children:(0,$.jsxs)(My,{$rounded:_e,children:[(0,$.jsx)(Zd,{settings:z,theme:Xe}),(0,$.jsx)(k_,{activeId:K.id,closedTabs:Ln,groups:l.map(e=>({...e,count:xs.filter(t=>t.group===e.id).length})),selectedTabs:o,onClose:Ma,onGroupContextMenu:(e,t,n)=>h({x:t,y:n,group:e}),onNewTab:()=>Ca(),onReorder:ms,onReorderGroup:Za,onReorderGroupToEnd:eo,onReorderToEnd:Qa,savedGroups:d.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Ja,onOpenHistory:e=>ka(`history`,e),onRestoreClosed:Pa,onTabContextMenu:ro,onTabSelect:Ia,onToggleGroup:Ha,onTransferToTab:ts,onSelect:a,viewMenu:rc,tasks:en,onClearTasks:ns,onCancelTask:rs,activityOpen:cn,onActivityOpenChange:un,panel:fn,onPanelChange:pn,trayCount:Sr.length+Wn.length,trayVisible:br,onToggleTray:es,split:Jr,canSplit:q===`files`,onToggleSplit:uo,details:ft,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>pt(e=>!e),currentFolder:q===`files`&&!de(Wr)?Wr:``,shortcuts:B,tabs:t.filter(e=>!e.hidden).map(n=>{let r=by(n),i=xy(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?xy(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?ua(hi,i):void 0,archive:r===`files`&&w(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?L(i,fi)??da(hi,i,ae(i)||e(`files`)):e(Od[r]),partner:a?{title:L(o,fi)??da(hi,o,ae(o)||e(`files`)),place:ua(hi,o)}:void 0}})}),(0,$.jsxs)(Ny,{children:[(0,$.jsx)(Km,{activeKind:q,asideRef:hn,currentPath:q===`files`?Vr:``,drives:j,historyVersion:Qe,onNavigate:ao,onOpenView:ka,homePath:oe.find(e=>e.kind===`home`)?.path??``,places:oe,recent:Ve,recentLimit:We,version:nt}),(0,$.jsxs)(Iy,{ref:Di,children:[(0,$.jsxs)(Jy,{children:[(0,$.jsxs)(Yy,{children:[q!==`files`&&(Zs?(0,$.jsx)(zy,{children:Qs}):Qs),(0,$.jsx)(Ly,{children:(0,$.jsxs)(Y.Suspense,{fallback:null,children:[q!==`files`&&I.open&&(0,$.jsx)(wm,{current:R,focusToken:Ne,matchCase:I.matchCase,mode:I.mode,onClose:Li,onMatchCase:()=>Me(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Me(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ri(1),onPrevious:()=>Ri(-1),onQuery:e=>Me(t=>({...t,query:e})),onRegex:()=>Me(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:I.query,regex:I.regex,total:Ie,onSelectMatches:q===`gallery`||q===`recycle`?()=>De(e=>e+1):void 0}),q===`files`?Jr&&qr?(0,$.jsxs)(Wy,{ref:wo,children:[(0,$.jsxs)(Gy,{$eased:!te,style:{flex:Yr?1:x},children:[(0,$.jsxs)(Uy,{$active:kt===`primary`,onPointerDown:()=>jt(`primary`),children:[(0,$.jsx)(By,{"data-shortcut":Hr(B.goBack),disabled:!Ps,onClick:e=>{let t=K.index-1;t<0||($r(e)?Ca(K.history[t]):Sa(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(mn,{})}),(0,$.jsx)(By,{"data-shortcut":Hr(B.goForward),disabled:!Fs,onClick:e=>{let t=K.index+1;t>=K.history.length||($r(e)?Ca(K.history[t]):Sa(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Tt,{})}),(0,$.jsx)(By,{"data-shortcut":Hr(B.goUp),disabled:!Kr,onClick:e=>{Kr&&($r(e)?Ca(Kr):Q(K.id,Kr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(dn,{})}),(0,$.jsx)(jm,{focusToken:kt===`primary`?ot:void 0,onContextMenu:(e,t,n)=>Ut({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Ca(e):void Q(K.id,e),path:Wr}),(0,$.jsx)(By,{onClick:e=>Eo(e,Wr,()=>void Q(K.id,Wr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(ht,{})}),(0,$.jsx)(By,{"data-shortcut":Hr(B.find),onClick:Ni,title:e(`search`),type:`button`,children:(0,$.jsx)(gt,{})}),Kt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Zv,{}),(0,$.jsx)(By,{onClick:e=>Ao(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(on,{})})]})]}),Is(K,!0),kt===`primary`&&Ls]}),(0,$.jsx)(Ky,{$closing:D,onDoubleClick:()=>C(.5),onPointerDown:To,title:e(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Gy,{$eased:!te,$folded:Yr,style:{flex:Yr?0:1-x},children:[(0,$.jsxs)(Uy,{$active:kt===`secondary`,onPointerDown:()=>jt(`secondary`),children:[(0,$.jsx)(By,{"data-shortcut":Hr(B.goBack),disabled:qr.index<=0,onClick:e=>{let t=qr.index-1;t<0||($r(e)?Ca(qr.history[t]):Sa(qr.id,qr.history[t],t))},onContextMenu:e=>{qr.index<=0||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:qr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(mn,{})}),(0,$.jsx)(By,{"data-shortcut":Hr(B.goForward),disabled:qr.index>=qr.history.length-1,onClick:e=>{let t=qr.index+1;t>=qr.history.length||($r(e)?Ca(qr.history[t]):Sa(qr.id,qr.history[t],t))},onContextMenu:e=>{qr.index>=qr.history.length-1||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:qr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Tt,{})}),(0,$.jsx)(By,{"data-shortcut":Hr(B.goUp),disabled:!ri,onClick:e=>{ri&&($r(e)?Ca(ri):Q(qr.id,ri))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(dn,{})}),(0,$.jsx)(jm,{focusToken:kt===`secondary`?ot:void 0,onContextMenu:(e,t,n)=>Ut({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Ca(e):void Q(qr.id,e),path:ni}),(0,$.jsx)(By,{onClick:e=>Eo(e,ni,()=>void Q(qr.id,ni,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(ht,{})}),(0,$.jsx)(By,{"data-shortcut":Hr(B.find),onClick:Ni,title:e(`search`),type:`button`,children:(0,$.jsx)(gt,{})}),Kt.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Zv,{}),(0,$.jsx)(By,{onClick:e=>Ao(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(on,{})})]})]}),Is(qr,!1),kt===`secondary`&&Ls]})]}):(0,$.jsxs)($.Fragment,{children:[Qs,(0,$.jsxs)(qy,{children:[Is(K,!0),Ls]})]}):q===`home`?(0,$.jsx)(iy,{platform:fe?.platform,drives:j,find:$s,historyVersion:Qe,onSearchMatches:Le,homePath:oe.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:bs,onHistoryChanged:()=>$e(e=>e+1),onAddToTray:e=>void Ro(e),onAddFavorite:e=>void Bo(e),onRemoveFavorite:e=>void Ho(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void Ws(e,t),onOpenAsArchive:e=>void qs(e),onAddToStartMenu:(e,t,n)=>void Ks(e,t,n),settingsVersion:nt,theme:Xe,onOpen:ao,onLayoutChanged:vs,onPlacesChanged:ce,onRecentCleared:ys,places:oe,recent:Ve,recentLimit:We,visibilityVersion:ct}):q===`settings`?(0,$.jsx)(ay,{appInfo:fe,find:$s,focusSection:he,onSearchMatches:Le,onSettingsChanged:vs}):q===`gallery`?(0,$.jsx)(oy,{platform:fe?.platform,toolbarSlot:xn,onStatusChange:_o,confirmDelete:z?.confirmDelete??bn().confirmDelete,find:$s,onSearchMatches:Le,openOnSingleClick:z?.openOnSingleClick??bn().openOnSingleClick,onAddToTray:e=>void Ro(e),onAddFavorite:e=>void Bo(e),onRemoveFavorite:e=>void Ho(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void Ws(e,t),onOpenAsArchive:e=>void qs(e),onAddToStartMenu:(e,t,n)=>void Ks(e,t,n),shortcuts:B,showCheckboxes:z?.showCheckboxes??bn().showCheckboxes,selectMatchesToken:Ee,onPreviewChange:mo,view:si}):q===`history`?(0,$.jsx)(cy,{onOpen:(e,t)=>t?Ca(e):ao(e),onStatusChange:_o,toolbarSlot:xn}):(0,$.jsx)(sy,{find:$s,toolbarSlot:xn,columns:Zn,gridSize:ur,iconSize:pr,imageStripHeight:bi,mode:cr,onImageStripHeight:us,onStatusChange:_o,onOpenLocation:ao,onShowDetails:()=>pt(!0),platform:fe?.platform,selectMatchesToken:Ee,showPreview:ar,onPreviewChange:go})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,$.jsx)(Vo,{emptyNote:e(`nothing_selected`),info:bo,onWidth:fo,open:ft,selectionNote:xo,videoAudio:z?.previewVideoAudio??bn().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??bn().previewVideoAutoplay,width:mt})]}),(0,$.jsxs)(eb,{children:[(0,$.jsx)(`span`,{children:So}),fe?(0,$.jsxs)(Xy,{children:[(0,$.jsx)(td,{}),Co&&(0,$.jsx)(mu,{git:Co}),(0,$.jsxs)(`span`,{children:[`v`,fe.version,` · `,fe.platform]}),fe.debug&&(0,$.jsx)($y,{children:`debug`}),me?.available&&(0,$.jsxs)(Zy,{onClick:e=>{ge(`updates`),ka(`settings`,$r(e))},title:e(`version_version_is_available`,{version:me.latest}),type:`button`,children:[(0,$.jsx)(Qy,{}),e(`update_available`)]})]}):(0,$.jsxs)(Xy,{children:[Co&&(0,$.jsx)(mu,{git:Co}),(0,$.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,$.jsx)(bc,{clipboardItems:Wn,clipboardMove:Jn,currentDirectory:q===`files`?Vr:``,items:Sr,onAdd:e=>void Ro(e),onClear:Uo,onClose:()=>xr(!1),onCopyToClipboard:e=>void qo(e),onPosition:$o,onRemove:zo,onTransfer:ts,position:Ir,visible:br}),Mt&&(0,$.jsx)(Ua,{creationOnly:!0,directory:Mt.directory,menu:{x:Mt.x,y:Mt.y,paths:[],background:!0},onClose:()=>Nt(null),onCreateFile:e=>void jo(e),onCreateFolder:e=>void jo(null,e),shortcuts:B}),Ht&&(0,$.jsx)(Ua,{allowCompression:!0,directory:k(Ht.path)??Ht.path,menu:{x:Ht.x,y:Ht.y,paths:[Ht.path]},onAddToTray:e=>void Ro(e),onAddFavorite:e=>void Bo(e),onRemoveFavorite:e=>void Ho(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void Ws(e,t),onOpenAsArchive:e=>void qs(e),onAddToStartMenu:(e,t,n)=>void Ks(e,t,n),onArchiveCreated:e=>{e&&Ta(k(Ht.path)??Ht.path)},onClose:()=>Ut(null),onCompressTo:(e,t)=>Gt({paths:e,name:t}),onCopy:(e,t)=>void Mr(e,t),onDelete:e=>void Ar(e,!1).then(()=>Ta(k(Ht.path)??Ht.path)),onOpen:(e,t)=>t?Ca(e):void Q(K.id,e),onOpenFile:e=>void nr(e),onPaste:e=>void zr(e).then(t=>{t.ok&&Ta(e)}),onRefresh:()=>Ta(Ht.path),shortcuts:B,target:{path:Ht.path,isDirectory:!0}}),Wt&&(0,$.jsx)($a,{initialDirectory:k(Ht?.path??Wr)??Wr,initialName:Wt.name,onCancel:()=>Gt(null),onCompress:async e=>{let t=await kr(Wt.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&wa(t.error),t.ok)}}),Rt&&(0,$.jsx)(Ei,{items:[{label:ec(Rt.tab.history[Rt.tab.index]??``),icon:(0,$.jsx)(Fd,{location:Rt.tab.history[Rt.tab.index]??``}),tooltip:Rt.tab.history[Rt.tab.index]??``,disabled:!0,onSelect:()=>void 0},...Rt.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>Rt.direction===`back`?e<Rt.tab.index:e>Rt.tab.index).sort((e,t)=>Rt.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:ec(e),icon:(0,$.jsx)(Fd,{location:e}),tooltip:e,onSelect:()=>{let n=Rt.tab;Vt(null),Sa(n.id,e,t)}}))],onClose:()=>Vt(null),x:Rt.x,y:Rt.y}),p&&`tab`in p&&(0,$.jsx)(Ei,{items:no(p.tab),onClose:()=>h(null),x:p.x,y:p.y}),p&&`group`in p&&(0,$.jsx)(Ei,{items:io(p.group),onClose:()=>h(null),x:p.x,y:p.y}),_&&(0,$.jsx)(ho,{colors:_.kind===`new-group`?py.map((t,n)=>({value:t,label:e(my[n])})):void 0,confirmLabel:e(`ok`),initial:_.kind===`rename-group`?_.value:e(`group`),initialColor:_.kind===`new-group`?py[l.length%py.length]:void 0,onCancel:()=>v(null),onConfirm:to,title:_.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,$.jsx)(Yv,{}),Pt&&(0,$.jsx)(Ei,{items:[{label:e(`extract_here`),onSelect:()=>void Js({base:`here`})},{label:e(`extract_here_and_free_the_archive_s_space`),onSelect:()=>void Js({base:`here`,deleteAfter:!0,inPlace:!0})},{label:e(`extract_here_and_unpack_the_inner_archives`),onSelect:()=>void Js({base:`here`,nested:!0})},{label:e(`extract_here_free_the_space_and_unpack_the_inner_archives`),onSelect:()=>void Js({base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:e(`extract_to_a_folder_named_after_the_archive`),separatorBefore:!0,onSelect:()=>void Js({base:`named`})},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Js({base:`auto`})},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Js({base:`here`,deleteAfter:!0})},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Js({base:`named`,deleteAfter:!0})},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Js({base:`auto`,deleteAfter:!0})},{label:e(`extract_to`),separatorBefore:!0,onSelect:()=>void Js({base:`choose`})}],onClose:()=>Ft(null),x:Pt.x,y:Pt.y}),It&&(0,$.jsx)(Rd,{count:It.count,destination:It.destination,inPlace:It.inPlace||It.deleteAfter,nested:It.nested,onCancel:()=>Lt(null),onExtract:e=>{let t=It.paths;Lt(null),Us(t.map(t=>({archive:Ue(t),target:e.destination})),{deleteAfter:e.deleteAfter,inPlace:e.inPlace,nested:e.nested})}}),Tr&&(0,$.jsx)(Qd,{action:Tr.prompt.action,delaySeconds:Tr.prompt.delaySeconds,hits:Tr.prompt.hits,onCancel:()=>{Tr.resolve(!1),jr(null)},onConfirm:()=>{Tr.resolve(!0),jr(null)},permanent:Tr.prompt.permanent},Tr.id),(0,$.jsx)(pf,{}),(0,$.jsx)(vm,{}),(0,$.jsx)(_m,{}),ve&&(0,$.jsx)(bf,{request:ve}),be&&(0,$.jsx)(Hp,{conflicts:be.conflicts,move:be.move,defaultAction:z?.conflictDefaultAction??bn().conflictDefaultAction,remember:z?.conflictRememberChoice??bn().conflictRememberChoice,onResolve:e=>{be.resolve(e),N(null)}}),y&&(0,$.jsx)(kv,{code:y.code,deviceName:y.deviceName,onAccept:()=>{ei(y.requestId,!0),b(null)},onReject:()=>{ei(y.requestId,!1),b(null)}}),(0,$.jsx)(iv,{}),(0,$.jsx)(tn,{})]})})}var My=V.div`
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
`,Ny=V.div`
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
`,Py=V.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Fy=V.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,Iy=V.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,Ly=V.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Dt}
`,Ry=V.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${St}
`,zy=V.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,By=Xv,Vy=V.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Hy=V.span`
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
`,Uy=V.div`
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
    ${({$active:e})=>!e&&Mt`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,Wy=V.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Gy=V.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    /* The halves grow into the stored ratio instead of snapping, and the right pane comes with
       them. A divider drag writes that ratio on every pointermove, so its easing is off then: an
       eased width cannot follow the pointer. */
    ${({$eased:e})=>e&&jt}
    ${({$folded:e})=>e&&Kt}
`,Ky=V.div`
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
        ${({$closing:e})=>e?Pt:Vt}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,qy=V.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Jy=V.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Yy=V.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Xy=V.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Zy=V.button`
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
`,Qy=V.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,$y=V.span`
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
`,eb=V.footer`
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
`;async function tb(){return W.available?await W.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=mt()?`dark`:`light`;var nb=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,nb),Le(),je(),window.addEventListener(`pagehide`,yi);var rb=document.getElementById(`root`),ib=new URLSearchParams(window.location.search).get(`picker`),ab=ib===`folder`||ib===`file`||ib===`save`?(0,Y.lazy)(()=>ry(()=>import(`./PickerWindow-DY0huegD.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,ob=ab===null?Promise.resolve(null):tb().catch(()=>null);if(rb){let e=e=>{hi(),(0,Mi.createRoot)(rb).render((0,$.jsx)(Y.StrictMode,{children:(0,$.jsx)(Ct,{children:ab===null?(0,$.jsx)(jy,{}):(0,$.jsx)(Y.Suspense,{fallback:null,children:(0,$.jsx)(ab,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:ib===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:ib===`save`})})})}))};Promise.all([ir().catch(()=>null),ob]).then(([t,n])=>{t!==null&&(Yr(t.shortcuts),ye(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Wi as A,fo as C,ua as D,pa as E,Xi as F,$i as I,Z as L,Qi as M,Ki as N,la as O,Gi as P,Hi as R,ds as S,wa as T,Kc as _,fv as a,Ms as b,wm as c,gf as d,pf as f,Nd as g,Ld as h,lv as i,Yi as j,Ji as k,_m as l,Fd as m,Xv as n,Km as o,Qd as p,Zv as r,jm as s,ry as t,Hp as u,dc as v,Ua as w,Cs as x,Qs as y};