const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-BxEM_eix.js","assets/panel-AAnf0LTj.js","assets/files-B5YW2WAu.js","assets/scrollbars-BR8qbMB9.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-DBinxMzq.js","assets/storage-CKM9shyT.js","assets/share-B0ArbYho.js","assets/grouping-CC4UXlKC.js","assets/operations-DEauG_HD.js","assets/SettingsView-BecJNasY.js","assets/GalleryView-DwvL7jQj.js","assets/RecycleView-CX9jh58m.js","assets/HistoryView-BCNgm4ZE.js","assets/PickerWindow-CSqIkywN.js","assets/dialog-CwvQEDuv.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,B as n,Bt as r,C as i,D as a,Dt as o,E as s,Et as c,F as l,Ft as u,G as d,Gt as f,H as p,Ht as m,I as h,It as g,J as _,Jt as v,K as y,Kt as b,L as ee,Lt as x,M as S,Mt as C,N as w,Nt as T,O as te,Ot as E,P as D,Pt as ne,Q as re,R as ie,Rt as O,S as ae,St as oe,T as se,Tt as ce,U as k,Ut as le,V as A,Vt as ue,W as de,Wt as fe,Y as pe,Yt as me,Z as he,_ as j,_t as ge,a as _e,at as ve,b as ye,bt as be,ct as xe,dt as M,f as N,g as P,gt as Se,h as Ce,j as we,jt as Te,k as Ee,kt as De,l as Oe,lt as ke,m as Ae,mt as je,n as Me,nt as F,ot as Ne,p as Pe,q as Fe,qt as I,r as L,rt as Ie,st as Le,t as Re,tt as ze,u as Be,v as Ve,w as He,wt as Ue,xt as We,y as Ge,yt as Ke,z as qe,zt as R}from"./scrollbars-BR8qbMB9.js";import{$ as Je,$t as Ye,A as Xe,At as Ze,D as Qe,Dt as $e,E as et,Et as z,F as tt,G as nt,H as rt,Ht as it,I as at,It as ot,J as st,K as ct,Mt as lt,O as ut,Ot as dt,P as ft,Pt as pt,Q as mt,Qt as ht,St as gt,Tt as _t,Ut as vt,W as yt,Yt as bt,Z as xt,_ as St,_n as B,a as Ct,an as wt,at as Tt,b as Et,bt as Dt,c as Ot,d as kt,f as At,ft as jt,g as Mt,gn as Nt,gt as Pt,h as Ft,ht as It,i as Lt,in as Rt,jt as zt,k as Bt,ln as V,lt as Vt,m as Ht,mn as Ut,mt as H,nn as Wt,nt as Gt,o as Kt,p as qt,pn as U,pt as Jt,q as Yt,r as Xt,rn as Zt,rt as Qt,s as $t,st as en,t as tn,tn as nn,tt as rn,u as an,un as on,ut as sn,v as cn,vn as ln,vt as un,wt as dn,x as fn,xn as pn,xt as mn,y as hn,z as gn}from"./panel-AAnf0LTj.js";import{$ as _n,A as vn,B as yn,E as bn,F as xn,K as Sn,N as Cn,P as wn,S as Tn,U as En,V as Dn,W as On,Y as kn,Z as An,_ as jn,at as Mn,c as Nn,ct as Pn,d as Fn,dt as In,f as Ln,h as Rn,i as zn,it as Bn,k as Vn,l as Hn,lt as Un,m as Wn,nt as Gn,ot as Kn,p as qn,pt as Jn,q as Yn,rt as Xn,s as Zn,st as Qn,tt as $n,ut as er,v as tr,w as nr,x as rr,y as ir,z as ar}from"./files-B5YW2WAu.js";import{A as or,C as sr,D as cr,E as lr,F as W,I as ur,M as dr,N as fr,O as pr,P as mr,S as hr,T as gr,_ as _r,a as vr,b as yr,c as br,d as xr,f as Sr,g as Cr,h as wr,i as Tr,j as Er,k as Dr,l as Or,m as kr,n as Ar,o as jr,p as Mr,r as Nr,s as Pr,t as Fr,u as Ir,v as Lr,w as G,x as K,y as Rr}from"./operations-DEauG_HD.js";import{B as zr,C as Br,D as Vr,F as Hr,G as Ur,H as Wr,I as Gr,K as Kr,L as q,N as qr,P as Jr,R as Yr,T as Xr,U as Zr,V as Qr,Z as $r,_ as ei,d as ti,m as ni,o as ri,q as ii,r as ai,s as oi,t as si,u as ci,w as li,y as ui,z as J}from"./share-B0ArbYho.js";import{a as di,c as fi,i as pi,l as mi,n as hi,o as gi,r as _i,s as vi,t as yi,u as bi}from"./storage-CKM9shyT.js";import{c as xi,i as Si,l as Ci,n as wi,r as Ti,s as Ei,t as Di}from"./grouping-CC4UXlKC.js";import{i as Oi,n as ki,r as Ai,t as ji}from"./dialog-CwvQEDuv.js";var Y=pn(ln(),1),Mi=v();function Ni(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Pi(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Ni(c(e.name),c(t.name)):Ni(e.name,t.name);return i===0&&n!==`name`&&(i=Ni(e.name,t.name)),r?-i:i}function Fi(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Pi(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Ii(e,t){return[...e].sort((e,n)=>Pi(e,n,t.sort,t.sortDescending))}var Li=new Map,Ri=new Map,zi=new Set,X=new Set,Bi=new Map;async function Vi(e){if(U.available){if(zi.has(e))X.add(e);else{zi.add(e);try{let t=Ri.get(e)??0,n=await U.request(`app.ping.pending`,{type:e,since:t});Ri.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Li.get(e)??[]])try{t(n)}catch{}}}catch{}finally{zi.delete(e),X.delete(e)&&Vi(e)}}}}function Hi(e,t){let n=Li.get(e);n||(n=new Set,Li.set(e,n));let r=e=>t(e);return n.add(r),!Bi.has(e)&&U.available&&Bi.set(e,U.on(t=>{t.type===e&&Vi(e)})),n.size===1&&Vi(e),()=>{n.delete(r),n.size>0||(Li.delete(e),Bi.get(e)?.(),Bi.delete(e))}}var Ui={managed:0,private:0,workingSet:0,available:0};async function Z(){return U.available?await U.request(`app.memory`):Ui}async function Wi(){return U.available?await U.request(`app.memory.trim`):Ui}async function Gi(){return U.available?(await U.request(`app.memory.webview`)).ok===!0:!1}async function Ki(){U.available&&await U.request(`app.openCrashDumps`)}async function qi(){return U.available?(await U.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var Ji={registered:!1,pathMatches:!1,registeredPath:null};async function Yi(){return U.available?await U.request(`app.scheme`):Ji}async function Xi(e){return U.available?await U.request(`app.scheme.set`,{enabled:e}):Ji}var Zi={supported:!1,mode:`none`,active:!1,error:null};async function Qi(){return U.available?await U.request(`app.startup`):Zi}async function Q(e){return U.available?await U.request(`app.startup.set`,{mode:e}):Zi}async function $i(){return U.available?(await U.request(`app.tasks`)).tasks:[]}async function ea(){U.available&&await U.request(`app.tasks.clear`)}async function ta(e){return U.available?(await U.request(`app.tasks.cancel`,{id:e})).ok:!1}async function na(e,t){return U.available?(await U.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function ra(e,t=null){U.available&&e&&await U.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function ia(){return U.available?aa((await U.request(`fs.busy`)).entries??[]):{}}function aa(e){let t={};for(let n of e)t[x(n.path)]=n.kind;return t}function oa(e,t){let n=x(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=O(n);if(r===null)return null;n=x(r)}return null}var sa=(0,Y.createContext)({places:{},useIcons:!1}),ca=sa.Provider;function la(){return(0,Y.useContext)(sa)}function ua(e,t){return e.places[x(t)]}function da(e,t,n){return ua(e,t)?.name||n}var fa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function pa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=c(e),o=r(fa[q(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var ma=Date.now(),ha=new Set,ga=null,_a=()=>{ma=Date.now();for(let e of ha)e()};function va(e){return ha.add(e),ga===null&&(ga=window.setInterval(_a,1e3)),()=>{ha.delete(e),ha.size===0&&ga!==null&&(window.clearInterval(ga),ga=null)}}function ya(){return ma}var $=on();function ba({value:e}){let t=(0,Y.useSyncExternalStore)(va,ya);return(0,$.jsx)($.Fragment,{children:Te(e,t)})}var xa=null,Sa=null;function Ca(e){xa=e}function wa(e){return xa?xa(e):Promise.resolve()}function Ta(e){Sa=e}function Ea(e,t=!1){return Sa?Sa(e,t):Promise.resolve(null)}async function Da(e,t){if(!U.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await U.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:ce(e)}}}async function Oa(e,t=0,n=50){if(!U.available)throw Error(`Git is unavailable in the browser preview.`);return await U.request(`git.log`,{path:e,skip:t,limit:n})}async function ka(e,t){if(!U.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await U.request(e,t)}catch(e){return{ok:!1,message:ce(e)}}}async function Aa(e){return await ka(`git.fetch`,{path:e})}async function ja(e){return await ka(`git.pull`,{path:e})}async function Ma(e){return await ka(`git.push`,{path:e})}async function Na(e,t,n){return await ka(`git.commit`,{path:e,message:t,paths:n})}var Pa=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Fa=null,Ia=0,La=new Set;function Ra(){Ia+=1;for(let e of La)e()}function za(e){return La.add(e),()=>La.delete(e)}function Ba(){return Ia}function Va(e){Fa=e,Ra()}function Ha(){return(0,Y.useSyncExternalStore)(za,Ba,Ba),Fa}function Ua({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:v,onAddToTray:y,onAddFavorite:b,onRemoveFavorite:ee,favoritePaths:S,onExtractArchive:w,onOpenAsArchive:te,onAddToStartMenu:E,allowCompression:D=!1,platform:ne,onCompressTo:re,onArchiveCreated:ie,gitEntries:O,gitRepository:ae,onGitChanged:se,onGitCommit:ce}){let k=V(),le=Ha(),A=C(t),ue=new Set((0,Y.useSyncExternalStore)(Yn,Dn)?.contextMenuHidden??[]),de=ne===`windows`,[fe,pe]=(0,Y.useState)({verbs:[],safe:!0,loading:!1}),[me,he]=(0,Y.useState)({recommended:[],other:[],loading:!1}),[j,ge]=(0,Y.useState)(null),_e=(0,Y.useRef)(0),ve=(0,Y.useRef)(0),ye=e?.paths.length===1,be=e?.background?t?[t]:[]:e?.paths??[],xe=e?.background?t||null:ye&&n?.isDirectory?n.path:null;if((0,Y.useEffect)(()=>{if(!e){pe({verbs:[],safe:!0,loading:!1}),he({recommended:[],other:[],loading:!1});return}let t=++_e.current;pe({verbs:[],safe:!0,loading:de&&be.length>0&&!A}),de&&be.length>0&&!A&&Mr(be).then(e=>{_e.current===t&&pe({...e,loading:!1})},()=>{_e.current===t&&pe({verbs:[],safe:!0,loading:!1})});let r=++ve.current;!A&&ye&&n&&de?(he({recommended:[],other:[],loading:!0}),Sr(n.path).then(e=>{ve.current===r&&he({...e,loading:!1})},()=>{ve.current===r&&he({recommended:[],other:[],loading:!1})})):he({recommended:[],other:[],loading:!1})},[e,ye,n?.path,n?.isDirectory,be.length,A]),(0,Y.useEffect)(()=>{if(!e||A||!xe){ge(null);return}let t=!0;return xr(xe).then(e=>{t&&ge(e)},()=>{t&&ge(null)}),()=>{t=!1}},[e,xe,A]),!e)return null;let M=[],N=[],P=()=>_||l?M:qr(M,ue),Se=new Set((S??[]).map(x)),Ce=e.background?t?[t]:[]:e.paths,we=Ce.length>0&&Ce.every(e=>Se.has(x(e))),Te=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&T(e.path)).map(e=>e.path),Ee=()=>n?De(n.path,n.isDirectory):`Archive`,De=(e,t)=>{let n=oe(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Oe=async(e,n=Ee())=>{let r=await Ar(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ie?.(r.path,!0):wa(r.error??k(`could_not_create_the_archive`)))},ke=e=>xi(e.join(`
`)),Ae=new Map(Object.entries(O??{}).map(([e,t])=>[e.toLowerCase(),t])),je=e=>Ae.get(oe(e).toLowerCase())??null,Me=async(e,t)=>{let n=await Da(e,t);n.ok?se?.():wa(n.error??k(`git_index_change_failed`))},F=async e=>{let t=await e;t.ok?se?.():wa(t.message??k(`git_operation_failed`))},Ne=e=>{let n=[],r=[];for(let t of e){let e=je(t);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(t),e!==`??`&&e[0]!==`.`&&n.push(t))}let i=[{label:k(`git_commit`),icon:(0,$.jsx)(mt,{size:14}),onSelect:()=>ce?.(e)},{label:k(`git_fetch`),icon:(0,$.jsx)(mt,{size:14}),separatorBefore:!0,onSelect:()=>void F(Aa(t))},{label:k(`git_pull`),icon:(0,$.jsx)(mt,{size:14}),onSelect:()=>void F(ja(t))},{label:k(`git_push`),icon:(0,$.jsx)(mt,{size:14}),onSelect:()=>void F(Ma(t))}];return r.length>0&&i.push({label:k(`git_stage`),icon:(0,$.jsx)(mt,{size:14}),separatorBefore:!0,onSelect:()=>void Me(r,!1)}),n.length>0&&i.push({label:k(`git_unstage`),icon:(0,$.jsx)(mt,{size:14}),separatorBefore:r.length===0,onSelect:()=>void Me(n,!0)}),i},Pe=async()=>{if(!xe||j===null)return;let e=await hr(xe,!j);e.ok?(ge(e.enabled),v?.()):wa(e.error??k(`could_not_change_the_case_sensitivity`))},Fe=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await Tr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await Tr(e,t,`${a}\\${Ga(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?v?.():wa(o.error??k(`could_not_create_the_link`))},I=async e=>{if(!n)return;let r=await Hr(t);r&&await Fe(e,n.path,r,oe(n.path),e.endsWith(`-copy`))},L=async e=>{let n=le?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=x(a)===x(t);await Fe(n,r.path,t,oe(r.path),i&&!o)}},Ie=async e=>{let t=null;for(let n of e)t??=(await vr(n)).error;t?wa(t):v?.()},Le=async e=>{let n=e===`file`?await Jr():await Hr();if(!n)return;let r=await vr(n,t);r.ok?v?.():wa(r.error??k(`could_not_create_the_shortcut`))},Re=async()=>{let t=(await Or(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Va({paths:t})},ze=()=>{let e=le?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:k(`cancel_selected_link`),icon:(0,$.jsx)(tt,{size:14}),onSelect:()=>Va(null)},...t?[{label:k(`hard_link`),icon:(0,$.jsx)(Yt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard`)}]:[],{label:k(`symbolic_link`),icon:(0,$.jsx)(Yt,{size:14}),separatorBefore:!t,onSelect:()=>void L(`symbolic-file`)},...n?[...de?[{label:k(`directory_junction`),icon:(0,$.jsx)(st,{size:14}),onSelect:()=>void L(`junction`)}]:[],{label:k(`smart_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void L(`smart-copy`)},{label:k(`smart_mirror`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void L(`smart-mirror`)},{label:k(`multi_version_smart_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void L(`multi-version-smart-copy`)},{label:k(`hardlink_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard-copy`)},{label:k(`symbolic_link_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void L(`symbolic-copy`)}]:[]]};if(e.background){if(h&&N.push({label:k(`new_folder`),icon:(0,$.jsx)(gt,{size:16}),shortcut:Ur(i.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:k(`folder`),icon:(0,$.jsx)(st,{size:14}),onSelect:()=>h(!1)}),!A&&de&&e.push({label:k(`case_sensitive_folder`),icon:(0,$.jsx)(et,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...Pa.map((e,t)=>({label:`${k(e.label)} (${e.extension})`,icon:(0,$.jsx)(Yt,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),!A&&de&&e.push({label:k(`shortcut_to_a_file`),icon:(0,$.jsx)($e,{size:14}),separatorBefore:!0,onSelect:()=>void Le(`file`)},{label:k(`shortcut_to_a_folder`),icon:(0,$.jsx)(st,{size:14}),onSelect:()=>void Le(`folder`)}),M.push({id:`new`,label:k(`new`),icon:(0,$.jsx)(gt,{size:14}),children:e,onSelect:()=>void 0})}if(A||M.push({id:`create_link`,label:k(`create_link`),icon:(0,$.jsx)($e,{size:14}),disabled:!le,children:ze(),onSelect:()=>void 0}),_)return(0,$.jsx)(Ei,{items:P(),onClose:o,quick:N,x:e.x,y:e.y});!A&&s&&M.push({id:`open_in_new_tab`,label:k(`open_in_new_tab`),icon:(0,$.jsx)(gt,{size:14}),onSelect:()=>s(t,!0)}),M.push({id:`copy_as_path`,label:k(`copy_as_path`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void ke([t])}),y&&M.push({id:`add_to_file_tray`,label:k(`add_to_file_tray`),icon:(0,$.jsx)(Jt,{size:14}),onSelect:()=>y([t])}),!A&&(we?ee:b)&&M.push({id:`add_to_favorites`,label:k(we?`remove_from_favorites`:`add_to_favorites`),icon:we?(0,$.jsx)(Gt,{size:14}):(0,$.jsx)(rn,{size:14}),onSelect:()=>we?ee?.([t]):b?.([t])}),!A&&j!==null&&M.push({id:`case_sensitive_names`,label:k(`case_sensitive_names`),icon:(0,$.jsx)(et,{size:14}),checked:j,onSelect:()=>void Pe()}),!A&&se&&ae&&M.push({id:`git`,label:k(`git`),icon:(0,$.jsx)(mt,{size:14}),separatorBefore:!0,children:Ne([]),onSelect:()=>void 0}),!A&&D&&(M.push({id:`open_in_terminal`,label:k(`open_in_terminal`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void Cr(t)}),M.push({id:`show_in_explorer`,label:k(de?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void G(t)})),m&&N.push({label:k(`paste`),icon:(0,$.jsx)(Pt,{size:16}),disabled:!a,shortcut:Ur(i.paste),onSelect:()=>m(t)}),A||N.push({label:k(`properties`),icon:(0,$.jsx)(xt,{size:16}),shortcut:Ur(i.properties),onSelect:()=>void gr([t])})}else{if(l&&M.push({label:k(`choose`),icon:(0,$.jsx)(Qe,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&M.push({id:`open`,label:k(`open`),icon:(0,$.jsx)(Et,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&M.push({id:`open_in_new_tab`,label:k(`open_in_new_tab`),icon:(0,$.jsx)(gt,{size:14}),onSelect:()=>s(n.path,!0)}),m&&M.push({id:`paste_into_folder`,label:k(`paste_into_folder`),icon:(0,$.jsx)(Pt,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),A||M.push({id:`open_in_terminal`,label:k(`open_in_terminal`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void Cr(n.path)})),!A&&ye&&n&&!n.isDirectory&&te&&M.push({id:`open_as_archive`,label:k(`open_as_archive`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>te(n.path)}),!A&&se&&ae&&M.push({id:`git`,label:k(`git`),icon:(0,$.jsx)(mt,{size:14}),separatorBefore:!0,children:Ne(e.paths),onSelect:()=>void 0}),!A&&Te.length>0&&w&&M.push({id:`extract_archive`,label:k(`extract_archive`),icon:(0,$.jsx)(cn,{size:14}),separatorBefore:!0,children:[{label:k(`extract_here`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>w(Te,`here`)},{label:k(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>w(Te,`named`)},{label:k(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>w(Te,`auto`)},{label:k(`extract_here_and_delete`),icon:(0,$.jsx)(cn,{size:14}),separatorBefore:!0,onSelect:()=>w(Te,`here-delete`)},{label:k(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>w(Te,`named-delete`)},{label:k(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>w(Te,`auto-delete`)},{label:k(`extract_to`),icon:(0,$.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>w(Te,`choose`)}],onSelect:()=>void 0}),ne===`windows`&&!A&&ye&&n&&E&&M.push({id:`add_to_start_menu`,label:k(`add_to_start_menu`),icon:(0,$.jsx)(Ze,{size:14}),separatorBefore:!0,children:[{label:k(`add_to_user_start_menu`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>E(n.path,`user`,!1)},{label:k(`pin_to_user_start_menu`),icon:(0,$.jsx)(Dt,{size:14}),onSelect:()=>E(n.path,`user`,!0)},{label:k(`add_to_global_start_menu`),icon:(0,$.jsx)(Je,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`machine`,!1)},{label:k(`pin_to_global_start_menu`),icon:(0,$.jsx)(Dt,{size:14}),onSelect:()=>E(n.path,`machine`,!0)}],onSelect:()=>void 0}),!A&&de&&ye&&n){let e=[];if(me.loading)e.push({label:k(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of me.recommended)e.push({label:t.name,group:k(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(yt,{size:14}),onSelect:()=>void Lr(n.path,t.path).then(e=>{e||_r(n.path)})});for(let t of me.other)e.push({label:t.name,group:k(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(yt,{size:14}),onSelect:()=>void Lr(n.path,t.path).then(e=>{e||_r(n.path)})})}e.push({label:k(`choose_another_app`),icon:(0,$.jsx)(yt,{size:14}),separatorBefore:!0,onSelect:()=>void _r(n.path)}),M.push({id:`open_with_2`,label:k(`open_with_2`),icon:(0,$.jsx)(yt,{size:14}),children:e,onSelect:()=>void _r(n.path)})}if(!A&&ne===`windows`&&e.paths.length>0&&M.push({id:`share`,label:k(`share`),icon:(0,$.jsx)($e,{size:14}),separatorBefore:!0,onSelect:()=>void sr(e.paths).then(e=>{e.ok||wa(e.error??k(`could_not_open_the_share_sheet`))})}),A||M.push({id:`compress`,label:k(`compress`),icon:(0,$.jsx)(cn,{size:14}),separatorBefore:!0,children:[{label:k(`compress_to_zip`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>void Oe(e.paths)},{label:k(`compress_to`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>re?.(e.paths,Ee())}],onSelect:()=>void 0}),!A&&(e?.paths.length??0)>0){let e=[{label:k(`select_link_source`),icon:(0,$.jsx)($e,{size:14}),onSelect:()=>void Re()},...le?[{label:k(`cancel_selected_link`),icon:(0,$.jsx)(tt,{size:14}),onSelect:()=>Va(null)}]:[],...ye&&n?n.isDirectory?[{label:k(`symbolic_link`),icon:(0,$.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void I(`symbolic-folder`)},...de?[{label:k(`directory_junction`),icon:(0,$.jsx)(st,{size:14}),onSelect:()=>void I(`junction`)}]:[],{label:k(`smart_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void I(`smart-copy`)},{label:k(`smart_mirror`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void I(`smart-mirror`)},{label:k(`multi_version_smart_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void I(`multi-version-smart-copy`)},{label:k(`hardlink_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard-copy`)},{label:k(`symbolic_link_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void I(`symbolic-copy`)}]:[{label:k(`symbolic_link`),icon:(0,$.jsx)(Yt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`symbolic-file`)},{label:k(`hard_link`),icon:(0,$.jsx)(Yt,{size:14}),onSelect:()=>void I(`hard`)}]:[]];M.push({id:`create_link`,label:k(`create_link`),icon:(0,$.jsx)($e,{size:14}),children:e,onSelect:()=>void 0})}!A&&de&&e.paths.length>0&&M.push({id:`create_shortcut`,label:k(`create_shortcut`),icon:(0,$.jsx)($e,{size:14}),onSelect:()=>void Ie(e.paths)}),!A&&n?.isDirectory&&j!==null&&M.push({id:`case_sensitive_names`,label:k(`case_sensitive_names`),icon:(0,$.jsx)(et,{size:14}),checked:j,onSelect:()=>void Pe()}),M.push({id:`copy_as_path`,label:k(`copy_as_path`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void ke(e.paths)}),y&&M.push({id:`add_to_file_tray`,label:k(`add_to_file_tray`),icon:(0,$.jsx)(Jt,{size:14}),onSelect:()=>y(e.paths)}),!A&&(we?ee:b)&&M.push({id:`add_to_favorites`,label:k(we?`remove_from_favorites`:`add_to_favorites`),icon:we?(0,$.jsx)(Gt,{size:14}):(0,$.jsx)(rn,{size:14}),onSelect:()=>we?ee?.(Ce):b?.(Ce)}),A||M.push({id:`show_in_explorer`,label:k(de?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void G(Ce[0])}),p&&N.push({label:k(`cut`),icon:(0,$.jsx)(at,{size:16}),shortcut:Ur(i.cut),onSelect:()=>p(e.paths,!0)},{label:k(`copy`),icon:(0,$.jsx)(ft,{size:16}),shortcut:Ur(i.copy),onSelect:()=>p(e.paths,!1)}),ye&&n&&d&&N.push({label:k(`rename`),icon:(0,$.jsx)(un,{size:16}),shortcut:Ur(i.rename),onSelect:()=>d(n.path)}),f&&N.push({label:k(`delete`),icon:(0,$.jsx)(ot,{size:16}),danger:!0,shortcut:Ur(i.delete),onSelect:()=>f(e.paths)}),A||N.push({label:k(`properties`),icon:(0,$.jsx)(xt,{size:16}),shortcut:Ur(i.properties),onSelect:()=>void gr(e.paths)})}if(fe.loading)M.push({id:`more_actions`,label:k(`more_actions`),icon:(0,$.jsx)(yt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(fe.verbs.length>0){let e={items:[],children:new Map};for(let t of fe.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(Wa,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Ir(be,fe.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(Wa,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];M.push({id:`more_actions`,label:k(fe.safe?`more_actions`:`more_actions_extensions`),icon:(0,$.jsx)(yt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(Ei,{items:P(),onClose:o,quick:N,x:e.x,y:e.y})}function Wa({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(Et,{size:14});case`document`:return(0,$.jsx)(gn,{size:14});case`cut`:return(0,$.jsx)(at,{size:14});case`copy`:return(0,$.jsx)(ft,{size:14});case`paste`:return(0,$.jsx)(Pt,{size:14});case`trash`:return(0,$.jsx)(ot,{size:14});case`pencil`:return(0,$.jsx)(un,{size:14});case`gear`:return(0,$.jsx)(xt,{size:14});case`star`:return(0,$.jsx)(Ze,{size:14});case`pin`:return(0,$.jsx)(Dt,{size:14});case`executable`:return(0,$.jsx)(yt,{size:14});case`share`:return(0,$.jsx)($e,{size:14});case`arrow`:return(0,$.jsx)(Et,{size:14});default:return(0,$.jsx)(St,{size:14})}}function Ga(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var Ka=me();function qa({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,Y.useRef)(e);a.current=e;let o=(0,Y.useRef)(t);o.current=t;let s=t!==void 0;(0,Y.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var Ja=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Ya=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Xa=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Za=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Qa=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function $a({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=V(),a=(0,Y.useRef)(null),[o,s]=(0,Y.useState)(e),[c,l]=(0,Y.useState)(t),[u,d]=(0,Y.useState)(`zip`),[f,p]=(0,Y.useState)(`5`),[m,h]=(0,Y.useState)(`default`),[g,_]=(0,Y.useState)(`none`),[v,y]=(0,Y.useState)(``),[b,ee]=(0,Y.useState)(`0`),[x,S]=(0,Y.useState)(!1);qa({onCancel:n,initialFocus:a}),(0,Y.useEffect)(()=>{a.current?.select()},[]);let C=Ja.find(e=>e.value===u)??Ja[0],w=u===`zip`||u===`zipx`,T=g!==`none`,te=w||u===`7z`,E=u===`zip`||u===`7z`,D=async()=>{if(x||!c.trim()||!o||T&&v.length===0)return;S(!0);let e=r({directory:o,name:c.trim(),format:u,level:C.level?Number(f):0,method:w?m:null,encryption:te?g:`none`,password:T?v:void 0,splitSize:E?Number(b):0});n(),await e};return(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!x&&n()},children:(0,$.jsxs)(eo,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(to,{children:i(`compress_to`)}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`archive_name`)}),(0,$.jsx)(io,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&D()}}),(0,$.jsx)(ao,{children:C.extension})]}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`format`)}),(0,$.jsx)(k,{onChange:e=>d(e),options:Ja.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`method`)}),(0,$.jsx)(k,{disabled:!w,onChange:h,options:Ya.map(e=>({...e,label:i(e.label)})),value:w?m:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`encryption`)}),(0,$.jsx)(k,{disabled:!te,onChange:e=>{_(e),e===`none`&&y(``)},options:Xa.map(e=>({...e,label:i(e.label)})),value:te?g:`none`,width:236,zIndex:3700})]}),T&&(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`password`)}),(0,$.jsx)(io,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`split_volumes`)}),(0,$.jsx)(k,{disabled:!E,onChange:ee,options:Za.map(e=>({...e,label:i(e.label)})),value:E?b:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(no,{children:[(0,$.jsx)(ro,{children:i(`compression_level`)}),(0,$.jsx)(k,{disabled:!C.level,onChange:p,options:Qa.map(e=>({...e,label:i(e.label)})),value:C.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(no,{$stack:!0,children:[(0,$.jsx)(ro,{children:i(`destination`)}),(0,$.jsxs)(oo,{children:[(0,$.jsx)(so,{title:o,children:o}),(0,$.jsx)(lo,{disabled:x,onClick:()=>void Hr(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(co,{children:[(0,$.jsx)(lo,{disabled:x,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(uo,{disabled:x||!c.trim()||T&&v.length===0,onClick:()=>void D(),type:`button`,children:i(x?`compressing`:`compress`)})]})]})}),document.body)}var eo=B(ki)`
    width: min(490px, 100%);
    padding: 18px;
`,to=B(Oi)`
    margin: 0 0 18px;
`,no=B.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,ro=B.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,io=B(Fe)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,ao=B.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,oo=B.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,so=B.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,co=B(ji)`
    margin-top: 20px;
`,lo=B(F)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,uo=B(e)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function fo({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=V(),c=(0,Y.useRef)(null);if(qa({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?he:F;return(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,$.jsxs)(po,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Oi,{children:t}),(0,$.jsx)(mo,{children:n}),(0,$.jsxs)(ji,{children:[(0,$.jsx)(F,{onClick:o,type:`button`,children:s(`cancel`)}),(0,$.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var po=B(ki)`
    width: min(420px, 100%);
`,mo=B.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function ho({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=V(),[c,l]=(0,Y.useState)(t),[u,d]=(0,Y.useState)(i??r?.[0]?.value),f=(0,Y.useRef)(null);qa({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,Y.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(go,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(_o,{as:`h3`,children:e}),(0,$.jsx)(vo,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,$.jsx)(yo,{children:r.map(e=>(0,$.jsx)(bo,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,$.jsxs)(xo,{children:[(0,$.jsx)(re,{onClick:a,type:`button`,children:s(`cancel`)}),(0,$.jsx)(So,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var go=B(ki)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,_o=B(Oi)`
    margin-bottom: 14px;
    font-size: 13px;
`,vo=B(d)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,yo=B.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,bo=B.button`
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
`,xo=B(ji)`
    margin-top: 18px;
`,So=B(e)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Co({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=V(),o=(0,Y.useRef)(null);return qa({onCancel:r,initialFocus:o}),(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,$.jsxs)(To,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Oi,{children:a(`the_program_is_running`)}),(0,$.jsx)(Eo,{children:t}),(0,$.jsx)(Do,{children:e.map(e=>(0,$.jsx)(wo,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(ji,{children:[(0,$.jsx)(F,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,$.jsx)(he,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function wo({program:e,title:t}){let n=Xn(e.path,!1,!0);return(0,$.jsxs)(Oo,{title:e.path,children:[(0,$.jsx)(ko,{children:n?(0,$.jsx)(Ao,{alt:``,src:n}):(0,$.jsx)(jo,{})}),(0,$.jsxs)(Mo,{children:[(0,$.jsx)(No,{children:e.name}),(0,$.jsx)(Po,{children:t})]})]})}var To=B(ki)`
    width: min(520px, 100%);
`,Eo=B.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Do=B.div`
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
`,Oo=B.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,ko=B.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Ao=B.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,jo=B.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Mo=B.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,No=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Po=B.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Fo=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Io=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Lo=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Ro=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),zo=new Set([...Lo,...Ro]),Bo=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Vo({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=V(),[l,u]=(0,Y.useState)(!1),[d,f]=(0,Y.useState)(!1),[p,m]=(0,Y.useState)(!1),[h,g]=(0,Y.useState)(0),[v,y]=(0,Y.useState)(0),[b,ee]=(0,Y.useState)(null),[x,S]=(0,Y.useState)(!1),[C,w]=(0,Y.useState)(!1),T=(0,Y.useRef)(null),te=(0,Y.useRef)(null),E=(0,Y.useRef)(null),D=(0,Y.useRef)(null),[ne,re]=(0,Y.useState)(()=>{let e=pi(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),ie=r?e?.path??null:null,O=Gn(ie),ae=e?Ho(e.name):``,oe=!!e&&!e.isDirectory&&Fo.has(ae),se=!!e&&!e.isDirectory&&Io.has(ae),ce=!!e&&!e.isDirectory&&zo.has(ae),k=!!e&&!e.isDirectory&&Bo.has(ae),le=!!e&&!e.isDirectory&&ae===`pdf`,A=Qn(oe?O:null,512,e?.modified??0),ue=ce&&Lo.has(ae),de=Qn(ce&&!ue?O:null,1024,e?.modified??0),fe=Mn(ue?O:null,e?.modified??0,ae),me=Mn(oe||se?O:null,e?.modified??0,ae),he=Kn(le?O:null,e?.modified??0),j=Xn(!oe&&!se&&!ce&&!k&&!le?O:null,e?.isDirectory??!1);if((0,Y.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),y(0),w(!1)},[ie]),(0,Y.useEffect)(()=>{if(!O||!k){ee(null),S(!1);return}let e=!0;return S(!0),ee(null),Tn(O).then(t=>{e&&(ee(t),S(!1))},()=>{e&&(ee({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[O,k]),!e&&!s)return null;let ge=e=>{E.current={x:e.clientX,width:te.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},_e=e=>{let t=E.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},ve=e=>{E.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ye=e=>{D.current={y:e.clientY,height:ne},e.currentTarget.setPointerCapture(e.pointerId)},be=e=>{let t=D.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);re(n),gi(`yafm.preview.media.height`,n)},xe=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(Wo,{$open:r,children:[r&&(0,$.jsx)(Go,{onPointerDown:ge,onPointerMove:_e,onPointerUp:ve,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(Ko,{$open:r,ref:te,style:{width:r?t:0},children:(0,$.jsxs)(qo,{children:[(0,$.jsx)(st,{size:56}),(0,$.jsx)(`span`,{children:s})]})})]});let M=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,$.jsxs)(Wo,{$open:r,children:[r&&(0,$.jsx)(Go,{onPointerDown:ge,onPointerMove:_e,onPointerUp:ve,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Ko,{$open:r,ref:te,style:{width:r?t:0},children:[(0,$.jsx)(Jo,{style:{height:ne},children:oe&&me&&!l?(0,$.jsxs)(Zo,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,$.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:M,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),y(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>y(e.currentTarget.currentTime),playsInline:!0,poster:A??void 0,preload:`metadata`,ref:T,src:me}),(0,$.jsx)(Qo,{$visible:!d,onClick:M,title:c(`play`),type:`button`,children:(0,$.jsx)(mn,{size:28})}),(0,$.jsxs)($o,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(es,{children:[(0,$.jsx)(`span`,{children:Uo(v)}),(0,$.jsx)(`span`,{children:Uo(h)})]}),(0,$.jsx)(_,{$fill:pe(v,0,h||0),"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,y(n)},step:.1,type:`range`,value:Math.min(v,h||0)})]})]}):se&&me?(0,$.jsx)(`audio`,{controls:!0,src:me}):ce&&(fe??de)?(0,$.jsx)(Yo,{children:(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:fe??de})}):le&&he&&!C?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:he}):le?(0,$.jsx)(Yt,{size:64}):k?(0,$.jsx)(ts,{children:x||!b?(0,$.jsx)(rs,{children:c(`loading`)}):b.error?(0,$.jsx)(rs,{children:b.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ns,{children:b.text}),b.truncated&&(0,$.jsx)(rs,{children:c(`showing_the_first_256_kb`)})]})}):oe&&A?(0,$.jsx)(`img`,{alt:``,src:A}):j?(0,$.jsx)(`img`,{alt:``,src:j}):e.isDirectory?(0,$.jsx)(st,{size:64}):(0,$.jsx)(Yt,{size:64})}),(0,$.jsx)(Xo,{onDoubleClick:()=>{re(210),gi(`yafm.preview.media.height`,210)},onPointerDown:ye,onPointerMove:be,onPointerUp:xe,title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(is,{children:[(0,$.jsx)(as,{title:e.path,children:e.name}),o&&(0,$.jsx)(os,{children:o}),(0,$.jsx)(ss,{children:e.fields.map(e=>(0,$.jsxs)(cs,{children:[(0,$.jsx)(ls,{children:e.label}),(0,$.jsx)(us,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(ba,{value:e.time})})]},e.label))})]})]})]})}function Ho(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Uo(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Wo=B.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Go=B.div`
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
`,Ko=B.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${Lt}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,qo=B.div`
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
`,Jo=B.div`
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
`,Yo=B.div`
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
`,Xo=B.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Zo=B.div`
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
`,Qo=B.button`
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
`,$o=B.div`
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
`,es=B.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,ts=B.div`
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
`,ns=B.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,rs=B.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,is=B.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,as=B.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,os=B.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,ss=B.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,cs=B.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,ls=B.span`
    color: var(--text-muted);
`,us=B.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function ds({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Bn(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&li[e.icon]?(0,$.jsx)($.Fragment,{children:li[e.icon](t)}):(0,$.jsx)(st,{size:t})}var fs=`yafm.colors.saved`,ps=`yafm.colors.history`,ms=24,hs=16,gs=0,_s=new Set;function vs(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function ys(e,t){let n=_i(e),r=new Set,i=[];for(let e of n??[]){let n=vs(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function bs(){return ys(fs,ms)}function xs(){return ys(ps,hs)}function Ss(){gs+=1;for(let e of _s)e()}function Cs(e){let t=vs(e);if(!t)return;let n=[t,...xs().filter(e=>e!==t)].slice(0,hs);di(ps,n),Ss()}function ws(e){let t=vs(e);if(!t)return;let n=[t,...bs().filter(e=>e!==t)].slice(0,ms);di(fs,n),Ss()}function Ts(e){let t=vs(e);t&&(di(fs,bs().filter(e=>e!==t)),Ss())}function Es(e){return _s.add(e),()=>{_s.delete(e)}}function Ds(){let e=(0,Y.useSyncExternalStore)(Es,()=>gs);return(0,Y.useMemo)(()=>({saved:bs(),history:xs()}),[e])}function Os(e){let t=vs(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function ks({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function As({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function js({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Ms({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=V(),s=(0,Y.useRef)(null),c=(0,Y.useRef)(null),l=(0,Y.useRef)(null),u=(0,Y.useRef)(!1),d=(0,Y.useRef)(!1),[f,p]=(0,Y.useState)(!1),[m,h]=(0,Y.useState)(null),g=Os(e)??{r:0,g:0,b:0},[_,v]=(0,Y.useState)(()=>As(g)),[y,b]=(0,Y.useState)(e),{saved:ee,history:x}=Ds(),S=ks(js(_)),C=js(_),[w,T]=(0,Y.useState)(()=>({r:String(Math.round(C.r)),g:String(Math.round(C.g)),b:String(Math.round(C.b))})),te=(0,Y.useRef)(S);te.current=S;let E=(0,Y.useCallback)(()=>{p(!1),d.current&&=(Cs(te.current),!1)},[]),D=e=>{v(e);let n=ks(js(e));b(n),d.current=!0,t(n)},ne=(e,t)=>{T(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||D(As({...C,[e]:n}))},re=e=>T(t=>({...t,[e]:String(Math.round(C[e]))}));(0,Y.useEffect)(()=>{if(f)return;let t=Os(e);t&&(v(As(t)),b(e))},[e,f]),(0,Y.useEffect)(()=>{T({r:String(Math.round(C.r)),g:String(Math.round(C.g)),b:String(Math.round(C.b))})},[S]),(0,Y.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,Y.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||E()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),E())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,E),window.addEventListener(`resize`,E),document.addEventListener(`scroll`,E,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,E),window.removeEventListener(`resize`,E),document.removeEventListener(`scroll`,E,!0)}},[f,E]);let ie=()=>{if(n)return;if(f){E();return}let t=Os(e);t&&(v(As(t)),b(e)),p(!0)},O=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));D({..._,s:n,v:r})},ae=e=>{let n=Os(e);n&&(v(As(n)),b(e),te.current=e,d.current=!1,t(e),Cs(e),p(!1))},oe=vs(e)??S;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ns,{$variant:a,"aria-label":i??r,disabled:n,onClick:ie,ref:s,title:r,type:`button`,children:(0,$.jsx)(Ps,{$color:oe})}),f&&m&&(0,Ka.createPortal)((0,$.jsxs)(Fs,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(Is,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,O(e)},onPointerMove:e=>{u.current&&O(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)(Ls,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:oe}})}),(0,$.jsx)(Rs,{$fill:pe(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>D({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(zs,{children:[(0,$.jsx)(Bs,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(S),onChange:e=>{let n=e.target.value;b(n);let r=vs(n),i=r?Os(r):null;i&&(v(As(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,$.jsx)(Gs,{onClick:()=>ws(S),title:o(`save_color`),type:`button`,children:(0,$.jsx)(gt,{size:11})})]}),(0,$.jsx)(Vs,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(Hs,{children:[(0,$.jsx)(Us,{children:e.toUpperCase()}),(0,$.jsx)(Ws,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>re(e),onChange:t=>ne(e,t.target.value),value:w[e]})]},e))}),ee.length>0&&(0,$.jsxs)(Ks,{children:[(0,$.jsx)(qs,{children:o(`saved_colors`)}),(0,$.jsx)(Js,{children:ee.map(e=>(0,$.jsxs)(Ys,{children:[(0,$.jsx)(Xs,{$color:e,onClick:()=>ae(e),title:e,type:`button`}),(0,$.jsx)(Zs,{onClick:t=>{t.stopPropagation(),Ts(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(tt,{size:8})})]},e))})]}),x.length>0&&(0,$.jsxs)(Ks,{children:[(0,$.jsx)(qs,{children:o(`color_history`)}),(0,$.jsx)(Js,{children:x.map(e=>(0,$.jsx)(Xs,{$color:e,onClick:()=>ae(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Ns=B.button`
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
`,Ps=B.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Fs=B.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Xt}
    ${an}
`,Is=B.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Ls=B.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Rs=B(_)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,zs=B.div`
    display: flex;
    gap: 5px;
`,Bs=B(Fe)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Vs=B.div`
    display: flex;
    gap: 5px;
`,Hs=B.label`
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
`,Us=B.span`
    color: var(--text-muted);
    font-size: 9px;
`,Ws=B.input`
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
`,Gs=B.button`    display: grid;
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
`,Ks=B.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,qs=B.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Js=B.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Ys=B.div`
    position: relative;
`,Xs=B.button`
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
`,Zs=B.button`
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
`,Qs=`#64748b`;function $s(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function ec({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=V(),[c,l]=(0,Y.useState)(``),[u,d]=(0,Y.useState)(`#2dd4bf`),f=(0,Y.useRef)(null);M(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,Ka.createPortal)((0,$.jsxs)(tc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(nc,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(rc,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(tt,{size:11})})]}),(0,$.jsxs)(ic,{children:[p.length===0&&(0,$.jsx)(sc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)(ac,{children:[(0,$.jsx)(Ms,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)(oc,{$color:t,$ink:$s(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)(Qe,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(cc,{children:[(0,$.jsx)(Ms,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)(lc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(uc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var tc=B.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${an}
`,nc=B.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,rc=B.button`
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
`,ic=B.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,ac=B.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,oc=B.button`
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
`,sc=B.span`
    font-size: 11px;
    color: var(--text-muted);
`,cc=B.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,lc=B(Fe)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,uc=B.button`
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
`;function dc({path:e,name:t,isDirectory:n,size:r=18}){let i=Xn(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(st,{size:r}):(0,$.jsx)(Gr,{name:q(t),size:r})}var fc=`application/x-yafm-paths`,pc=[fc,`text/uri-list`];function mc(e){return e?.types.some(e=>pc.includes(e.toLowerCase()))??!1}function hc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(fc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(_c).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var gc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function _c(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return gc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function vc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function yc(e,t,n=!0){e.dataTransfer.setData(fc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(vc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function bc({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:i,currentDirectory:a,onPosition:o,onAdd:s,onRemove:c,onClear:l,onClose:u,onCopyToClipboard:d,onTransfer:f}){let p=V(),[m,h]=(0,Y.useState)(()=>new Set),[g,_]=(0,Y.useState)(!1),v=(0,Y.useRef)(null),y=(0,Y.useMemo)(()=>e.filter(e=>m.has(e.path)),[e,m]),b=(0,Y.useMemo)(()=>t.filter(e=>m.has(e.path)),[t,m]),ee=(0,Y.useRef)(null);if((0,Y.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=ee.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&mc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=hc(t);n.length!==0&&(t.preventDefault(),s(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,s]),!r)return null;let x=new Set([...e,...t].map(e=>e.path)),S=x.size>0&&[...x].every(e=>m.has(e)),C=x.size,w=e=>{h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},T=()=>{h(S?new Set:x)},te=e=>{v.current={x:e.clientX,y:e.clientY,left:i.x,top:i.y},e.currentTarget.setPointerCapture(e.pointerId),_(!0)},E=e=>{let t=v.current;t&&o({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},D=e=>{v.current&&(v.current=null,_(!1),e.currentTarget.releasePointerCapture(e.pointerId))},ne=()=>{let e=y.map(e=>e.path);e.length!==0&&(c(e),h(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},re=()=>{let e=y.map(e=>e.path);e.length!==0&&d(e)},ie=()=>{let e=new Map;for(let t of y)e.set(t.path,!0);for(let t of b)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&f(t,a,!0),r.length>0&&f(r,a,!1),h(new Set)},O=(e,t)=>{let n=m.has(e.path);return(0,$.jsxs)(jc,{$checked:n,draggable:!0,onClick:()=>w(e.path),onDragStart:r=>{yc(r,n&&m.size>0?[...new Set([...y,...b].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,$.jsx)(Mc,{$checked:n,onClick:t=>{t.stopPropagation(),w(e.path)},type:`button`,children:n&&(0,$.jsx)(Qe,{size:8})}),(0,$.jsx)(dc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,$.jsxs)(Nc,{children:[(0,$.jsx)(Pc,{children:e.name}),(0,$.jsx)(Fc,{children:R(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},ae=e=>{mc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(xc,{$dragging:g,"data-tray":`true`,ref:ee,style:{left:i.x,top:i.y},onDragEnter:ae,onDragOver:ae,onDrop:e=>{let{paths:t}=hc(e);t.length>0&&(e.preventDefault(),s(t))},children:[(0,$.jsxs)(Sc,{onPointerDown:te,onPointerMove:E,onPointerUp:D,children:[(0,$.jsxs)(Cc,{children:[(0,$.jsx)(Jt,{size:12}),p(`tray`),(0,$.jsx)(Ie,{filled:!0,padding:`0 5px`,tone:`count`,children:C})]}),(0,$.jsxs)(wc,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(Tc,{onClick:T,title:p(S?`select_none`:`select_all`),type:`button`,children:p(S?`none`:`all`)}),(0,$.jsx)(Tc,{onClick:l,title:p(`remove_everything_from_the_tray`),type:`button`,children:p(`clear`)}),(0,$.jsx)(Ec,{onClick:u,title:p(`hide_the_tray`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]})]}),(0,$.jsxs)(Dc,{children:[(0,$.jsxs)(kc,{children:[p(`in_this_app`),(0,$.jsx)(Ie,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,$.jsx)(Oc,{children:p(`drag_files_or_folders_here`)}),e.map(e=>O(e,!0)),t.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(kc,{$clipboard:!0,children:[p(`clipboard`),(0,$.jsx)(Ie,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,$.jsx)(Ac,{children:p(`cut`)})]}),t.map(e=>O(e,n))]})]}),(0,$.jsxs)(Ic,{children:[(0,$.jsx)(Lc,{$plain:!0,disabled:y.length===0,onClick:re,title:p(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:p(`to_clipboard`)}),(0,$.jsx)(Lc,{disabled:m.size===0||!a,onClick:ie,type:`button`,children:p(`move_here`)}),(0,$.jsx)(Lc,{$danger:!0,disabled:y.length===0,onClick:ne,type:`button`,children:p(`remove`)})]})]})}var xc=B.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Xt}
    ${an}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,Sc=B.div`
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
`,Cc=B.span`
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
`,wc=B.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Tc=B.button`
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
`,Ec=B.button`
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
`,Dc=B.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Oc=B.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,kc=B.div`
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
`,Ac=B.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,jc=B.div`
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
`,Mc=B.button`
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
`,Nc=B.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Pc=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Fc=B.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ic=B.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Lc=B.button`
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
`,Rc=200,zc=3e3,Bc=new Set,Vc={},Hc=`yafm.columnWidths`,Uc=64,Wc=720,Gc=160;function Kc({listing:e,loading:t,error:n,find:a=fi,view:s,showImages:c,imageStripHeight:l=190,onImageStripHeight:u,onSort:d,onSetTags:f,onOpen:p,onOpenFile:h,onSelectEntry:g,onOpenExternally:_,showCheckboxes:v=!0,openOnSingleClick:y=!1,shortcuts:b=Qr(),enableShortcuts:ee=!0,refreshToken:x=0,onRefresh:C,onRename:T,onClipboardChanged:E,cutPaths:ne=Bc,onTransfer:re,onAddToTray:ie,platform:O,onAddFavorite:se,onRemoveFavorite:ce,favoritePaths:k,onExtractArchive:le,onOpenAsArchive:ue,onAddToStartMenu:de,onPaste:pe,confirmDelete:me=!1,previewVideoAudio:he=!1,previewVideoAutoplay:j=!1,showDetails:ge=!0,onPreviewInfo:_e,onActivate:ve,groupOf:be,onGridScroll:xe,gridFooter:M,allowBackgroundMenu:N=!0,readOnly:P=!1,onSelectionChange:Se,onSelectionCountChange:Ce,selectionMenuRequest:Te,selectionMenuId:Oe,singleSelect:ke=!1,pendingRename:Ae=null,pendingRenameToken:je=0,selectMatchesToken:Me=0,selectRequest:F=null,onLoadMore:Ne,onLoadRest:Pe,onEnsureComplete:Fe,busyPaths:I=Vc}){let L=V(),Ie=la(),Le=(0,Y.useRef)(null),Re=(0,Y.useRef)(null),ze=(0,Y.useRef)(null),Be=(0,Y.useRef)(0),He=(0,Y.useRef)(null),Ue=(0,Y.useRef)(null),We=(0,Y.useRef)(0),Ke=(0,Y.useRef)(null),[qe,R]=(0,Y.useState)({top:0,height:640}),Je=(0,Y.useRef)(null),Ye=(0,Y.useRef)(!1),Xe=(0,Y.useRef)(!1),Ze=(0,Y.useRef)(null),$e=(0,Y.useRef)(null),[et,z]=(0,Y.useState)(null),tt=ye(l,u),[nt,rt]=(0,Y.useState)(Rc),[it,at]=(0,Y.useState)(()=>new Set),[ot,st]=(0,Y.useState)(()=>_i(Hc)??{}),ct=(0,Y.useRef)(it),lt=(0,Y.useRef)([]);ct.current=it,(0,Y.useEffect)(()=>Se?.([...it]),[it,Se]),(0,Y.useEffect)(()=>Ce?.(it.size),[it,Ce]),(0,Y.useEffect)(()=>{let e=Te;if(!e||e.token===ft.current)return;ft.current=e.token;let t=[...ct.current].filter(e=>!oa(I,e));t.length!==0&&(dt({x:e.x,y:e.y,paths:t,background:!1}),br().then(Dt,()=>Dt(!1)))},[I,Te]);let[ut,dt]=(0,Y.useState)(null),ft=(0,Y.useRef)(0),[pt,mt]=(0,Y.useState)(null),[ht,gt]=(0,Y.useState)(null),[_t,vt]=(0,Y.useState)(null),[yt,bt]=(0,Y.useState)(null),xt=(0,Y.useRef)(yt);xt.current=yt;let St=(0,Y.useRef)(0),B=(0,Y.useRef)(ve);B.current=ve;let[Ct,wt]=(0,Y.useState)(()=>{let e=pi(`yafm.preview.width`,320);return e>=220?e:320}),Tt=(0,Y.useCallback)(e=>{wt(e),gi(`yafm.preview.width`,e)},[]),[Et,Dt]=(0,Y.useState)(!1),Ot=(0,Y.useCallback)((e,t)=>{let n=[...ct.current];n.length!==0&&(dt({x:e,y:t,paths:n,background:!1}),br().then(Dt,()=>Dt(!1)))},[]);(0,Y.useEffect)(()=>{if(Oe)return Si(Oe,it.size>0?Ot:null),()=>Si(Oe,null)},[Oe,it,Ot]),(0,Y.useEffect)(()=>{at(new Set),bt(null),dt(null),Je.current=null},[e?.path]),(0,Y.useEffect)(()=>{at(new Set),bt(null),Je.current=null},[x]);let kt=a.query.length>0,At=(0,Y.useMemo)(()=>Ge.filter(e=>s.columns?.includes(e.id)),[s.columns]),jt=s.columns?.includes(`linkTarget`)??!1,Mt=(0,Y.useCallback)(e=>Math.min(Wc,Math.max(Uc,ot[e.id]??e.width)),[ot]),Nt=(0,Y.useMemo)(()=>`minmax(160px, 1fr) ${At.map(e=>`${Mt(e)}px`).join(` `)}`.trim(),[At,Mt]),Pt=(0,Y.useRef)(null),Ft=(0,Y.useRef)(null),It=()=>Math.floor(Ft.current?.getBoundingClientRect().width??Gc),Lt=e=>{let t=At[0];t&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:t.id,start:Mt(t)},startX:e.clientX,nameStart:It()})},Rt=(e,t)=>{let n=At[t],r=At[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:n.id,start:Mt(n)},right:{id:r.id,start:Mt(r)},startX:e.clientX,nameStart:0})},zt=e=>st(t=>{let n={...t};return delete n[e],di(Hc,n),n});(0,Y.useEffect)(()=>{let e=e=>{let t=Pt.current;if(!t)return;let n=e.clientX-t.startX;st(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Gc),i=Math.min(Math.min(Wc,t.left.start+r),Math.max(Uc,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Wc,Math.max(Uc,t.left.start+n)),a=Math.min(Math.min(Wc,r-Uc),Math.max(Math.max(Uc,r-Wc),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Pt.current&&(Pt.current=null,st(e=>(di(Hc,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,Y.useEffect)(()=>{let e=()=>st(()=>(di(Hc,{}),{}));return window.addEventListener(Ve,e),()=>window.removeEventListener(Ve,e)},[]);let Bt=(0,Y.useMemo)(()=>({query:a?.query??``,matchCase:a?.matchCase??!1,regex:a?.regex??!1}),[a?.query,a?.matchCase,a?.regex]),Vt=a?.mode??`dim`,Ht=(0,Y.useDeferredValue)(Bt),Ut=(0,Y.useRef)(null),H=(0,Y.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,s.sort===`size`||s.sort===`items`?e.folderSizes:null,s.sort===`size`||s.sort===`items`?e.counts:null,kt,Ht,Vt,Ie,s.sort,s.sortDescending,L,ne],i=r=>{let i=r.isDirectory?ua(Ie,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:kt?bi(a,Ht):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:ne.has(r.fullPath)}},a=Ut.current,o=a!==null&&r.length===a.shape.length&&r.every((e,t)=>e===a.shape[t]),c=a!==null&&o&&a.entries.length<=e.entries.length&&(a.entries.length===0||a.entries[0]===e.entries[0]&&a.entries[a.entries.length-1]===e.entries[a.entries.length-1]),l=e.ordered&&(s.sort===`modified`||s.sort===`created`),u=$c(s,e,L),d;if(c&&a!==null){let t=[];for(let n=a.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);kt&&Vt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?a.rows:[...a.rows,...t]:t.length>4e3?el([...a.rows,...t],s,e,L):tl(a.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!kt||Vt===`dim`||e.ranges!==null);d=l?t:el(t,s,e,L)}return Ut.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,s.sort===`size`||s.sort===`items`?e?.folderSizes:null,s.sort===`size`||s.sort===`items`?e?.counts:null,kt,Ht,Vt,Ie,s.sort,s.sortDescending,L,ne]);lt.current=H,(0,Y.useEffect)(()=>{Me!==0&&at(new Set(lt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Me]);let Wt=Math.max(40,s.iconSize+20),Gt=(Ne!==void 0||Pe!==void 0)&&!kt?Math.max(H.length,e?.total??0):H.length,Kt=Math.min(Math.max(0,Math.floor(qe.top/Wt)-4),Gt),qt=Math.min(Gt,Kt+Math.ceil(qe.height/Wt)+10),U=Math.min(qt,H.length),Jt=(0,Y.useMemo)(()=>H.slice(Math.min(Kt,H.length),U),[H,Kt,U]),Yt=Math.max(0,qt-Math.max(Kt,H.length));(0,Y.useEffect)(()=>{H.length===0||Gt<=H.length||(Kt>=H.length?Pe?Pe():Ne?.():qt>=H.length&&Ne?.())},[Ne,Pe,H.length,Gt,Kt,qt]),(0,Y.useEffect)(()=>{let e=Ue.current;if(!e||s.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),R({top:0,height:e.clientHeight});let t=()=>R(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[s.mode]),(0,Y.useEffect)(()=>{R(e=>({...e,top:0})),Ue.current&&Ue.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,Y.useEffect)(()=>{if(a.currentPath){if(s.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===a.currentPath),t=Ue.current;if(e<0||!t)return;let n=e*Wt;(n<t.scrollTop||n+Wt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Le.current?.scrollIntoView({block:`nearest`})}},[a.currentPath,s.mode,H,Wt]);let[Xt,Zt]=(0,Y.useState)({section:0,line:0}),[Qt,$t]=(0,Y.useState)({columns:0,header:44,gap:10,margin:22}),en=(0,Y.useRef)(null),tn=s.mode===`grid`,nn=(0,Y.useMemo)(()=>{if(!tn)return[];if(!be)return Ti(H,Di,e=>e.entry);let e=[];for(let t of H){let n=be(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[H,tn,be]);(0,Y.useLayoutEffect)(()=>{let e=Ze.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Qt.margin;$t(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,rn]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let e=Ze.current;if(!e||s.mode!==`grid`)return;let t=new ResizeObserver(()=>rn(e=>e+1));return t.observe(e),()=>t.disconnect()},[s.mode]);let an=(0,Y.useMemo)(()=>{let e=s.gridSize,t=Math.max(1,Qt.columns),{header:n,gap:r,margin:i}=Qt,a=0;return{items:nn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===nn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[nn,Qt,s.gridSize]),on=(0,Y.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=an;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Xt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Xt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[an,Xt]),sn=(0,Y.useRef)(null);(0,Y.useLayoutEffect)(()=>{let e=Ze.current,t=en.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=pl(an,Math.max(0,r-e.clientHeight/2));Zt(e=>e.section===i.section&&e.line===i.line?e:i)},[an.columns,an.tile,an.header,an.gap,an.margin]),(0,Y.useLayoutEffect)(()=>{let e=sn.current,t=Ze.current,n=en.current;if(sn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Xt]);let cn=(0,Y.useRef)(0),ln=(0,Y.useCallback)(e=>{cn.current===0&&(cn.current=requestAnimationFrame(()=>{cn.current=0;let t=en.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=on;if(r<a-2||r+i*1.5>a+o){let e=pl(an,Math.max(0,r-i));Zt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Ne?.()}))},[an,on,Ne]);(0,Y.useEffect)(()=>()=>{We.current!==0&&cancelAnimationFrame(We.current),cn.current!==0&&cancelAnimationFrame(cn.current)},[]);let un=(0,Y.useCallback)(e=>{for(let t=0;t<an.items.length;t++){let n=an.items[t].section.items.findIndex(t=>m(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/an.columns),i=an.items[t].start+(r>0?an.header+r*(an.tile+an.gap):0);return sn.current={top:i},Zt({section:t,line:r}),!0}return!1},[an]),dn=(0,Y.useCallback)(e=>{let t=e.filter(e=>H.some(t=>m(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=H.findIndex(e=>m(e.entry.fullPath,n));return at(new Set(t)),Je.current=n,s.mode===`list`&&Ue.current&&r>=0?Ue.current.scrollTo({top:Math.max(0,r*Wt-Ue.current.clientHeight/2),behavior:`instant`}):un(n),!0},[H,Wt,s.mode,un]);(0,Y.useEffect)(()=>{let e=Re.current;e&&e.length!==0&&dn(e)&&(Re.current=null)},[dn]);let fn=(0,Y.useRef)(0);(0,Y.useEffect)(()=>{F&&m(F.directory,e?.path??``)&&F.token!==fn.current&&dn(F.paths)&&(fn.current=F.token)},[F,e?.path,dn]),(0,Y.useEffect)(()=>{sn.current=null,Zt({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,Y.useEffect)(()=>{Xt.section<nn.length||(sn.current=null,Zt({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`}))},[nn.length,Xt.section]),(0,Y.useEffect)(()=>{a.currentPath&&s.mode===`grid`&&un(a.currentPath)},[a.currentPath,un,s.mode]);let pn=(0,Y.useMemo)(()=>c?H.filter(e=>!e.entry.isDirectory&&Ci(e.entry.name)):[],[H,c]),mn=pn.length,hn=(0,Y.useMemo)(()=>pn.map(e=>e.entry.fullPath),[pn]),gn=(0,Y.useMemo)(()=>pn.slice(0,nt),[pn,nt]),_n=(0,Y.useMemo)(()=>c?Ti(gn,wi,e=>e.entry):[],[gn,c]),vn=(0,Y.useMemo)(()=>_n.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[_n]),yn=hn.filter(e=>it.has(e)).length,bn=hn.length>0&&yn===hn.length,xn=yn>0&&!bn;(0,Y.useEffect)(()=>{rt(Rc),ze.current=null,window.clearTimeout(Be.current)},[e?.path]),(0,Y.useEffect)(()=>{c&&s.mode===`list`||(Ye.current=!1)},[c,s.mode]);let Sn=(0,Y.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),Cn=(0,Y.useMemo)(()=>tn?nn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Sn,[Sn,tn,nn]),wn=H.length>0&&it.size>=H.length,Tn=it.size>0&&!wn,En=!Fe||kt||(e?.entries.length??0)>=(e?.total??0),Dn=e=>{if(ke)return;if(!En){ze.current=e,Fe?.(),window.clearTimeout(Be.current),Be.current=window.setTimeout(()=>{ze.current&&(ze.current=null,at(new Set(lt.current.map(e=>e.entry.fullPath))))},zc);return}let t=e===`rows`?Sn:hn;window.clearTimeout(Be.current),ze.current=null,at(new Set(t)),Je.current=t[0]??null};(0,Y.useEffect)(()=>{let e=ze.current;if(!e||!En)return;window.clearTimeout(Be.current),ze.current=null;let t=e===`rows`?H.map(e=>e.entry.fullPath):hn;at(new Set(t)),Je.current=t[0]??null},[hn,H,En]);let On=()=>{ke||(wn?Fn():Dn(`rows`))},kn=(0,Y.useCallback)((e,t)=>{ke||e.length===0||(at(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Je.current=e[0]??null))},[ke]),An=e?.path??``,jn=(0,Y.useCallback)((e,t)=>{if(ke){Je.current=t,at(new Set([t]));return}let n=e.ctrlKey||e.metaKey;at(r=>{if(e.shiftKey&&Je.current!==null){let e=Sn.indexOf(Je.current),i=Sn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Sn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Je.current=t,e}return Je.current=t,new Set([t])})},[Sn,ke]),Mn=(0,Y.useCallback)((e,t)=>{Xe.current=!1,jn(e,t)},[jn]),Nn=(0,Y.useCallback)((e,t)=>{Xe.current=!0,jn(e,t)},[jn]),Pn=(0,Y.useCallback)(e=>{ke?(Je.current=e,at(new Set([e]))):(Je.current=e,at(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[ke]),Fn=(0,Y.useCallback)(()=>{Je.current=null,Xe.current=!1,ze.current=null,window.clearTimeout(Be.current),at(new Set)},[]);(0,Y.useEffect)(()=>{if(je===0||!Ae||St.current===je||!e?.entries.some(e=>e.fullPath===Ae))return;St.current=je,Je.current=Ae,at(new Set([Ae])),bt({path:Ae,value:oe(Ae)});let t=H.findIndex(e=>e.entry.fullPath===Ae),n=Ue.current;if(!(t<0||!n)){if(s.mode===`list`){let e=t*Wt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Ae)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ue,e,Ae,je,Wt,H,s.mode]),(0,Y.useEffect)(()=>{if(!yt)return;let e=H.findIndex(e=>e.entry.fullPath===yt.path),t=Ue.current;if(!(e<0||!t)){if(s.mode===`list`){let n=e*Wt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(yt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ue,yt,Wt,H,s.mode]);let In=(0,Y.useCallback)(()=>dt(null),[]),Ln=(0,Y.useCallback)((e,t)=>{oa(I,e.fullPath)||(e.isDirectory?p(e.fullPath,$r(t)):h?.(e.fullPath,$r(t)))},[I,p,h]),Rn=(0,Y.useCallback)((e,t,n)=>{oa(I,e.fullPath)||z({entry:e,x:t,y:n})},[I]),zn=(0,Y.useRef)(null),Bn=(0,Y.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=it.has(n)?[...it]:[n];r.some(e=>oa(I,e))?e.preventDefault():yc(e,r)},[I,it]),Vn=(0,Y.useCallback)(e=>{if(!mc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);zn.current=t?.dataset.directory===`true`?t.dataset.path??An:An,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[An]),Hn=(0,Y.useCallback)(e=>{if(P)return;let{paths:t,move:n}=hc(e),r=zn.current??An;zn.current=null,t.length!==0&&re&&(e.preventDefault(),re(t,r,!e.ctrlKey&&n))},[An,re,P]),Un=(0,Y.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),P||oa(I,t??An)||!t&&!N||t&&oa(I,t))return;let n=ct.current;t&&!n.has(t)&&at(new Set([t])),t&&(Je.current=t);let r=t?n.has(t)?[...n]:[t]:[];dt({x:e.clientX,y:e.clientY,paths:r,background:!t}),br().then(Dt,()=>Dt(!1))},[N,I,An]),Wn=(0,Y.useCallback)(()=>C?.(),[C]),Gn=(e,t)=>{Je.current=e,at(new Set([e])),t&&bt({path:e,value:oe(e)}),Wn()},Kn=pt&&(0,$.jsx)($a,{initialDirectory:An,initialName:pt.name,onCancel:()=>mt(null),onCompress:async e=>{let t=await Ar(pt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(wa(t.error??L(`could_not_create_the_archive`)),!1):(Gn(t.path,!1),!0)}}),qn=ht&&(0,$.jsx)(ho,{confirmLabel:L(`git_commit`),initial:``,onCancel:()=>gt(null),onConfirm:e=>{let t=ht;gt(null),Na(An,e,t).then(e=>{e.ok?Wn():wa(e.message??L(`git_operation_failed`))})},title:L(`git_commit_message`)}),Jn=async(e,t=!1)=>{let n=e.filter(e=>!oa(I,e));if(n.length===0)return;let r=t;if(e.some(fe)){let t=[];for(let n of e)if(!fe(n))t.push(n);else{if(lt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){wa(L(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await ai(n))}catch(e){wa(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Nr(n,r)&&(Dt(!0),E?.())},Yn=async e=>{if(!e||oa(I,e))return;let t=await Rr(e);t.cancelled||(t.ok?(Re.current=t.created,Wn(),pe?.()):wa(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},Xn=async(e,t=!1)=>{if(!An)return;let n=e===null?await wr(An,t):await kr(An,e);!n.ok||n.path===null?wa(n.error??L(`could_not_create_the_item`)):(Je.current=n.path,at(new Set([n.path])),bt({path:n.path,value:oe(n.path)}),Wn())},Zn=e=>{oa(I,e.fullPath)||(at(new Set([e.fullPath])),Je.current=e.fullPath,bt({path:e.fullPath,value:e.name}))},Qn=(0,Y.useCallback)(e=>bt(t=>t&&{...t,value:e}),[]),$n=(0,Y.useCallback)(()=>bt(null),[]),er=(0,Y.useCallback)(async()=>{let e=xt.current;if(bt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=lt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||oa(I,e.path))return;let r=await K(e.path,t);r.ok?(Fn(),r.path&&T?.(e.path,r.path),Wn(),window.setTimeout(()=>Wn(),250)):wa(r.error??L(`could_not_rename_the_entry`))},[I,Fn,T,Wn,L]),tr=async(e,t=!1)=>{let n=e.filter(e=>!oa(I,e));if(n.length===0||(t||me)&&!await nr(n,t))return;let r=t,i=await jr(n,r);if(!i.ok&&i.needsPermanent){if(!await nr(n,!0))return;r=!0,i=await jr(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await rr(n,r,i.running??[],!1))return;i=await jr(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await rr(n,r,i.running??[],!0);else if(i.ok)Fn(),Wn();else{if(i.cancelled){Wn();return}wa(i.error??L(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},nr=(0,Y.useCallback)((e,t)=>new Promise(n=>vt({paths:e,permanent:t,resolve:n})),[]),rr=(0,Y.useCallback)((e,t,n,r)=>new Promise(i=>vt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),ir=(0,Y.useCallback)(e=>{vt(t=>(t?.resolve(e),null))},[]),ar=(0,Y.useCallback)(()=>Xe.current&&$e.current!==null,[]),or=(0,Y.useCallback)(()=>ar()?vn:Cn,[ar,vn,Cn]),sr=(0,Y.useCallback)(e=>{let t=ar(),n=t?$e.current:s.mode===`grid`?Ze.current:Ue.current;if(!n||!t&&s.mode===`list`&&(e===`left`||e===`right`))return;let r=or();if(r.length===0)return;let i=Je.current&&r.includes(Je.current)?Je.current:it.size===1?[...it][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=o?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Jc(a,o.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(at(new Set([u])),Je.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[or,it,ar,s.mode]);(0,Y.useEffect)(()=>{if(!ee||ut)return;let e=e=>{if(Zr(e.target))return;B.current?.();let t=zr(e),n=[...it],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),sr(t.slice(5));else if(t===`home`||t===`end`){let n=or();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];at(new Set([r])),Je.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(b,`copy`,t)&&i(()=>{n.length>0&&Jn(n)}),!P&&J(b,`duplicate`,t)&&i(()=>{n.length!==0&&An&&cr(n,An,!1).then(e=>{e.ok&&(e.created.length>0&&at(new Set(e.created)),Wn())})}),J(b,`cut`,t)&&i(()=>{n.length>0&&Jn(n,!0)}),!P&&J(b,`paste`,t)&&i(()=>void Yn(An)),!P&&J(b,`delete`,t)&&i(()=>{n.length>0&&tr(n)}),!P&&J(b,`deletePermanently`,t)&&i(()=>{n.length>0&&tr(n,!0)}),J(b,`selectAll`,t)&&i(()=>{Dn(Ye.current&&c&&hn.length>0?`previews`:`rows`)}),J(b,`invertSelection`,t)&&i(()=>{at(new Set(Sn.filter(e=>!it.has(e)))),Je.current=Sn[0]??null}),!P&&J(b,`rename`,t)&&r&&i(()=>void Zn(r)),J(b,`open`,t)&&r&&!oa(I,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):h?.(r.fullPath)}),!P&&J(b,`newFolder`,t)&&i(()=>void Xn(null)),!P&&J(b,`terminal`,t)&&i(()=>void Cr(An)),!P&&J(b,`properties`,t)&&i(()=>void gr(n.length>0?n:An?[An]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Sn,I,Jn,Xn,An,ee,ut,p,h,or,Yn,hn,P,tr,Zn,H,it,b,c,sr]);let lr=_t?.running?(0,$.jsx)(Co,{confirmLabel:_t.permanent?L(`delete`):L(`move`),message:_t.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:hl(_t.programs),target:_t.paths.length===1?L(`this_item`):L(`count_items`,{count:_t.paths.length})}):L(`programs_are_using_target_continue`,{programs:hl(_t.programs),target:_t.paths.length===1?L(`this_item`):L(`count_items`,{count:_t.paths.length})}),onCancel:()=>ir(!1),onConfirm:_t.blocked?void 0:()=>ir(!0),programs:_t.programs??[]}):_t?(0,$.jsx)(fo,{confirmLabel:_t.permanent?L(`delete`):L(`move`),danger:_t.permanent,message:_t.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:_t.paths.length===1?L(`this_item`):L(`count_items`,{count:_t.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:_t.paths.length===1?L(`this_item`):L(`count_items`,{count:_t.paths.length})}),onCancel:()=>ir(!1),onConfirm:()=>ir(!0),open:!0,title:_t.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,W=(0,Y.useMemo)(()=>{if(!e||it.size===0)return null;let t=Sn.find(e=>it.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[Sn,e,H,it]),ur=(0,Y.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:oe(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:o(t)},{label:L(`items`),value:r(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),dr=(0,Y.useMemo)(()=>{if(!W||!e)return null;let t=W.isDirectory?e.folderSizes[W.name]:void 0,n=e.tags[W.name]??[],r=W.name.lastIndexOf(`.`),i=r>0&&r<W.name.length-1?W.name.slice(r+1).toUpperCase():`—`;return{name:W.name,path:W.fullPath,isDirectory:W.isDirectory,size:W.size,modified:W.modified,created:W.created,fields:[{label:L(`type`),value:pa(W.name,W.isDirectory,W.linkTarget,L)},...W.isDirectory&&e.repositories?.includes(W.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...W.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:W.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:W.fullPath},{label:L(`size`),value:W.isDirectory?t===void 0?`—`:o(t):o(W.size)},...W.isDirectory?[{label:L(`items`),value:`${e.counts[W.name]??`—`}`}]:[],{label:L(`modified`),value:De(W.modified),time:W.modified},{label:L(`created`),value:De(W.created),time:W.created},{label:L(`link_status`),value:W.linkTarget==null?W.linkCount>1?L(`hard_link`):`—`:W.linkValid?`ok`:L(`broken`)},...W.linkTarget?[{label:L(`target`),value:W.linkTarget}]:[],...W.linkCount>1?[{label:L(`links`),value:String(W.linkCount)}]:[],{label:L(`attributes`),value:[W.isHidden?L(`hidden`):``,W.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,W,L]),fr=ut?.paths.length===1?ut.paths[0]:null,pr=fr?H.find(e=>e.entry.fullPath===fr)?.entry:void 0,mr=pr?{path:pr.fullPath,isDirectory:pr.isDirectory}:null,hr=(0,Y.useMemo)(()=>{let e=new Map(H.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(ut?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[ut,H]),_r=dr??ur,vr=(0,Y.useRef)(_e);vr.current=_e,(0,Y.useEffect)(()=>{vr.current?.(_r)},[_e,_r]);let yr=ge&&_r&&(0,$.jsx)(Vo,{info:_r,onWidth:Tt,selectionNote:it.size>1?r(L,it.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:he,videoAutoplay:j,width:Ct});return n&&!e?(0,$.jsx)(lu,{children:(0,$.jsx)(du,{children:n})}):!e&&!t?(0,$.jsx)(lu,{children:(0,$.jsx)(uu,{children:L(`nothing_selected`)})}):s.mode===`grid`?(0,$.jsxs)(Ml,{onPointerDown:ve,children:[(0,$.jsxs)(Nl,{children:[(0,$.jsxs)(i,{ref:Ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Fn()},onContextMenu:e=>Un(e),onDragOver:Vn,onDragStart:Bn,onDrop:Hn,onScroll:e=>{let t=e.currentTarget;xe?.(t),ln(t)},children:[v&&H.length>0&&(0,$.jsxs)(te,{children:[(0,$.jsx)(Ee,{$checked:!ke&&wn,$partial:!ke&&Tn,"aria-label":L(wn?`select_none`:`select_all`),disabled:ke,onClick:e=>{e.stopPropagation(),On()},title:L(wn?`select_none`:`select_all`),type:`button`,children:wn?(0,$.jsx)(Qe,{size:10}):Tn?(0,$.jsx)(ae,{}):null}),(0,$.jsx)(`span`,{children:L(wn?`select_none`:`select_all`)})]}),t&&!e?(0,$.jsx)(A,{$size:s.gridSize,children:(0,$.jsx)(bl,{size:s.gridSize})}):(0,$.jsxs)(`div`,{ref:en,children:[(0,$.jsx)(Ll,{"aria-hidden":`true`,style:{height:on.top}}),(0,$.jsx)(Sl,{busyPaths:I,counts:e?.counts,currentPath:kt?a.currentPath:null,groups:on.parts,gridSize:s.gridSize,innerRef:Le,onContextMenu:Un,onOpen:p,onOpenFile:h,onRenameCancel:$n,onRenameChange:Qn,onRenameCommit:er,onSelect:Mn,onToggle:Pn,onTogglePaths:ke?void 0:kn,openOnSingleClick:y,renaming:yt,searching:kt,selected:it,showCheckboxes:v,showTarget:jt}),(0,$.jsx)(Ll,{"aria-hidden":`true`,style:{height:Math.max(0,on.total-on.top-on.height)}})]}),!t&&e&&H.length===0&&(0,$.jsx)(cu,{children:(0,$.jsx)(uu,{children:n??(kt&&a.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})}),M]}),ut&&(0,$.jsx)(Ua,{canPaste:Et,directory:An,platform:O,allowCompression:!0,menu:ut,onAddToTray:ie,onAddFavorite:se,onRemoveFavorite:ce,favoritePaths:k,onExtractArchive:le,onOpenAsArchive:ue,onAddToStartMenu:de,onArchiveCreated:Gn,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Wn,onGitCommit:gt,onClose:In,onCompressTo:(e,t)=>mt({paths:e,name:t}),onCopy:Jn,onCreateFile:e=>void Xn(e),onCreateFolder:e=>void Xn(null,e),onDelete:tr,onOpen:p,onOpenFile:h,onPaste:Yn,onRefresh:Wn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Zn(t)},shortcuts:b,target:mr,targets:hr}),Kn,qn,lr]}),yr]}):(0,$.jsxs)(Ml,{onPointerDown:ve,children:[(0,$.jsxs)(Nl,{children:[(0,$.jsxs)(Pl,{"data-scrollbar":`none`,onScroll:e=>{Ue.current&&Ue.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ue.current.scrollLeft=e.currentTarget.scrollLeft)},ref:He,style:{gridTemplateColumns:Nt},children:[(0,$.jsxs)(Dl,{ref:Ft,children:[v&&(0,$.jsx)(Ee,{$checked:!ke&&wn,$partial:!ke&&Tn,"aria-label":L(wn?`select_none`:`select_all`),disabled:ke,onClick:e=>{e.stopPropagation(),On()},title:L(wn?`select_none`:`select_all`),type:`button`,children:wn?(0,$.jsx)(Qe,{size:10}):Tn?(0,$.jsx)(ae,{}):null}),(0,$.jsxs)(Fl,{onClick:()=>d(`name`),type:`button`,children:[L(`name`),qc(s,`name`)]}),(0,$.jsx)(kl,{"aria-label":L(`resize_column`),onDoubleClick:()=>At[0]&&zt(At[0].id),onPointerDown:Lt,role:`separator`})]}),At.map((e,t)=>(0,$.jsxs)(Ol,{children:[(0,$.jsxs)(Fl,{onClick:()=>d(e.id),type:`button`,children:[L(e.label),qc(s,e.id)]}),t<At.length-1&&(0,$.jsx)(kl,{"aria-label":L(`resize_column`),onDoubleClick:()=>zt(e.id),onPointerDown:e=>Rt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(Il,{onClick:e=>{e.target===e.currentTarget&&Fn()},onContextMenu:e=>Un(e),onDragOver:Vn,onDragStart:Bn,onDrop:Hn,onScroll:e=>{let t=e.currentTarget;He.current&&He.current.scrollLeft!==t.scrollLeft&&(He.current.scrollLeft=t.scrollLeft),Ke.current=t,We.current===0&&(We.current=requestAnimationFrame(()=>{We.current=0;let e=Ke.current;e&&R(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ue,children:[t&&!e?(0,$.jsx)(vl,{template:Nt,columns:At.length}):(0,$.jsxs)($.Fragment,{children:[Kt>0&&(0,$.jsx)(`div`,{style:{height:Kt*Wt}}),Jt.map(t=>{let n=t.entry.fullPath;return(0,$.jsx)(wl,{busy:oa(I,n),current:kt&&n===a.currentPath,dim:kt&&t.ranges===null,height:Wt,iconSize:s.iconSize,innerRef:Le,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Un,onOpen:Ln,onRenameCancel:$n,onRenameChange:Qn,onRenameCommit:er,onSelect:Mn,onTagEdit:Rn,onToggle:Pn,openOnSingleClick:y,renaming:yt?.path===n?{value:yt.value}:null,row:t,selected:it.has(n),showCheckboxes:v,showTarget:jt,template:Nt,visible:At},n)}),Yt>0&&Array.from({length:Yt},(e,t)=>(0,$.jsx)(yl,{height:Wt},`pending-${t}`)),qt<Gt&&(0,$.jsx)(`div`,{style:{height:(Gt-qt)*Wt}})]}),!t&&e&&H.length===0&&(0,$.jsx)(lu,{children:(0,$.jsx)(uu,{children:n??(kt&&a.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})})]}),c&&pn.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(we,{onDoubleClick:tt.reset,onPointerDown:tt.onPointerDown,onPointerMove:tt.onPointerMove,onPointerUp:tt.onPointerUp,title:L(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(S,{onPointerEnter:()=>{Ye.current=!0},onPointerLeave:()=>{Ye.current=!1},style:{height:tt.height},children:[(0,$.jsxs)(D,{children:[v&&!ke&&hn.length>0&&(0,$.jsx)(Ee,{$checked:bn,$partial:xn,"aria-label":L(bn?`select_none`:`select_all`),disabled:ke,onClick:e=>{e.stopPropagation(),bn?(ze.current=null,kn(hn,!1)):Dn(`previews`)},title:L(bn?`select_none`:`select_all`),type:`button`,children:bn?(0,$.jsx)(Qe,{size:10}):xn?(0,$.jsx)(ae,{}):null}),L(`preview`),(0,$.jsx)(w,{children:mn>nt?`${gn.length} / ${mn}`:mn})]}),(0,$.jsx)(i,{ref:$e,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Fn()},onContextMenu:e=>Un(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||rt(e=>e<mn?Math.min(mn,e+Rc):e)},children:(0,$.jsx)(Sl,{busyPaths:I,counts:e?.counts,currentPath:kt?a.currentPath:null,groups:_n,gridSize:s.gridSize,onContextMenu:Un,onOpen:p,onOpenFile:h,onSelect:Nn,onToggle:Pn,onTogglePaths:ke?void 0:kn,openOnSingleClick:y,searching:kt,selected:it,showCheckboxes:v,showTarget:jt})})]})]}),et&&e&&(0,$.jsx)(ec,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.(et.entry.name,e,t),onClose:()=>z(null),tags:e.tags[et.entry.name]??[],x:et.x,y:et.y}),ut&&(0,$.jsx)(Ua,{canPaste:Et,directory:An,platform:O,allowCompression:!0,menu:ut,onAddToTray:ie,onAddFavorite:se,onRemoveFavorite:ce,favoritePaths:k,onExtractArchive:le,onOpenAsArchive:ue,onAddToStartMenu:de,onArchiveCreated:Gn,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Wn,onGitCommit:gt,onClose:In,onCompressTo:(e,t)=>mt({paths:e,name:t}),onCopy:Jn,onCreateFile:e=>void Xn(e),onCreateFolder:e=>void Xn(null,e),onDelete:tr,onOpen:p,onOpenExternally:_,onOpenFile:h,onSelectEntry:g,onPaste:Yn,onRefresh:Wn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Zn(t)},shortcuts:b,target:mr,targets:hr}),Kn,qn,lr]}),yr]})}function qc(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Jc(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Yc=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Xc(e,t,n,r){switch(t.sort){case`type`:return pa(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Zc(e,t){return e(t===`move`?`moving`:`deleting`)}function Qc(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function $c(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Xc(r.entry,e,t,n),o=Xc(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Yc.compare(String(a),String(o));return e.sortDescending?-s:s}}function el(e,t,n,r){let i=new Map(e.map(e=>[e,Xc(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Yc.compare(String(r),String(a));return t.sortDescending?-o:o})}function tl(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}function nl(e,t,n,r,i){switch(e){case`type`:return pa(t.name,t.isDirectory,t.linkTarget,i);case`size`:return gl(t,n);case`modified`:return De(t.modified);case`created`:return De(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function rl(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function il(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(rl(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function al(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function ol(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function sl(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(rl(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${ol(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${ol(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function cl(e,t){return`${e(`git_changes_inside`)}\n${sl(e,t)}`}function ll({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(su,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var ul=new WeakMap,dl=new Map;function fl(e){let t=dl.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=ul.get(n.target);ul.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),dl.set(e,t)),t}function pl(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function ml(e,t,n){let r=fl(n);return ul.set(e,t),r.observe(e),()=>{ul.delete(e),r.unobserve(e)}}function hl(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function gl(e,t){if(!e.isDirectory)return o(e.size);let n=t[e.name];return n===void 0?`—`:o(n)}function _l({entry:e,size:t=18}){let n=V(),r=(0,Y.useRef)(null),[i,a]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return ml(e,()=>a(!0),`250px`)}},[i]);let o=Xn(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Bn(s);return(0,$.jsxs)(Tl,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)(Gr,{name:e.iconSource.slice(5),size:t}):c?(0,$.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,$.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,$.jsx)(st,{size:t}):(0,$.jsx)(Gr,{name:q(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(El,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(Vt,{size:Math.max(8,Math.round(t*.52))})})]})}function vl({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(Rl,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(Hl,{children:[(0,$.jsx)(Bl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Bl,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)(Bl,{style:{width:t%2==0?44:92}},t))]},r))})}function yl({height:e}){return(0,$.jsxs)(zl,{style:{height:e},children:[(0,$.jsx)(Bl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Bl,{style:{width:`34%`}})]})}function bl({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,$.jsxs)(l,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(ie,{children:(0,$.jsx)(Bl,{style:{height:e,width:e}})}),(0,$.jsx)(h,{children:(0,$.jsx)(Bl,{style:{height:9,width:`${t}%`}})})]},n))})}var xl=(0,Y.memo)(function({row:e,busy:t,current:r,dim:i,iconSize:a,itemCount:s,showTarget:c,innerRef:u,selected:d,showCheckboxes:f,openOnSingleClick:p,renaming:m,onRenameChange:h,onRenameCommit:g,onRenameCancel:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onOpenFile:S}){let C=V(),w=la(),T=!e.entry.isDirectory&&Ci(e.entry.name),te=(0,Y.useRef)(null),[E,D]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{if(!T||E)return;let e=te.current;if(e){if(!(`IntersectionObserver`in window))D(!0);else return ml(e,()=>D(!0),`400px`)}},[T,E]);let ne=Qn(T&&E?e.entry.fullPath:null,192,e.entry.modified),[re,O]=(0,Y.useState)(!1),ae=T&&ne!==null&&!re,oe=e.entry.fullPath,se=n=>{t||(e.entry.isDirectory?x(oe,$r(n)):S?.(oe,$r(n)))};return(0,$.jsxs)(l,{$busy:t!==null,$current:r,$dim:i,$image:ae,$selected:d,onClick:e=>{v(e,oe),p&&se(e)},onContextMenu:e=>b(e,oe),onDoubleClick:e=>{p||se(e)},ref:e=>{te.current=e,r&&u&&(u.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":oe,draggable:!m&&!t,children:[f&&(0,$.jsx)(Al,{$checked:d,onClick:e=>{e.stopPropagation(),y(oe)},onDoubleClick:e=>e.stopPropagation(),title:C(d?`deselect`:`select`),type:`button`,children:d&&(0,$.jsx)(Qe,{size:10})}),(0,$.jsxs)(ie,{children:[ae?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>O(!0),src:ne}):(0,$.jsx)(ee,{children:e.place&&w.useIcons?(0,$.jsx)(ds,{place:e.place,size:a}):(0,$.jsx)(_l,{entry:e.entry,size:a})}),e.git&&(0,$.jsx)(Yl,{code:e.git,mark:!0,title:e.entry.isDirectory?cl(C,e.git):sl(C,e.git)}),e.repository&&(0,$.jsx)(Gl,{title:C(`git_repository`),children:(0,$.jsx)(mt,{size:9})})]}),(0,$.jsxs)(jl,{children:[m?(0,$.jsx)(Cl,{onCancel:()=>_?.(),onChange:e=>h?.(e),onCommit:()=>g?.(),value:m.value}):(0,$.jsx)(n,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)(ll,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(ve,{tone:`amber`,title:C(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Vt,{size:9}),C(`encrypted`)]}),t&&(0,$.jsxs)(ve,{gap:4,tone:`danger`,title:Qc(C,t),children:[(0,$.jsx)(Wl,{}),Zc(C,t)]}),e.cut&&(0,$.jsxs)($l,{tone:`accent`,title:C(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(at,{size:9}),C(`cut`)]}),(0,$.jsx)(qe,{children:e.entry.isDirectory?s===void 0?pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C):C(`type_count_items`,{type:pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),count:s}):C(`type_size`,{type:pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),size:o(e.entry.size)})}),c&&e.entry.linkTarget&&(0,$.jsxs)(tu,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(en,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Sl({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:o,currentPath:c,innerRef:l,selected:u,showCheckboxes:d,openOnSingleClick:f,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:ee,onRenameCommit:x,onRenameCancel:S}){let C=V();return(0,$.jsx)($.Fragment,{children:t.map(t=>{let w=t.items.map(e=>e.entry.fullPath),T=w.filter(e=>u.has(e)).length,te=w.length>0&&T===w.length,E=T>0&&!te,D=t.total!==void 0&&t.items.length<t.total;return(0,$.jsxs)(a,{children:[t.headerShown!==!1&&(0,$.jsxs)(se,{children:[d&&_&&!D&&w.length>0&&(0,$.jsx)(Ee,{$checked:te,$partial:E,"aria-label":C(te?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(w,!te)},title:C(te?`select_none`:`select_all`),type:`button`,children:te?(0,$.jsx)(Qe,{size:10}):E?(0,$.jsx)(ae,{}):null}),C(t.label),(0,$.jsx)(He,{children:t.total??t.items.length}),(0,$.jsx)(s,{})]}),(0,$.jsx)(A,{$size:n,children:t.items.map(t=>(0,$.jsx)(xl,{busy:oa(e,t.entry.fullPath),current:o&&t.entry.fullPath===c,dim:o&&t.ranges===null,iconSize:p(n),innerRef:l,itemCount:r?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:f,onRenameCancel:S,onRenameChange:ee,onRenameCommit:x,renaming:m?.path===t.entry.fullPath?m:null,row:t,selected:u.has(t.entry.fullPath),showCheckboxes:d,showTarget:i},t.entry.fullPath))})]},t.id)})})}function Cl({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(eu,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var wl=(0,Y.memo)(function({row:e,busy:n,current:r,dim:i,selected:a,showCheckboxes:o,showTarget:s,openOnSingleClick:c,iconSize:l,height:u,template:d,visible:f,folderSizes:p,counts:m,tagColors:h,innerRef:g,renaming:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:ee,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=V(),te=la(),E=e.entry.fullPath;return(0,$.jsxs)(Vl,{$busy:n!==null,$current:r,$dim:i,$height:u,$hidden:e.entry.isHidden,$selected:a,onClick:t=>{v(t,E),c&&!n&&ee(e.entry,t)},onContextMenu:e=>b(e,E),onDoubleClick:t=>{!c&&!n&&ee(e.entry,t)},ref:r?g:void 0,style:{gridTemplateColumns:d},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!_&&!n,children:[(0,$.jsxs)(Hl,{children:[o&&(0,$.jsx)(t,{$checked:a,onClick:e=>{e.stopPropagation(),y(E)},onDoubleClick:e=>e.stopPropagation(),title:T(a?`deselect`:`select`),type:`button`,children:a&&(0,$.jsx)(Qe,{size:10})}),e.place&&te.useIcons?(0,$.jsx)(Tl,{children:(0,$.jsx)(ds,{place:e.place,size:l})}):(0,$.jsx)(_l,{entry:e.entry,size:l}),_?(0,$.jsx)(Cl,{onCancel:w,onChange:S,onCommit:C,value:_.value}):(0,$.jsx)(Ul,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)(ll,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(ve,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Vt,{size:9}),T(`encrypted`)]}),n&&(0,$.jsxs)(ve,{gap:4,tone:`danger`,title:Qc(T,n),children:[(0,$.jsx)(Wl,{}),Zc(T,n)]}),e.git&&(0,$.jsx)(Yl,{code:e.git,title:e.entry.isDirectory?cl(T,e.git):sl(T,e.git)}),e.repository&&(0,$.jsxs)(ve,{tone:`violet`,title:T(`git_repository`),children:[(0,$.jsx)(mt,{size:9}),T(`git`)]}),e.cut&&(0,$.jsxs)($l,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(at,{size:9}),T(`cut`)]}),s&&e.entry.linkTarget&&(0,$.jsxs)(tu,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(en,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),f.map(t=>(0,$.jsx)(nu,{children:t.id===`tags`?(0,$.jsx)(ru,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=h?.[e]??`#64748b`;return(0,$.jsx)(iu,{$color:t,$ink:$s(t),children:e},e)}):(0,$.jsx)(au,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(ou,{children:T(`broken`)}):t.id===`modified`?(0,$.jsx)(ba,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(ba,{value:e.entry.created}):nl(t.id,e.entry,p,m,T)},t.id))]})}),Tl=B.span`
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
`,El=B.span`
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
`,Dl=B.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Ol=B.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,kl=B.span`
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
`,Al=B(t)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,jl=B(h)`
    user-select: none;
`,Ml=B.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Nl=B.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Pl=B.div`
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
`,Fl=B.button`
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
`,Il=B.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Ll=B.div`
    flex: none;
`,Rl=B.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,zl=B.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Bl=B.span`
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
`,Vl=B.div`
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
`,Hl=B.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Ul=B.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Wl(){return(0,$.jsx)(Le,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Gl=B.span`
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
`;function Kl(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function ql(e){return`color-mix(in srgb, ${Kl(e)} 62%, var(--text-primary))`}function Jl(e,t){return`color-mix(in srgb, ${Kl(e)} ${t}%, transparent)`}function Yl({code:e,title:t,mark:n=!1}){let r=n?Ql:Zl;return(0,$.jsx)(Xl,{$mark:n,title:t,children:il(e).map(t=>(0,$.jsx)(r,{$tone:al(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Xl=B.span`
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
`,Zl=B.span`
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
`,Ql=B.span`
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
`,$l=B(ve)`
    opacity: 0.85;
`,eu=B.input`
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
`,tu=B.span`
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
`,nu=B.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,ru=B.button`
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
`,iu=B.span`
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
`,au=B.span`
    color: var(--text-muted);
    font-size: 11px;
`,ou=B.span`
    color: #fca5a5;
`,su=B.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,cu=B.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,lu=B.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,uu=B.p`
    font-size: 13px;
    color: var(--text-muted);
`,du=B.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,fu=50,pu=160;function mu({git:e}){let t=V(),n=(0,Y.useRef)(null),i=(0,Y.useRef)(null),a=(0,Y.useRef)(0),o=(0,Y.useRef)(!1),[s,c]=(0,Y.useState)(!1),[l,u]=(0,Y.useState)(null),[d,f]=(0,Y.useState)([]),[p,m]=(0,Y.useState)(!1),[h,g]=(0,Y.useState)(!1),[_,v]=(0,Y.useState)(null),y=hu(e),b=e.detached?t(`git_detached`):e.branch||t(`git`),ee=(0,Y.useCallback)(async(e,n,r)=>{if(!r&&o.current)return;o.current=!0;let i=++a.current;g(!0),v(null);try{let t=await Oa(e,n,fu);if(i!==a.current)return;f(e=>r?t.commits:[...e,...t.commits]),m(t.hasMore)}catch(e){i===a.current&&v(e instanceof Error?e.message:t(`git_log_failed`))}finally{i===a.current&&(o.current=!1,g(!1))}},[t]),x=()=>{let t=n.current?.getBoundingClientRect();t&&(u({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),c(!0),f([]),m(!1),o.current=!1,ee(e.root,0,!0))},S=(0,Y.useCallback)(()=>c(!1),[]),C=(0,Y.useCallback)(()=>{p&&!o.current&&ee(e.root,d.length,!1)},[d.length,e.root,p,ee]);M(n,S,{enabled:s,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,Y.useEffect)(()=>{c(!1)},[e.root]),(0,Y.useEffect)(()=>{let e=i.current;s&&e&&p&&!h&&e.scrollHeight<=e.clientHeight+4&&C()},[s,d.length,p,h,C]);let w=y===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(y===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Su,{$open:s,$state:y,"aria-expanded":s,"data-git-chip":!0,onClick:()=>s?S():x(),ref:n,title:[b,w,e.changed>0?r(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)(mt,{size:11}),(0,$.jsx)(Cu,{children:b}),y===`synced`&&(0,$.jsx)(Tu,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)(Qe,{size:9})}),y===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(Tu,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(Tu,{$state:`pending`,children:[`↓`,e.behind]})]}),y===`local`&&(0,$.jsx)(wu,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(Eu,{children:e.changed})]}),s&&l&&(0,Ka.createPortal)((0,$.jsxs)(Du,{$bottom:l.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:l.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Ou,{children:[(0,$.jsxs)(P,{children:[(0,$.jsx)(mt,{size:12}),t(`git`)]}),(0,$.jsx)(Pe,{"aria-label":t(`close`),onClick:S,title:t(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),(0,$.jsx)(ku,{title:e.root,children:e.root}),(0,$.jsxs)(Au,{children:[(0,$.jsxs)(ju,{title:b,children:[(0,$.jsx)(mt,{size:10}),b]}),e.upstream&&(0,$.jsxs)(Mu,{children:[`→ `,e.upstream]}),(0,$.jsxs)(Nu,{$state:y,children:[y===`synced`&&(0,$.jsx)(Qe,{size:9}),w]})]}),e.changed>0&&(0,$.jsxs)(Pu,{children:[(0,$.jsx)(Fu,{}),r(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)(Iu,{children:[t(`commits`),d.length>0&&(0,$.jsxs)(Lu,{children:[d.length,p?`+`:``]})]}),(0,$.jsxs)(Ru,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-pu&&C()},ref:i,children:[d.length===0&&!_&&(0,$.jsx)(Ju,{children:t(h?`git_loading_commits`:`no_commits_yet`)}),d.map(e=>(0,$.jsx)(_u,{commit:e},e.hash)),h&&d.length>0&&(0,$.jsx)(Zu,{children:t(`git_loading_commits`)}),_&&(0,$.jsxs)(Yu,{children:[(0,$.jsx)(`span`,{children:_}),(0,$.jsx)(Xu,{onClick:()=>void ee(e.root,d.length,d.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function hu(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function gu(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function _u({commit:e}){let t=gu(e),n=t.slice(0,2);return(0,$.jsxs)(zu,{children:[(0,$.jsxs)(Bu,{children:[(0,$.jsx)(Vu,{title:e.hash,children:e.short}),(0,$.jsx)(Hu,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(Uu,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(Wu,{children:`·`}),(0,$.jsx)(ba,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(Gu,{children:[n.map(e=>(0,$.jsx)(Ku,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(qu,{children:[`+`,t.length-n.length]})]})]})]})}function vu(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function yu(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var bu=`#58c982`,xu=`#e7b341`,Su=B.button`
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
`,Cu=B.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wu=B.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${vu(xu)};
`,Tu=B.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>vu(e===`synced`?bu:xu)};
`,Eu=B.span`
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
`,Du=B(Ce)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Ou=B(Ae)`
    gap: 10px;
    padding: 10px 12px;
`,ku=B.div`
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
`,Au=B.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,ju=B.span`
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
`,Mu=B.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nu=B.span`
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
`,Pu=B.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Fu=B.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Iu=B.div`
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
`,Lu=B.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Ru=B(N)`
    flex: 1;
    padding: 0 6px;
`,zu=B.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Bu=B.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Vu=B.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Hu=B.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Uu=B.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Wu=B.span`
    opacity: 0.6;
`,Gu=B.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Ku=B.span`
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
`,qu=B.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Ju=B.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Yu=B.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Xu=B.button`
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
`,Zu=B.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Qu=1500,$u=40;function ed(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function td(){let e=V(),t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(!1),[o,s]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{let e=!0,t=()=>Fn().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Qu);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,Y.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,Y.useCallback)(()=>a(!1),[]);return M(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(ad,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)(od,{$busy:f.length>0,children:(0,$.jsx)(zt,{size:11})}),(0,$.jsx)(sd,{children:h>9?`9+`:h})]}),i&&o&&(0,Ka.createPortal)((0,$.jsxs)(cd,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Ae,{children:[(0,$.jsxs)(P,{children:[(0,$.jsx)(zt,{size:12}),e(`background_tasks`),(0,$.jsx)(Ie,{filled:!0,tone:`count`,children:h})]}),(0,$.jsx)(Pe,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),(0,$.jsxs)(N,{$gap:`8px`,$padding:`10px 12px 12px`,children:[(0,$.jsx)(nd,{busy:!0,glyph:(0,$.jsx)(pd,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,$.jsx)(nd,{glyph:(0,$.jsx)(st,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,$.jsx)(nd,{glyph:(0,$.jsx)(st,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,$.jsx)(nd,{glyph:(0,$.jsx)(zt,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,$.jsx)(nd,{glyph:(0,$.jsx)(Bt,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,$.jsx)(vd,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function nd({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,$.jsxs)(ld,{children:[(0,$.jsxs)(ud,{children:[(0,$.jsxs)(dd,{$active:r===`active`,children:[n,e]}),(0,$.jsx)(fd,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,$u).map(e=>(0,$.jsx)(rd,{busy:i,path:e},e)),t.length>$u&&(0,$.jsxs)(_d,{children:[`+`,t.length-$u]})]})}function rd({path:e,busy:t=!1}){let{name:n,parent:r}=ed(e);return(0,$.jsxs)(md,{$busy:t,title:e,children:[(0,$.jsx)(hd,{children:n}),r&&(0,$.jsx)(gd,{children:r})]})}var id=Ut`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,ad=B.button`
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
`,od=B.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,sd=B.span`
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
`,cd=B(Ce)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,ld=B.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${tn}
`,ud=B.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,dd=B(Ne)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,fd=B(Ie)`
    margin-left: auto;
`,pd=B.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${id} 1.35s ease-in-out infinite;
`,md=B.div`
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
`,hd=B.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gd=B.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_d=B.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,vd=B.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,yd={},bd=!1,xd=new Set;function Sd(e){yd=e;for(let e of xd)e()}async function Cd(){let e=await ri(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Sd(t)}function wd(){bd||(bd=!0,Cd().catch(()=>void 0),U.on(e=>{e.type===`share.peers`&&Cd().catch(()=>void 0)}))}function Td(e){return wd(),xd.add(e),()=>{xd.delete(e)}}var Ed=()=>yd;function Dd(){return(0,Y.useSyncExternalStore)(Td,Ed)}var Od={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},kd=`yafm://`,Ad={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function jd(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Md(e){return`${kd}${e===`home`?`overview`:e}`}function Nd(e){return jd(e)?Ad[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Pd(e){let t=e.trim();if(t.length===0)return null;if(!jd(t))return t;let n=Ad[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Md(n):null}function Fd({location:e,size:t=13}){switch(Nd(e)){case`home`:return(0,$.jsx)(Qt,{size:t});case`settings`:return(0,$.jsx)(xt,{size:t});case`recycle`:return(0,$.jsx)(ot,{size:t});case`gallery`:return(0,$.jsx)(st,{size:t});default:return C(e)?(0,$.jsx)(cn,{size:t}):(0,$.jsx)(st,{size:t})}}function Id(e){return oe(e)}function Ld(){let e=V(),t=Dd();return n=>{let r=Nd(n);return r?e(Od[r]):I(n,t)??Id(n)}}function Rd({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):ne(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Mn(i),o=n?.startsWith(`builtin:`)?Oe(n,t):r??a,s=r===null?i===null?n!==null&&Be(n):u(i):u(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=e?.backgroundBlur??xn().backgroundBlur,l=e?.backgroundSaturation??xn().backgroundSaturation,d=e?.backgroundBrightness??xn().backgroundBrightness;return(0,$.jsx)(_e,{blur:c,brightness:d,saturation:l,url:o,video:s})}function zd({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=V(),s=(0,Y.useRef)(null),[c,l]=(0,Y.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return qa({onCancel:i,initialFocus:s}),(0,Y.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(Ud,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Oi,{children:o(`protected_folder`)}),(0,$.jsx)(Wd,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(Gd,{children:t.map(e=>(0,$.jsxs)(Kd,{children:[(0,$.jsx)(qd,{children:e.path}),(0,$.jsx)(Jd,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(Yd,{children:Bd(o,u,r??!1)}),(0,$.jsx)(Xd,{children:Vd(o,u)}),(0,$.jsx)(Zd,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(ji,{children:[(0,$.jsx)(F,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)(Qd,{disabled:c>0,onClick:a,type:`button`,children:c>0?Hd(o,u,c):Hd(o,u,0)})]})]})}),document.body)}function Bd(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Vd(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Hd(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Ud=B(ki)`
    width: min(560px, 100%);
`,Wd=B.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Gd=B.div`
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
`,Kd=B.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,qd=B.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Jd=B.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Yd=B.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Xd=B.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Zd=B.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Qd=B(he)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function $d(){let e=V(),[t,n]=(0,Y.useState)(null),r=(0,Y.useRef)(null),i=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(Ca(e=>new Promise(t=>{r.current=t,n(e)})),()=>Ca(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return qa({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(ef,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Oi,{children:e(`notice`)}),(0,$.jsx)(tf,{children:t}),(0,$.jsx)(ji,{children:(0,$.jsx)(F,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var ef=B(ki)`
    width: min(440px, 100%);
`,tf=B.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function nf({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=V(),a=(0,Y.useRef)(null),o=(0,Y.useRef)(null),[s,c]=(0,Y.useState)(null);return(0,Y.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,Y.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,Y.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,Ka.createPortal)((0,$.jsxs)(rf,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(li).map(n=>(0,$.jsx)(af,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:li[n](16)},n)),(0,$.jsx)(af,{onClick:async()=>{let e=await Jr(ge);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(gt,{size:13})}),r&&(0,$.jsx)(af,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(tt,{size:12})})]}),document.body)]})}var rf=B.div`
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
    ${$t}
    transform-origin: top left;
`,af=B.button`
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
`,of=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function sf({request:e}){let t=V(),n=(0,Y.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,s]=(0,Y.useState)(`general`),[c,l]=(0,Y.useState)(e.items[0]),[u,d]=(0,Y.useState)(c.name),[f,p]=(0,Y.useState)(vf(c,`ReadOnly`)),[m,h]=(0,Y.useState)(vf(c,`Hidden`)),[g,_]=(0,Y.useState)(vf(c,`Archive`)),[v,y]=(0,Y.useState)(c.unixModeValue??0),[b,ee]=(0,Y.useState)(!1),[x,S]=(0,Y.useState)(null),[C,w]=(0,Y.useState)(null),[T,te]=(0,Y.useState)(!1),E=(0,Y.useRef)(!1),[D,ne]=(0,Y.useState)(null),[re,ie]=(0,Y.useState)(0),[O,ae]=(0,Y.useState)(``),[se,ce]=(0,Y.useState)([]),[k,le]=(0,Y.useState)({}),[A,ue]=(0,Y.useState)(!1),[de,fe]=(0,Y.useState)(!1),[pe,me]=(0,Y.useState)(!1),he=(0,Y.useRef)(!1),j=r&&!c.error,ge=r&&!c.directory&&!c.error,_e=j&&u.trim()!==c.name,ve=j&&i&&(f!==vf(c,`ReadOnly`)||m!==vf(c,`Hidden`)||!c.directory&&g!==vf(c,`Archive`)),ye=j&&!i&&v!==(c.unixModeValue??0),be=j&&!i&&(ye||A&&c.directory),xe=D!==null&&!pf(se,D.tags),M=D!==null&&re!==D.rating,N=D!==null&&O!==(D.comment??``),P=D!==null&&!mf(k,D.colors),Se=xe||M||N||P,Ce=_e||ve||be||Se,we=e=>{l(e),d(e.name),p(vf(e,`ReadOnly`)),h(vf(e,`Hidden`)),_(vf(e,`Archive`)),y(e.unixModeValue??0)},Te=async()=>{if(!Ce||b)return!0;ee(!0),S(null);try{let e=c.path;if(_e){let n=await K(e,u.trim());if(!n.ok)return S(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(ve||be){let n=await or({path:e,readOnly:i?f:void 0,hidden:i?m:void 0,archive:i&&!c.directory?g:void 0,unixMode:i?void 0:v,recursive:!i&&c.directory?A:void 0});if(!n.ok)return S(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(we(n.info),e=n.info.path)}if(Se){if(!await W({path:e,tags:xe?se:void 0,rating:M?re:void 0,comment:N?O:void 0,colors:P?k:void 0}))return S(t(`could_not_change_the_properties`)),!1;ne({tags:[...se],rating:re,comment:O.length>0?O:null,editable:!0,allTags:(D?.allTags??[]).map(e=>({...e,color:k[e.name]??e.color})),colors:{...k}})}if(_e&&!ve&&!ye){let t=await mr(e);t&&we(t)}return!0}finally{ee(!1)}},Ee=()=>Er(),De=async()=>{await Te()&&Ee()};(0,Y.useEffect)(()=>{a===`hashes`&&!E.current&&ge&&(E.current=!0,te(!0),fr(c.path).then(e=>w(e),()=>w({items:[]})).finally(()=>te(!1)))},[a,ge,c.path]),(0,Y.useEffect)(()=>{a===`details`&&!he.current&&r&&(he.current=!0,dr(c.path).then(e=>{e&&(ne(e),ie(e.rating),ae(e.comment??``),ce(e.tags),le(e.colors))},()=>void 0))},[a,r,c.path]);let Oe=async()=>{let e=await mr(c.path);e&&we(e)},ke=async e=>{if(me(!1),!j)return;let n=c.path.replace(/[\\/][^\\/]+$/,``),r=oe(c.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Sn(n,r,i)?(l(e=>({...e,iconSource:i})),_n()):S(t(`could_not_change_the_properties`))};return qa({onCancel:Er,initialFocus:n}),(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&Ee()},children:(0,$.jsxs)(bf,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(xf,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Cf,{disabled:!j,onClick:()=>me(e=>!e),title:j?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(_f,{info:c})}),pe&&(0,$.jsx)(nf,{allowDefault:!0,onClose:()=>me(!1),onPick:e=>void ke(e),value:c.iconSource?.startsWith(`icon:`)?c.iconSource.slice(5):void 0}),(0,$.jsxs)(wf,{children:[(0,$.jsx)(Ef,{"aria-label":t(`name`),disabled:!j,onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Enter`&&De()},spellCheck:!1,value:u}),(0,$.jsx)(Df,{children:pa(c.name,c.directory,c.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Cf,{children:(0,$.jsx)(st,{size:30})}),(0,$.jsxs)(wf,{children:[(0,$.jsx)(Tf,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(Df,{children:t(`selection`)})]})]})}),(0,$.jsx)(Of,{}),r&&(0,$.jsxs)(kf,{role:`tablist`,children:[(0,$.jsx)(Af,{$active:a===`general`,onClick:()=>s(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(Af,{$active:a===`details`,onClick:()=>s(`details`),role:`tab`,type:`button`,children:t(`details`)}),ge&&(0,$.jsx)(Af,{$active:a===`hashes`,onClick:()=>s(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(Af,{$active:a===`permissions`,onClick:()=>s(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(jf,{children:[r?c.error?(0,$.jsx)(Sp,{children:c.error}):a===`general`?(0,$.jsx)(cf,{info:c,readOnly:f,hidden:m,archive:g,windows:i,editable:j,onRefresh:()=>void Oe(),onReadOnly:p,onHidden:h,onArchive:_}):a===`details`?(0,$.jsx)(lf,{info:c,editable:j&&D!==null,allTags:D?.allTags??[],tags:se,colors:k,rating:re,comment:O,onTags:ce,onColors:le,onRating:ie,onComment:ae}):a===`hashes`?(0,$.jsx)(uf,{hashes:C,hashing:T}):(0,$.jsx)(df,{info:c,mode:v,recursive:A,advanced:de,onAdvanced:fe,onRecursive:ue,onChange:y}):(0,$.jsx)(vp,{children:e.items.map(e=>(0,$.jsxs)(yp,{children:[(0,$.jsx)(bp,{title:e.path,children:e.name}),(0,$.jsx)(xp,{children:e.error?e.error:e.directory?t(`folder`):o(e.size)})]},e.path))}),x&&(0,$.jsx)(Sp,{children:x})]}),(0,$.jsx)(Of,{}),(0,$.jsxs)(Cp,{children:[i&&(0,$.jsx)(Tp,{onClick:()=>void lr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(wp,{}),(0,$.jsx)(Ep,{disabled:b,onClick:()=>void De(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(Ep,{disabled:b,onClick:Ee,type:`button`,children:t(`cancel`)}),(0,$.jsx)(Ep,{disabled:b||!Ce,onClick:()=>void Te(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function cf({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=V(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,$.jsxs)(Nf,{children:[(0,$.jsxs)(Pf,{children:[(0,$.jsx)(Ff,{children:d(`general`)}),(0,$.jsx)(If,{onClick:s,title:d(`refresh`),type:`button`,children:(0,$.jsx)(dn,{size:12})})]}),(0,$.jsxs)(Mf,{children:[(0,$.jsx)(hf,{label:d(`type`),value:pa(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(hf,{label:d(`location`),value:f,wrap:!0}),(0,$.jsx)(hf,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:o(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,$.jsx)(hf,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,$.jsx)(hf,{label:d(`size_on_disk`),value:o(e.sizeOnDisk)}),e.fileSystem&&(0,$.jsx)(hf,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,$.jsx)(hf,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,$.jsx)(hf,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,$.jsx)(hf,{label:d(`attributes`),value:(0,$.jsxs)(sp,{children:[(0,$.jsx)(gf,{checked:t,disabled:!a,label:d(`read_only`),onChange:c}),(0,$.jsx)(gf,{checked:n,disabled:!a,label:d(`hidden`),onChange:l}),!e.directory&&(0,$.jsx)(gf,{checked:r,disabled:!a,label:d(`archive`),onChange:u})]})}):(0,$.jsx)(hf,{label:d(`attributes`),value:e.attributes.map(e=>yf(d,e)).join(`, `)||`—`}),(0,$.jsx)(hf,{label:d(`created`),value:(0,$.jsx)(ff,{value:e.created})}),(0,$.jsx)(hf,{label:d(`modified`),value:(0,$.jsx)(ff,{value:e.modified})}),(0,$.jsx)(hf,{label:d(`accessed`),value:(0,$.jsx)(ff,{value:e.accessed})})]}),e.volumeTotal>0&&(0,$.jsxs)(Rf,{children:[(0,$.jsxs)(zf,{children:[(0,$.jsx)(`span`,{children:d(`free_space`)}),(0,$.jsxs)(`span`,{children:[o(e.volumeFree),` / `,o(e.volumeTotal)]})]}),(0,$.jsx)(xe,{height:6,radius:3,ratio:Math.round(m*100)/100,tone:le(m),track:`var(--bg-input)`}),(0,$.jsxs)(Bf,{children:[Math.round((1-m)*100),`%`]})]})]})}function lf({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=V(),[f,p]=(0,Y.useState)(``),[m,h]=(0,Y.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(Nf,{children:[(0,$.jsx)(Pf,{children:(0,$.jsx)(Ff,{children:d(`details`)})}),(0,$.jsxs)(Mf,{children:[(0,$.jsx)(hf,{label:d(`type`),value:pa(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(hf,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(hf,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(hf,{label:d(`permissions`),value:(0,$.jsx)(lp,{children:e.unixMode})})]}),(0,$.jsxs)(Vf,{children:[(0,$.jsx)(Hf,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(Wf,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)(Gf,{children:[(0,$.jsx)(Ms,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(Kf,{$color:n,$ink:$s(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)(Qe,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(Uf,{children:[(0,$.jsx)(Ms,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(qf,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(Jf,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(gt,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(Vf,{children:[(0,$.jsx)(Hf,{children:d(`rating`)}),(0,$.jsx)(Yf,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(Xf,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(Ze,{size:16})},e))})]}),(0,$.jsxs)(Vf,{children:[(0,$.jsx)(Hf,{children:d(`comment`)}),(0,$.jsx)(Zf,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function uf({hashes:e,hashing:t}){let n=V(),[r,i]=(0,Y.useState)(``);if(t||!e)return(0,$.jsxs)(up,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(Sp,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(Mf,{children:a.map(e=>(0,$.jsx)(hf,{label:e.name,value:(0,$.jsxs)(dp,{children:[(0,$.jsx)(fp,{children:e.value}),(0,$.jsx)(pp,{onClick:()=>void xi(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(ft,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(mp,{children:[(0,$.jsx)(hp,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)(gp,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(_p,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function df({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=V(),c=(0,Y.useMemo)(()=>of.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>of.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=of.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(Nf,{children:[(0,$.jsx)(Pf,{children:(0,$.jsx)(Ff,{children:s(`permissions`)})}),(0,$.jsxs)(Mf,{children:[(0,$.jsx)(hf,{label:s(`permissions`),value:(0,$.jsx)(lp,{children:c})}),e.owner&&(0,$.jsx)(hf,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(hf,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(Vf,{children:[(0,$.jsx)(Hf,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Qf,{children:[(0,$.jsx)($f,{children:s(e)}),(0,$.jsx)(ep,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(Vf,{children:[(0,$.jsxs)(tp,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(np,{children:[(0,$.jsx)(ip,{}),(0,$.jsx)(ip,{children:s(`read`)}),(0,$.jsx)(ip,{children:s(`write`)}),(0,$.jsx)(ip,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(rp,{children:[(0,$.jsx)(ip,{children:s(e)}),of.filter(t=>t.group===e).map(e=>(0,$.jsx)(ip,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(Vf,{children:(0,$.jsx)(gf,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function ff({value:e}){let t=(0,Y.useSyncExternalStore)(va,ya),n=De(e),r=Te(e,t);return(0,$.jsxs)(`span`,{children:[n,r!==n&&(0,$.jsxs)(Lf,{children:[` · `,r]})]})}function pf(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function mf(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function hf({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ap,{children:e}),(0,$.jsx)(op,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function gf({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(cp,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function _f({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Bn(n),i=Xn(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)(Gr,{name:t.slice(5),size:30}):r?(0,$.jsx)(Sf,{alt:``,src:r}):i?(0,$.jsx)(Sf,{alt:``,src:i}):e.directory?(0,$.jsx)(st,{size:30}):(0,$.jsx)(Yt,{size:30})}function vf(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function yf(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var bf=B(ki)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,xf=B.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Sf=B.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Cf=B.button`    display: grid;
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
`,wf=B.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Tf=B.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ef=B(Fe)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,Df=B.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Of=B.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,kf=B.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Af=B.button`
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
`,jf=B.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Mf=B.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Nf=B.div`
    display: flex;
    flex-direction: column;
`,Pf=B.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Ff=B.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,If=B.button`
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
`,Lf=B.span`
    color: var(--text-muted);
`,Rf=B.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,zf=B.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Bf=B.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Vf=B.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Hf=B.div`
    color: var(--text-muted);
    font-size: 11px;
`,Uf=B.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Wf=B.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Gf=B.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Kf=B.button`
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
`,qf=B(Fe)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,Jf=B(ze)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,Yf=B.div`
    display: flex;
    gap: 2px;
`,Xf=B.button`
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
`,Zf=B.textarea`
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
`,Qf=B.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,$f=B.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,ep=B.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,tp=B.button`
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
`,np=B.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,rp=B.div`
    display: contents;
`,ip=B.div`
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
`,ap=B.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,op=B.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,sp=B.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,cp=B.label`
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
`,lp=B.span`
    font-family: var(--font-mono);
`,up=B.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,dp=B.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,fp=B.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,pp=B.button`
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
`,mp=B.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,hp=B.span`
    color: var(--text-muted);
    font-size: 11px;
`,gp=B(Fe)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,_p=B.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,vp=B.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,yp=B.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,bp=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xp=B.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Sp=B.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Cp=B(ji)`
    align-items: center;
    padding: 10px 14px;
`,wp=B.div`
    flex: 1;
`,Tp=B.button`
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
`,Ep=B(F)`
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
`,Dp=`yafm.conflicts.last`;function Op(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function kp({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:s}){let c=V(),l=(r?Op(_i(Dp)):null)??Op(n),[u,d]=(0,Y.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&l===`overwrite`?`skip`:l,name:e.suggestedName}]))),f=(0,Y.useRef)(null),p=(e,t)=>d(n=>({...n,[e]:{...n[e],...t}})),m=t=>d(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),h=e.every(e=>{let t=u[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return qa({onCancel:()=>i(null),initialFocus:f}),(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,$.jsxs)(jp,{"aria-label":c(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(Mp,{children:[(0,$.jsx)(Np,{children:a??c(`copy_conflicts`)}),(0,$.jsx)(Pp,{children:s??(0,$.jsxs)($.Fragment,{children:[c(t?`move_1_item`:`copy_1_item`),` · `,c(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)(Bp,{children:[(0,$.jsx)(Vp,{children:c(`apply_to_all`)}),(0,$.jsx)(Xp,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:c(`overwrite`)}),(0,$.jsx)(Xp,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:c(`rename`)}),(0,$.jsx)(Xp,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:c(`skip`)})]}),(0,$.jsx)(Fp,{children:e.map(e=>{let t=u[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,s=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,l=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)(Ip,{children:[(0,$.jsxs)(Lp,{children:[(0,$.jsxs)(Rp,{title:e.source,children:[(0,$.jsx)(Ap,{directory:e.directory,path:e.source}),(0,$.jsx)(Hp,{children:e.name})]}),(0,$.jsx)(zp,{children:`→`}),(0,$.jsxs)(Rp,{title:e.destination,children:[(0,$.jsx)(Ap,{directory:e.directory,path:e.destination}),(0,$.jsx)(Hp,{children:e.name})]}),e.samePath?(0,$.jsx)(Wp,{children:c(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(Up,{$older:!1,$newer:!1}):(0,$.jsx)(Up,{$older:i,$newer:a,children:c(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(Gp,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(Kp,{children:c(`source`)}),(0,$.jsx)(Kp,{children:c(`destination`)}),(0,$.jsxs)(qp,{children:[c(`modified`),n&&(0,$.jsxs)($.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,$.jsx)(Jp,{$new:a,children:De(e.sourceModified)}),(0,$.jsx)(Jp,{$new:i,children:e.targetModified>0?De(e.targetModified):`—`}),(0,$.jsxs)(qp,{children:[c(`created`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,$.jsx)(Jp,{$new:s,children:De(e.sourceCreated)}),(0,$.jsx)(Jp,{$new:l,children:e.targetCreated>0?De(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(qp,{children:c(`size`)}),(0,$.jsx)(Jp,{$new:e.sourceSize>e.targetSize,children:o(e.sourceSize)}),(0,$.jsx)(Jp,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?o(e.targetSize):`—`})]})]}),(0,$.jsxs)(Yp,{children:[(0,$.jsx)(Xp,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:c(`overwrite`)}),(0,$.jsx)(Xp,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:c(`rename`)}),(0,$.jsx)(Xp,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:c(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(Zp,{children:[(0,$.jsx)(Qp,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)($p,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:c(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)(Wp,{children:c(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(em,{children:[(0,$.jsx)(tm,{}),(0,$.jsx)(nm,{onClick:()=>i(null),type:`button`,children:c(`cancel`)}),(0,$.jsx)(rm,{disabled:!h,onClick:()=>{if(!h)return;let t=new Set,n=e.map(e=>{let n=u[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];di(Dp,e)}i(n)},ref:f,type:`button`,children:c(`ok`)})]})]})}),document.body)}function Ap({path:e,directory:t}){let n=Xn(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(st,{size:22}):(0,$.jsx)(Yt,{size:22})}var jp=B(ki)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Mp=B.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Np=B.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Pp=B.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Fp=B.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Ip=B.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Lp=B.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Rp=B.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,zp=B.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Bp=B.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Vp=B.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Hp=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Up=B.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Wp=B.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Gp=B.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Kp=B.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,qp=B.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Jp=B.span`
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
`,Yp=B.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Xp=B.button`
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
`,Zp=B.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,Qp=B(Fe)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,$p=B(ze)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,em=B(ji)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,tm=B.div`
    flex: 1;
`,nm=B(F)`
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
`,rm=B(nm)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function im(){let e=V(),[t,n]=(0,Y.useState)(null);(0,Y.useEffect)(()=>Hi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&U.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(fo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function am(){let t=V(),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(``),o=(0,Y.useRef)(null),s=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(Ta((e,t)=>new Promise(n=>{o.current=n,a(``),r({archive:e,wrong:t})})),()=>Ta(null)),[]);let c=e=>{let t=o.current;o.current=null,r(null),t?.(e)};if(qa({onCancel:()=>c(null),initialFocus:s,open:n!==null,stopOtherKeys:!1}),!n)return null;let l=()=>{i.length>0&&c(i)};return(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&c(null)},children:(0,$.jsxs)(om,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Oi,{children:t(`archive_password`)}),(0,$.jsx)(sm,{children:n.wrong?t(`that_password_did_not_open_the_archive_try_again`):t(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(cm,{title:n.archive,children:n.archive}),(0,$.jsx)(lm,{onChange:e=>a(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),l()):e.key===`Escape`&&(e.preventDefault(),c(null))},ref:s,spellCheck:!1,type:`password`,value:i}),(0,$.jsxs)(um,{children:[(0,$.jsx)(F,{onClick:()=>c(null),type:`button`,children:t(`cancel`)}),(0,$.jsx)(e,{disabled:i.length===0,onClick:l,type:`button`,children:t(`ok`)})]})]})}),document.body)}var om=B(ki)`
    width: min(430px, 100%);
`,sm=B.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,cm=B.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lm=B(d)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,um=B(ji)`
    margin-top: 16px;
`;function dm({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=V(),v=(0,Y.useRef)(null),y=c??_(`search_this_folder`);(0,Y.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)(fm,{children:[(0,$.jsx)(_t,{}),(0,$.jsx)(pm,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(mm,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(hm,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)(Qe,{size:12})}),(0,$.jsx)(hm,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(ut,{size:12})}),(0,$.jsx)(hm,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(ut,{size:12})})]}),(0,$.jsx)(gm,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)(gm,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(_m,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(ct,{size:12}):(0,$.jsx)(nt,{size:12})}),(0,$.jsx)(hm,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(tt,{size:12})})]})}var fm=B.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Xt}
    color: var(--text-muted);
    ${At}
`,pm=B.input`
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
`,mm=B.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,hm=B.button`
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
`,gm=B.button`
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
`,_m=B(gm)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function vm({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=V(),s=la(),[c,l]=(0,Y.useState)(!1),[u,d]=(0,Y.useState)(``),[p,m]=(0,Y.useState)([]),[h,g]=(0,Y.useState)(0),[_,v]=(0,Y.useState)(null),[y,b]=(0,Y.useState)(null),ee=Dd(),x=(0,Y.useRef)(null),S=(0,Y.useRef)(null),C=(0,Y.useRef)(0),w=f(e),T=w?ee[`${w.deviceId}/${w.shareId}`]??null:null;(0,Y.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,Y.useEffect)(()=>{r&&r!==C.current&&(C.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,Y.useEffect)(()=>{c&&x.current?.select()},[c]),(0,Y.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let te=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,Y.useEffect)(()=>{if(!c){m([]);return}let e=Sm(u);if(!e){m([]);return}let t=!1,n=window.setTimeout(()=>{Ln(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));m(i),g(0)},()=>{t||m([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let D=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,Y.useLayoutEffect)(()=>{if(!c){v(null);return}let e=()=>{let e=S.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);v({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,$.jsxs)(Om,{onPointerDown:e=>e.stopPropagation(),ref:S,children:[(0,$.jsxs)(Mm,{children:[(0,$.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&p.length>0)e.preventDefault(),g(e=>(e+1)%p.length);else if(e.key===`ArrowUp`&&p.length>0)e.preventDefault(),g(e=>(e-1+p.length)%p.length);else if(e.key===`Tab`&&p.length>0){e.preventDefault();let t=p[Math.min(h,p.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?p.length>0?D(p[Math.min(h,p.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(p.length>0?m([]):l(!1))},ref:x,spellCheck:!1,value:u}),(0,$.jsx)(de,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(tt,{size:12})}),(0,$.jsx)(de,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)(Qe,{size:14})})]}),p.length>0&&_&&(0,Ka.createPortal)((0,$.jsx)(km,{onPointerDown:e=>e.stopPropagation(),style:{left:_.left,top:_.top,width:_.width},children:p.map((e,t)=>(0,$.jsxs)(Am,{$active:t===h,onClick:t=>D(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>g(t),type:`button`,children:[(0,$.jsx)(dc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(jm,{children:e.name})]},e.path))}),document.body)]});let ne=t?[{label:t,path:e,icon:n}]:ym(e,T)??xm(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Cm,{onClick:te,title:o(`click_to_type_a_path`),children:ne.map((t,n)=>(0,$.jsxs)(wm,{$last:n===ne.length-1,children:[n>0&&(0,$.jsx)(Em,{children:(0,$.jsx)(ut,{size:9})}),(0,$.jsxs)(Dm,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):b({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(Tm,{children:(0,$.jsx)(ds,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(Tm,{children:t.icon}),t.label]})]},t.path))}),y&&(0,$.jsx)(Ei,{items:[{label:o(`open`),icon:(0,$.jsx)(Et,{size:14}),onSelect:()=>i(y.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(gt,{size:14}),onSelect:()=>i(y.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void xi(y.path)},...jd(y.path)?[{label:o(`open_with`),icon:(0,$.jsx)(yt,{size:14}),onSelect:()=>void _r(y.path)},{label:o(`properties`),icon:(0,$.jsx)(xt,{size:14}),onSelect:()=>void gr([y.path])}]:[]],onClose:()=>b(null),x:y.x,y:y.y})]})}function ym(e,t){let n=f(e);if(!n)return null;let r=b(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(z,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function bm(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function xm(e,t){let n=bm(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>m(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function Sm(e){if(jd(e)||fe(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Cm=B.div`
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
`,wm=B.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Tm=B.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Em=B.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Dm=B.button`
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
`,Om=B.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,km=B.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Xt}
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
`,Am=B.button`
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
`,jm=B.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mm=B(y)`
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
`;function Nm({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:s=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,onNavigate:p,onOpenView:h}){let[g,_]=(0,Y.useState)([]),v=V(),[y,b]=(0,Y.useState)(null),ee=la();(0,Y.useEffect)(()=>{yn().then(e=>{b(e),_(Xr(e,s).filter(e=>e.pinned))},()=>{b(null),_([])})},[c,s]),(0,Y.useEffect)(()=>{if(!U.available)return;let e=g.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return U.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>U.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[g,s]);let x=a===`files`;return(0,$.jsxs)(Vm,{ref:f,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(Hm,{children:[!u.includes(`home`)&&(0,$.jsxs)(qm,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>h(`home`,$r(e)),title:v(`overview`),type:`button`,children:[(0,$.jsx)(jt,{}),(0,$.jsx)(Ym,{children:v(`overview`)})]}),!u.includes(`recycle`)&&(0,$.jsxs)(qm,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>h(`recycle`,$r(e)),title:v(`recycle_bin`),type:`button`,children:[(0,$.jsx)(ot,{}),(0,$.jsx)(Ym,{children:v(`recycle_bin`)})]}),!u.includes(`gallery`)&&(0,$.jsxs)(qm,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>h(`gallery`,$r(e)),title:v(`gallery`),type:`button`,children:[(0,$.jsx)(Tt,{}),(0,$.jsx)(Ym,{children:v(`gallery`)})]}),!u.includes(`history`)&&(0,$.jsxs)(qm,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>h(`history`,$r(e)),title:v(`history`),type:`button`,children:[(0,$.jsx)(Bt,{}),(0,$.jsx)(Ym,{children:v(`history`)})]})]}),g.filter(e=>!d.includes(e.kind)).map(a=>(0,$.jsxs)(Wm,{children:[(0,$.jsxs)(qm,{as:`div`,$active:!1,children:[(0,$.jsx)(Jm,{children:(0,$.jsx)(Br,{panel:a,size:16})}),(0,$.jsx)(Ym,{children:v(a.title)})]}),(0,$.jsx)(Gm,{children:(0,$.jsxs)(Km,{"data-scrollbar":`none`,children:[a.kind===`quick`&&Vr(a,e,y).map(e=>(0,$.jsxs)(qm,{$active:x&&m(i,e.path),"data-sidebar-active":x&&m(i,e.path)?`true`:void 0,onClick:t=>p(e.path,$r(t)),title:e.path,type:`button`,children:[(0,$.jsx)(ds,{place:e}),(0,$.jsx)(Ym,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=ua(ee,e.path);return(0,$.jsxs)(qm,{$active:x&&m(i,e.path),onClick:t=>e.isDirectory?p(e.path,$r(t)):void rr(e.path),title:e.path,type:`button`,children:[t&&ee.useIcons?(0,$.jsx)(ds,{place:t}):(0,$.jsx)(dc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Ym,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,$.jsx)(Im,{historyVersion:l,onNavigate:p}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,$.jsxs)(qm,{$active:x&&m(i,e.name),onClick:t=>p(e.name,$r(t)),title:e.name,type:`button`,children:[(0,$.jsx)(rt,{}),(0,$.jsxs)(Ym,{children:[Ue(e),(0,$.jsxs)(Xm,{children:[o(e.freeSpace),` free`]}),(0,$.jsx)(Zm,{duration:130,ratio:t,tone:le(t)})]})]},e.name)}),a.kind===`favorites`&&(0,$.jsx)(Rm,{favorites:y?.favorites??[],onNavigate:p}),a.kind===`share`&&(0,$.jsx)(Lm,{onNavigate:p}),a.kind===`folder`&&(0,$.jsx)(zm,{onNavigate:p,path:a.path||s})]})})]},a.id)),!u.includes(`settings`)&&(0,$.jsx)(Um,{children:(0,$.jsxs)(qm,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>h(`settings`,$r(e)),title:v(`settings`),type:`button`,children:[(0,$.jsx)(xt,{}),(0,$.jsx)(Ym,{children:v(`settings`)})]})})]})}var Pm=10,Fm=40;function Im({historyVersion:e=0,onNavigate:t}){let n=V(),[i,a]=(0,Y.useState)(null),o=la();return(0,Y.useEffect)(()=>{Rn().then(a,()=>a([]))},[e]),(i??[]).slice(0,15).map(e=>{let i=ua(o,e.path);return(0,$.jsxs)(qm,{$active:!1,onClick:n=>t(e.path,$r(n)),title:r(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[i&&o.useIcons?(0,$.jsx)(ds,{place:i}):(0,$.jsx)(dc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(Ym,{children:i?.name||e.name})]},e.path)})}function Lm({onNavigate:e}){let t=V(),[n,r]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{ri().then(r,()=>r([]))},[]),(0,Y.useEffect)(()=>U.on(e=>{e.type===`share.peers`&&ri().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,$.jsx)(qm,{as:`div`,$active:!1,children:(0,$.jsx)(Ym,{children:t(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:i.map(({peer:t,share:n})=>(0,$.jsxs)(qm,{$active:!1,onClick:r=>e(b(t.id,n.id),$r(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,$.jsx)(z,{size:16}),(0,$.jsxs)(Ym,{children:[n.name,(0,$.jsx)(Xm,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Rm({favorites:e,onNavigate:t}){let n=V(),r=la();return e.length===0?(0,$.jsx)(qm,{as:`div`,$active:!1,children:(0,$.jsx)(Ym,{children:n(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let n=ua(r,e.path);return(0,$.jsxs)(qm,{$active:!1,onClick:n=>e.isDirectory?t(e.path,$r(n)):void rr(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,$.jsx)(ds,{place:n}):(0,$.jsx)(dc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Ym,{children:n?.name||e.name})]},e.path)})})}function zm({path:e,onNavigate:t}){let[n,r]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{e&&(r(null),Ln(e,!1).then(r,()=>r(null)))},[e]),(0,Y.useEffect)(()=>{if(e&&U.available)return Hi(`fs.changed`,t=>{typeof t?.path==`string`&&m(t.path,e)&&Ln(e,!1).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,Pm),o=i.filter(e=>!e.isDirectory).slice(0,Fm);return(0,$.jsxs)($.Fragment,{children:[a.map(e=>(0,$.jsx)(Bm,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,$.jsx)(Bm,{entry:e,onNavigate:t},e.fullPath))]})}function Bm({entry:e,onNavigate:t}){let n=la(),r=ua(n,e.fullPath);return(0,$.jsxs)(qm,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,$r(n)):void rr(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,$.jsx)(ds,{place:r}):(0,$.jsx)(dc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(Ym,{children:r?.name||e.name})]})}var Vm=B.aside`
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

    &:not(:hover):not(:focus-within) ${()=>Xm},
    &:not(:hover):not(:focus-within) ${()=>Zm} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Hm=B.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Um=B(Hm)`
    margin-top: auto;
`,Wm=B.div`
    display: flex;
    flex-direction: column;
`,Gm=B.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Vm}:hover ${Wm}:hover > &,
    ${Vm}:focus-within ${Wm}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Km=B.div`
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
`,qm=B.button`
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
`,Jm=B.span`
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
`,Ym=B.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xm=B.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Zm=B(xe)`
    margin-top: 1px;
`;function Qm({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=V(),o=Ld(),s=(0,Y.useRef)(null),c=r;return M(s,()=>c(!1),{enabled:n}),(0,$.jsxs)($m,{ref:s,children:[(0,$.jsx)(j,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)(Xe,{size:15})}),n&&(0,$.jsxs)(Ce,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(Ae,{children:[(0,$.jsxs)(P,{children:[(0,$.jsx)(Xe,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(Pe,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),e.length===0?(0,$.jsx)(ih,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(N,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Nd(n);return(0,$.jsxs)(eh,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)(Fd,{location:n}),(0,$.jsxs)(th,{children:[(0,$.jsx)(nh,{children:o(n)}),(0,$.jsx)(rh,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var $m=B.div`
    position: relative;
    display: flex;
`,eh=B.button`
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
`,th=B.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,nh=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rh=B.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ih=B.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function ah({tabs:e,groups:t,savedGroups:n,onSelect:i,onRestoreGroup:a,onOpenHistory:o,open:s,onOpenChange:c}){let l=V(),u=(0,Y.useRef)(null),d=c;return M(u,()=>d(!1),{enabled:s}),(0,$.jsxs)(sh,{ref:u,children:[(0,$.jsx)(j,{$active:s,onClick:()=>d(!s),title:l(`all_tabs`),type:`button`,children:(0,$.jsx)(lt,{size:15})}),s&&(0,$.jsxs)(Ce,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,$.jsxs)(Ae,{children:[(0,$.jsxs)(P,{children:[(0,$.jsx)(lt,{size:12}),l(`all_tabs`)]}),(0,$.jsx)(Pe,{onClick:()=>d(!1),title:l(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),(0,$.jsxs)(N,{children:[(0,$.jsx)(ch,{children:l(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,$.jsxs)(lh,{onClick:()=>{d(!1),i(e.id)},title:e.path||e.title,type:`button`,children:[(0,$.jsx)(uh,{children:(0,$.jsx)(oh,{tab:e})}),(0,$.jsxs)(dh,{children:[(0,$.jsxs)(fh,{children:[e.pinned&&(0,$.jsx)(ph,{children:(0,$.jsx)(Dt,{size:9})}),e.title]}),(0,$.jsxs)(hh,{children:[n&&(0,$.jsxs)(gh,{children:[(0,$.jsx)(_h,{$color:n.color}),n.name]}),(0,$.jsx)(mh,{children:e.path})]})]})]},e.id)}),(0,$.jsx)(ch,{children:l(`saved_groups`)}),n.length===0?(0,$.jsx)(yh,{children:l(`no_closed_groups`)}):n.map((e,t)=>(0,$.jsxs)(lh,{onClick:()=>{d(!1),a(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,$.jsx)(uh,{children:(0,$.jsx)(vh,{$color:e.color})}),(0,$.jsxs)(dh,{children:[(0,$.jsx)(fh,{children:e.name}),(0,$.jsx)(mh,{children:r(l,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,$.jsxs)(bh,{onClick:e=>{d(!1),o(e.ctrlKey||e.metaKey)},title:l(`history`),type:`button`,children:[(0,$.jsx)(Bt,{size:14}),l(`history`)]})]})]})}function oh({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(Qt,{size:13});case`settings`:return(0,$.jsx)(xt,{size:13});case`recycle`:return(0,$.jsx)(ot,{size:13});case`gallery`:return(0,$.jsx)(Tt,{size:13});case`history`:return(0,$.jsx)(Bt,{size:13});default:return e.archive?(0,$.jsx)(cn,{size:13}):(0,$.jsx)(st,{size:13})}}var sh=B.div`
    position: relative;
    display: flex;
`,ch=B.span`
    padding: 9px 12px 5px;
    ${ke}
    font-size: 9px;
`,lh=B.button`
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
`,uh=B.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,dh=B.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,fh=B.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ph=B.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,mh=B.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hh=B.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,gh=B.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,_h=B.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,vh=B.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,yh=B.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,bh=B.button`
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
`,xh=B.span`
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
`;function Sh({tasks:e,onClear:t,onCancel:n,open:i,onOpenChange:a,shortcut:o=``}){let s=V(),c=(0,Y.useRef)(null),l=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,u=e.length;return M(c,()=>a(!1),{enabled:i}),(0,$.jsxs)(wh,{ref:c,children:[(0,$.jsxs)(Th,{$active:i,"data-shortcut":o||void 0,onClick:()=>a(!i),title:l>0?r(s,l,`k_1_operation_running`,`count_operations_running`):s(`status_center`),type:`button`,children:[(0,$.jsx)(zt,{size:13}),u>0&&(0,$.jsx)(xh,{children:u>9?`9+`:u})]}),i&&(0,$.jsxs)(Ce,{$maxHeight:`396px`,$width:`348px`,children:[(0,$.jsxs)(Eh,{children:[(0,$.jsxs)(P,{children:[(0,$.jsx)(zt,{size:12}),s(`status_center`)]}),(0,$.jsxs)(Dh,{children:[(0,$.jsx)(Oh,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:s(`clear_finished`)}),(0,$.jsx)(Pe,{onClick:()=>a(!1),title:s(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]})]}),e.length===0?(0,$.jsx)(kh,{children:s(`no_operations_yet`)}):(0,$.jsx)(N,{$padding:`4px`,children:e.map(e=>(0,$.jsx)(Ch,{onCancel:n,task:e},e.id))})]})]})}function Ch({task:e,onCancel:t}){let n=V(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,s=e.state===`running`||e.state===`cancelling`,c=e.state===`cancelling`;return(0,$.jsxs)(Ah,{children:[(0,$.jsxs)(jh,{children:[(0,$.jsx)(Mh,{$state:e.state,children:e.state===`done`?(0,$.jsx)(Qe,{size:10}):e.state===`failed`?(0,$.jsx)(tt,{size:10}):(0,$.jsx)(Le,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,$.jsx)(Nh,{title:e.label,children:e.label}),c&&(0,$.jsx)(Ph,{children:n(`cancelling`)}),!c&&e.bytesTotal>0&&(0,$.jsxs)(Ph,{children:[o(e.bytesDone),` / `,o(e.bytesTotal)]}),!c&&e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(Ph,{children:[e.done,` / `,e.total]}),e.cancellable&&s&&(0,$.jsx)(Fh,{disabled:c,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,$.jsx)(tt,{size:9})})]}),s&&(0,$.jsx)(Ih,{children:(0,$.jsx)(Lh,{$percent:a,$indeterminate:r===0})}),e.error&&(0,$.jsx)(Rh,{children:e.error})]})}var wh=B.div`
    position: relative;
    display: flex;
`,Th=B(j)`
    position: relative;
`,Eh=B(Ae)`
    gap: 10px;
`,Dh=B.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Oh=B.button`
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
`,kh=B.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Ah=B.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Kt}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,jh=B.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Mh=B.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,Nh=B.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ph=B.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Fh=B.button`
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
`,Ih=B.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Lh=B.div`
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
`,Rh=B.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function zh(){if(!U.available)return[];try{return(await wn.readBlock(`/history`)).rows.map(e=>{let t=Vh(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await U.request(`fs.history.list`)).entries}}async function Bh(e){return U.available?(await U.request(`fs.history.undoTo`,{id:e})).ok:!1}function Vh(e){return typeof e==`string`?e:``}function Hh({open:e,onOpenChange:t,shortcut:n=``}){let r=V(),[i,a]=(0,Y.useState)([]),[o,s]=(0,Y.useState)(!1),c=(0,Y.useRef)(null),l=t,u=()=>void zh().then(a,()=>a([]));(0,Y.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3);return()=>window.clearInterval(t)},[e]),M(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await Bh(e),u()}finally{s(!1)}};return(0,$.jsxs)(Gh,{ref:c,children:[(0,$.jsx)(j,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,$.jsx)(Bt,{size:14})}),e&&(0,$.jsxs)(Ce,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(Ae,{children:[(0,$.jsxs)(P,{children:[(0,$.jsx)(Bt,{size:12}),r(`history`)]}),(0,$.jsx)(Pe,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),i.length===0?(0,$.jsx)($h,{children:r(`no_operations_yet`)}):(0,$.jsx)(N,{children:i.map(e=>(0,$.jsxs)(Kh,{children:[(0,$.jsxs)(qh,{children:[(0,$.jsxs)(Jh,{children:[(0,$.jsx)(Wh,{label:e.label}),Uh(r,e.label)]}),(0,$.jsx)(Yh,{children:E(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(Xh,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(Zh,{children:(0,$.jsx)(Qh,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Uh(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Wh({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(ot,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(ft,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(un,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(cn,{size:13}):e.startsWith(`new`)?(0,$.jsx)(gt,{size:13}):(0,$.jsx)(Et,{size:13})}var Gh=B.div`
    position: relative;
    display: flex;
`,Kh=B.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,qh=B.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,Jh=B.span`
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
`,Yh=B.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Xh=B.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zh=B.div`
    display: flex;
    justify-content: flex-end;
`,Qh=B(ze)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,$h=B.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,eg=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(eg||{}),tg=[0,1],ng=[1,0],rg=[2,3],ig=[3,2],ag={L:tg,M:ng,Q:rg,H:ig},og=/^\d*$/,sg=/^[A-Z0-9 $%*+./:-]*$/,cg=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,lg=1,ug=40,dg=3,fg=3,pg=40,mg=10,hg=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],gg=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],_g=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<lg||e>ug)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,eg.Timing),this.setFunctionModule(e,6,e%2==0,eg.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,yg(r,e));this.setFunctionModule(8,7,yg(r,6)),this.setFunctionModule(8,8,yg(r,7)),this.setFunctionModule(7,8,yg(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,yg(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,yg(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,yg(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=yg(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,eg.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,eg.Alignment)}setFunctionModule(e,t,n,r=eg.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Pg(t,n))throw RangeError(`Invalid argument`);let r=gg[n[0]][t],i=hg[n[0]][t],a=Math.floor(Ng(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Fg(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Ig(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Ng(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=yg(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=dg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*pg),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*pg}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=dg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*pg),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*pg}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=fg)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*mg,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function vg(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function yg(e,t){return!!(e>>>t&1)}var bg=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},xg=[1,10,12,14],Sg=[2,9,11,13],Cg=[4,8,16,16];function wg(e,t){return e[Math.floor((t+7)/17)+1]}function Tg(e){let t=[];for(let n of e)vg(n,8,t);return new bg(Cg,e.length,t)}function Eg(e){if(!kg(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);vg(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new bg(xg,e.length,t)}function Dg(e){if(!Ag(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=cg.indexOf(e.charAt(n))*45;r+=cg.indexOf(e.charAt(n+1)),vg(r,11,t)}return n<e.length&&vg(cg.indexOf(e.charAt(n)),6,t),new bg(Sg,e.length,t)}function Og(e){return e===``?[]:kg(e)?[Eg(e)]:Ag(e)?[Dg(e)]:[Tg(Mg(e))]}function kg(e){return og.test(e)}function Ag(e){return sg.test(e)}function jg(e,t){let n=0;for(let r of e){let e=wg(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Mg(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Ng(e){if(e<lg||e>ug)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Pg(e,t){return Math.floor(Ng(e)/8)-hg[t[0]][e]*gg[t[0]][e]}function Fg(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Lg(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Lg(n,2)}return t}function Ig(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Lg(t,e))}return n}function Lg(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Rg(e,t,n=1,r=40,i=-1,a=!0){if(!(lg<=n&&n<=r&&r<=ug)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Pg(o,t)*8,i=jg(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[ng,rg,ig])a&&s<=Pg(o,e)*8&&(t=e);let c=[];for(let t of e){vg(t.mode[0],4,c),vg(t.numChars,wg(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Pg(o,t)*8;vg(0,Math.min(4,l-c.length),c),vg(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)vg(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new _g(o,t,u,i)}function zg(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Og(e):Array.isArray(e)?[Tg(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Rg(c,ag[n],i,a,o,r),u=Bg({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Bg(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=eg.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Vg(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Hg(e,t={}){let n=zg(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Vg(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Vg(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Ug({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=V(),[a,o]=(0,Y.useState)(null),[s,c]=(0,Y.useState)(!1),l=(0,Y.useRef)(null),u=n;(0,Y.useEffect)(()=>{if(!t)return;let e=()=>void oi().then(o,()=>void 0);e();let n=window.setInterval(e,2500);return()=>window.clearInterval(n)},[t]),M(l,()=>u(!1),{enabled:t}),(0,Y.useEffect)(()=>{let e=()=>void oi().then(o,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>m(t.path,e))??!1;return(0,$.jsxs)(Wg,{ref:l,children:[(0,$.jsxs)(Gg,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,$.jsx)(z,{size:15}),a&&a.shares.length>0&&(0,$.jsx)(xh,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,$.jsxs)(Ce,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,$.jsxs)(Ae,{children:[(0,$.jsxs)(P,{children:[(0,$.jsx)($e,{size:12}),i(`share`)]}),(0,$.jsx)(Pe,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),(0,$.jsxs)(N,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,$.jsxs)(Kg,{children:[(0,$.jsx)(St,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,$.jsx)(Zg,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,$.jsx)(Qg,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,$.jsxs)($g,{children:[(0,$.jsxs)(e_,{children:[(0,$.jsx)(t_,{title:e.path,children:e.name}),(0,$.jsx)(r_,{disabled:s,onClick:()=>void d(()=>ni(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,$.jsx)(tt,{size:10})})]}),(0,$.jsx)(n_,{title:e.path,children:e.path}),(0,$.jsxs)(i_,{children:[(0,$.jsxs)(a_,{$active:e.mode===`client`,onClick:()=>void d(()=>ui(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(St,{size:11}),i(`app`)]}),(0,$.jsxs)(a_,{$active:e.mode===`web`,onClick:()=>void d(()=>ui(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(Je,{size:11}),i(`web`)]})]})]},e.id)),(0,$.jsxs)(o_,{disabled:s||e.length===0||f,onClick:()=>void d(()=>si(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,$.jsx)(gt,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,$.jsxs)(s_,{children:[(0,$.jsxs)(c_,{children:[(0,$.jsx)(Je,{size:12}),i(`browser_access`)]}),(0,$.jsxs)(Jg,{children:[(0,$.jsx)(Yg,{children:a.urls.map(e=>(0,$.jsx)(l_,{onClick:()=>void bt(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,$.jsx)(qg,{value:a.preferredUrl})]}),(0,$.jsx)(Zg,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var Wg=B.div`
    position: relative;
    display: flex;
`,Gg=B(j)`
    position: relative;
`,Kg=B.div`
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
`;function qg({value:e}){let t=V(),n=(0,Y.useMemo)(()=>Hg(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(Xg,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var Jg=B.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Yg=B.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Xg=B.div`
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
`,Zg=B.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,Qg=B.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,$g=B.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${tn}
`,e_=B.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,t_=B.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,n_=B.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,r_=B.button`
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
`,i_=B.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,a_=B.button`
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
`,o_=B.button`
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
`,s_=B.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,c_=B.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,l_=B.button`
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
`,u_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),d_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),f_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),p_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),m_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),h_=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function g_({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:ee,onToggleSplit:x,details:S,canDetails:C,onToggleDetails:w,shortcuts:T,currentFolder:te,groups:E=[],selectedTabs:D,onToggleGroup:ne,onTabContextMenu:re,onGroupContextMenu:ie,onTabSelect:O,onReorderGroup:ae,onReorderToEnd:oe,onReorderGroupToEnd:se,savedGroups:ce=[],onRestoreSavedGroup:k,onOpenHistory:le}){let A=V(),ue=Wt(),de=Rt(),[fe,pe]=(0,Y.useState)({left:!1,right:!1}),[me,he]=(0,Y.useState)(null),[j,ge]=(0,Y.useState)(null),[_e,ve]=(0,Y.useState)(null),[ye,be]=(0,Y.useState)(null),[xe,M]=(0,Y.useState)(`before`),[N,P]=(0,Y.useState)(null),[Se,Ce]=(0,Y.useState)(null),we=(0,Y.useRef)(null),Te=(0,Y.useRef)(null),Ee=(0,Y.useRef)(null),De=e.find(e=>e.id===t)?.kind,Oe=De===`files`||De===`recycle`||De===`gallery`,ke=(0,Y.useCallback)(()=>{let e=Te.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;pe(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,Y.useEffect)(()=>{ke();let e=Te.current;if(!e)return;let t=new ResizeObserver(ke);return t.observe(e),()=>t.disconnect()},[ke,e.length]),(0,Y.useEffect)(()=>()=>{we.current&&window.clearTimeout(we.current.timer)},[]),(0,Y.useEffect)(()=>{Ee.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Ae=e=>Te.current?.scrollBy({left:e,behavior:`smooth`}),je=()=>{we.current&&window.clearTimeout(we.current.timer),we.current=null,be(null)},Me=(0,Y.useRef)(void 0),F=()=>{window.clearTimeout(Me.current),Me.current=void 0,ve(null)},Ne=()=>{N||(window.clearTimeout(Me.current),Me.current=window.setTimeout(()=>ve(null),160))},Pe=()=>{window.clearTimeout(Me.current),Me.current=void 0},Fe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ve({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,Y.useEffect)(()=>()=>window.clearTimeout(Me.current),[]),(0,Y.useEffect)(()=>{_e&&!E.find(e=>e.id===_e.id)?.collapsed&&ve(null)},[E,_e]);let I=e=>e.groupId?E.find(t=>t.id===e.groupId):void 0,Ie=[],Le=new Map;for(let n of e){let e=I(n);if(!e){Ie.push({kind:`tab`,tab:n});continue}let r=Le.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Le.set(e.id,r),Ie.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Re=e=>(0,$.jsxs)(N_,{$active:e.id===t,$dragging:me===e.id,$dropTarget:ye===e.id,$dropAfter:xe===`after`,$pinned:!!e.pinned,$selected:D?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!mc(t.dataTransfer)||!__(e)||(t.preventDefault(),we.current?.id===e.id))return;je(),be(e.id);let n=window.setTimeout(()=>{i(e.id),we.current=null},500);we.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(we.current?.id===e.id||ye===e.id)&&je()},onDragEnd:()=>{he(null),je()},onDragOver:t=>{if(j||me){if(e.id!==me&&e.groupId!==j){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(ye!==e.id||xe!==r)&&(be(e.id),M(r))}t.preventDefault()}else mc(t.dataTransfer)&&__(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>he(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(j)ae?.(j,e.id,r),ge(null);else if(me)s(me,e.id,r,e.groupId??null);else if(__(e)&&mc(t.dataTransfer)){let{paths:n,move:r}=hc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}he(null),je()},onClick:t=>{O?O(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),re?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Ee:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(v_,{tab:e}),!e.pinned&&(0,$.jsx)(P_,{children:e.title}),!e.pinned&&e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(F_,{children:`|`}),(0,$.jsx)(y_,{place:e.partner.place}),(0,$.jsx)(P_,{children:e.partner.title})]}),!e.pinned&&(0,$.jsx)(I_,{"data-shortcut":Ur(T.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:A(`close_tab`),children:(0,$.jsx)(f_,{})})]},e.id),ze={onDragOver:e=>{(me||j)&&e.preventDefault()},onDrop:e=>{(me||j)&&(e.preventDefault(),j?(se?.(j),ge(null)):me&&(oe?.(me),he(null),je()))}};return(0,$.jsxs)(b_,{children:[(0,$.jsx)(x_,{children:(0,$.jsx)(St,{size:19})}),(0,$.jsxs)(S_,{children:[fe.left&&(0,$.jsx)(M_,{onClick:()=>Ae(-180),title:A(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(u_,{})}),(0,$.jsx)(C_,{"data-scrollbar":`none`,onScroll:ke,onWheel:e=>{let t=Te.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:Te,children:Ie.map(t=>t.kind===`group`?(0,$.jsxs)(w_,{$color:t.group.color,children:[(0,$.jsxs)(T_,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{F(),ne?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),F(),ie?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>ge(null),onDragOver:e=>{(j&&j!==t.group.id||me)&&e.preventDefault()},onDragStart:e=>{ge(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(j){if(j===t.group.id)return;n.preventDefault(),o&&ae?.(j,o.id,a),ge(null)}else me&&!r.some(e=>e.id===me)&&(n.preventDefault(),o&&s(me,o.id,a,t.group.id),he(null))},onPointerEnter:e=>Fe(t.group,e.currentTarget),onPointerLeave:Ne,title:t.group.collapsed?A(`expand_group`):A(`collapse_group`),type:`button`,children:[(0,$.jsx)(E_,{style:{background:t.group.color}}),(0,$.jsx)(D_,{children:t.group.name}),(0,$.jsx)(O_,{children:t.group.count}),(0,$.jsx)(k_,{$collapsed:t.group.collapsed,children:(0,$.jsx)(d_,{})})]}),t.tabs.map(Re)]},`group-${t.group.id}`):Re(t.tab))}),fe.right&&(0,$.jsx)(M_,{onClick:()=>Ae(180),title:A(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(d_,{})}),(0,$.jsx)(R_,{"data-shortcut":Ur(T.newTab),onClick:o,title:A(`new_tab`),type:`button`,children:(0,$.jsx)(gt,{size:13})}),(0,$.jsx)(L_,{...ze})]}),_e&&(()=>{let t=E.find(e=>e.id===_e.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,Ka.createPortal)((0,$.jsx)(A_,{onPointerEnter:Pe,onPointerLeave:Ne,style:{left:_e.left,top:_e.top},children:n.map(e=>(0,$.jsxs)(j_,{$drop:Se?.id===e.id?Se.after?`after`:`before`:null,$dragging:N===e.id,draggable:!0,onClick:()=>{F(),i(e.id)},onDragEnd:()=>{P(null),Ce(null)},onDragOver:t=>{if(!N||N===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(Se?.id!==e.id||Se.after!==r)&&Ce({id:e.id,after:r}),Pe()},onDragStart:t=>{P(e.id),t.dataTransfer.effectAllowed=`move`,Pe()},onDrop:n=>{if(!N||N===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(N,e.id,n.clientY>r.top+r.height/2,t.id),P(null),Ce(null),Pe()},type:`button`,children:[(0,$.jsx)(v_,{tab:e}),(0,$.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,$.jsx)(z_,{...de,...ze}),(0,$.jsxs)(B_,{children:[(0,$.jsx)(H_,{$active:b,"data-shortcut":Ur(T.splitView),disabled:!ee,onClick:x,title:A(b?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(dt,{size:15})}),(0,$.jsx)(H_,{$active:S,"data-shortcut":Ur(T.detailsPanel),disabled:!C,onClick:w,title:A(S?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(It,{size:15})}),(0,$.jsxs)(V_,{$active:v,"data-shortcut":Ur(T.fileTray),onClick:y,title:A(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)(Jt,{size:14}),_>0&&(0,$.jsx)(xh,{children:_>9?`9+`:_})]}),(0,$.jsx)(ah,{tabs:e,groups:E,savedGroups:ce,onSelect:e=>i(e),onRestoreGroup:e=>k?.(e),onOpenHistory:e=>le?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,$.jsx)(Qm,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Ur(T.closedTabsPanel)}),(0,$.jsx)(Hh,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Ur(T.historyPanel)}),(0,$.jsx)(Ug,{currentFolder:te,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Ur(T.sharePanel)}),(0,$.jsx)(Sh,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Ur(T.statusCenter)}),(0,$.jsx)(L,{...l,disabled:!Oe,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Ur(T.viewMenu)}),(0,$.jsx)(U_,{onClick:ue.minimize,title:A(`minimize`),type:`button`,children:(0,$.jsx)(p_,{})}),(0,$.jsx)(U_,{onClick:ue.toggleMaximize,title:ue.maximized?A(`restore`):A(`maximize`),type:`button`,children:ue.maximized?(0,$.jsx)(h_,{}):(0,$.jsx)(m_,{})}),(0,$.jsx)(W_,{onClick:ue.close,title:A(`close`),type:`button`,children:(0,$.jsx)(f_,{})})]})]})}function __(e){return e.kind===`files`&&(!C(e.path)||g(e.path))}function v_({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(Qt,{size:13});case`settings`:return(0,$.jsx)(xt,{size:13});case`recycle`:return(0,$.jsx)(ot,{size:13});default:return e.archive?(0,$.jsx)(cn,{size:13}):(0,$.jsx)(y_,{place:e.place})}}function y_({place:e}){return e?(0,$.jsx)(ds,{place:e,size:13}):(0,$.jsx)(st,{size:13})}var b_=B.header`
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
`,x_=B.span`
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
`,S_=B.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,C_=B.div`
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
`,w_=B.div`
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
`,T_=B.button`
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
`,E_=B.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,D_=B.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,O_=B.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,k_=B.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,A_=B.div`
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
    ${$t}
`,j_=B.button`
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
`,M_=B.button`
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
`,N_=B.button`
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
`,P_=B.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,F_=B.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,I_=B.span`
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
`,L_=B.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,R_=B.button`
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
`,z_=B.div`
    flex: 1;
    min-width: 28px;
`,B_=B.div`
    display: flex;
    flex-shrink: 0;
`,V_=B.button`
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
`,H_=B.button`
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
`,U_=B.button`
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
`,W_=B(U_)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function G_(){let[e,t]=(0,Y.useState)(null),n=(0,Y.useRef)(null),r=(0,Y.useRef)(void 0);return(0,Y.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,Ka.createPortal)((0,$.jsx)(K_,{tooltip:e}),document.body):null}function K_({tooltip:e}){let t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,Y.useState)(()=>e.bottom+6);return(0,Y.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(q_,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(J_,{children:e.text}),e.shortcut&&(0,$.jsx)(Y_,{children:e.shortcut})]})}var q_=B.div`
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
    ${Kt}
`,J_=B.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,Y_=B.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,X_=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Z_(e){return`"${e.replaceAll(`"`,``)}"`}function Q_(e){let t=document.documentElement.style;for(let n of X_){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Z_(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function $_(){return U.available?(await U.request(`app.fonts`)).fonts??[]:[]}var ev=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],tv=`yafm.recycle.columns`,nv=`yafm.recycle.preview`,rv=`yafm.recycle.mode`,iv=`yafm.recycle.gridSize`,av=`yafm.recycle.iconSize`;function ov(){let e=_i(tv),t=ev.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function sv(e){di(tv,e)}function cv(){return _i(nv)??!0}function lv(e){di(nv,e)}function uv(){return _i(rv)===`grid`?`grid`:`list`}function dv(e){di(rv,e)}function fv(){return pi(iv,148)}function pv(e){gi(iv,e)}function mv(){return pi(av,18)}function hv(e){gi(av,e)}function gv({deviceName:e,code:t,onAccept:n,onReject:r}){let i=V(),a=(0,Y.useRef)(null);return qa({onCancel:r,onConfirm:n,initialFocus:a}),(0,Ka.createPortal)((0,$.jsx)(Ai,{$zIndex:4500,children:(0,$.jsxs)(_v,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(vv,{children:[(0,$.jsx)(z,{size:15}),i(`pair_for_sharing`)]}),(0,$.jsx)(yv,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,$.jsx)(bv,{children:t}),(0,$.jsx)(xv,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(Sv,{children:[(0,$.jsx)(re,{onClick:r,type:`button`,children:i(`reject`)}),(0,$.jsx)(Cv,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var _v=B(ki)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,vv=B(Oi)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,yv=B.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,bv=B.div`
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
`,xv=B.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Sv=B(ji)`
    margin-top: 4px;
`,Cv=B(e)`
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
`,wv=new Map;function Tv(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Ev(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Dv(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Tv(e,t);if(r.length===0)return;let i=wv.get(n);i||(i=new Map,wv.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Ov(e){wv.delete(e)}function kv(e,t){let n=wv.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Ev(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Av=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function jv(e){return e?e instanceof HTMLInputElement?!Av.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function Mv(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(jv(t))return t;return null}function Nv(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function Pv(e){e.focus(),document.execCommand(`delete`)}function Fv(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function Iv(){let e=V(),[t,n]=(0,Y.useState)(null);if((0,Y.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=Mv(e.target)??Mv(document.activeElement),r=t?Nv(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,$.jsx)(at,{size:14}),disabled:!t.cuttable,onSelect:()=>{xi(t.text),r&&Pv(r)}},{label:e(`copy`),icon:(0,$.jsx)(ft,{size:14}),disabled:!i,onSelect:()=>void xi(t.text)},{label:e(`paste`),icon:(0,$.jsx)(Pt,{size:14}),onSelect:()=>void qi().then(e=>{r&&e&&Fv(r,e)})}]:[{label:e(`copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void xi(t.text)}];return(0,$.jsx)(Ei,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var Lv=B.button`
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
`,Rv=B.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,zv=`modulepreload`,Bv=function(e){return`/`+e},Vv={},Hv=function(e){return e.pathname.endsWith(`.css`)},Uv=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Wv=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Bv(t,n);let r=s(t),i=Hv(r);return Uv(Vv,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:zv,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Gv=(0,Y.lazy)(()=>Wv(()=>import(`./OverviewView-BxEM_eix.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),Kv=(0,Y.lazy)(()=>Wv(()=>import(`./SettingsView-BecJNasY.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),qv=(0,Y.lazy)(()=>Wv(()=>import(`./GalleryView-DwvL7jQj.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),Jv=(0,Y.lazy)(()=>Wv(()=>import(`./RecycleView-CX9jh58m.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,8,6,5]))),Yv=(0,Y.lazy)(()=>Wv(()=>import(`./HistoryView-BCNgm4ZE.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),Xv=0,Zv=new Set;function Qv(e){Zv.add(e),U.send({type:`app.navigate.done`,payload:{path:e}})}var $v=20,ey=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],ty=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function ny(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var ry=4e3,iy=2e4,ay=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function oy(e){return e.history[e.index]??Md(`home`)}function sy(e){return Nd(oy(e))??`files`}function cy(e){let t=oy(e);return Nd(t)?``:e.listing?.path||t}function ly(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||sy(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function uy(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function dy(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||zn().iconSize,gridSize:e.view?.gridSize||t.gridSize||zn().gridSize,sort:e.view?.sort??zn().sort,sortDescending:e.view?.sortDescending??zn().sortDescending,columns:t.columns??zn().columns??[]}}function fy(e=Md(`home`)){return Xv+=1,{id:`tab-${Xv}`,listing:null,loading:!Nd(e),error:null,history:[e],index:0,fresh:!0,view:null}}function py(e){let t=oe(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function my(e){return C(e)?Un(e):void 0}function hy(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return r(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:o(n)})}function gy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function _y(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function vy(){let e=V(),[t,n]=(0,Y.useState)(()=>[fy()]),[i,a]=(0,Y.useState)(()=>t[0].id),[o,s]=(0,Y.useState)(()=>new Set([t[0].id])),c=(0,Y.useRef)(t[0].id),[l,u]=(0,Y.useState)([]),[d,f]=(0,Y.useState)([]),[p,h]=(0,Y.useState)(null),[_,v]=(0,Y.useState)(null),[y,b]=(0,Y.useState)(null),[ee,S]=(0,Y.useState)(()=>{let e=pi(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[w,te]=(0,Y.useState)(!1),[E,D]=(0,Y.useState)(!1),[ne,re]=(0,Y.useState)(!1),ie=(0,Y.useRef)(null),ae=(0,Y.useRef)(null),[se,le]=(0,Y.useState)([]),[A,de]=(0,Y.useState)([]),[pe,me]=(0,Y.useState)(null),[he,j]=(0,Y.useState)(null),[ge,_e]=(0,Y.useState)(null),ve=Zt(),ye=ur(),[xe,M]=(0,Y.useState)(null);(0,Y.useEffect)(()=>(Dr(e=>M(e)),()=>Dr(null)),[]),(0,Y.useEffect)(()=>{if(!xe)return;let t=null,n=!0;return na(xe.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:ra(e)},()=>void 0),()=>{n=!1,ra(t)}},[xe]);let[N,P]=(0,Y.useState)(vi),[Ce,we]=(0,Y.useState)(0),[Te,Ee]=(0,Y.useState)(0),[De,Oe]=(0,Y.useState)(0),[ke,Ae]=(0,Y.useState)(null),Me=(0,Y.useRef)(0),[F,Ne]=(0,Y.useState)(vi),[Pe,Fe]=(0,Y.useState)(0),[L,Ie]=(0,Y.useState)(0),[Le,Re]=(0,Y.useState)(0),[ze,Be]=(0,Y.useState)(0),Ve=(0,Y.useRef)(ze);Ve.current=ze;let[He,Ue]=(0,Y.useState)([]),[Ge,qe]=(0,Y.useState)(10),[R,Xe]=(0,Y.useState)(null),Ze=Ye(Se(R?.themeMode)),Qe=(0,Y.useMemo)(()=>(R?.favorites??[]).map(e=>x(e.path)),[R?.favorites]),[$e,et]=(0,Y.useState)(0),[z,nt]=(0,Y.useState)(()=>Qr()),[rt,at]=(0,Y.useState)(0),[st,ct]=(0,Y.useState)(0),[lt,dt]=(0,Y.useState)(0),[pt,mt]=(0,Y.useState)(!0),[ht,yt]=(0,Y.useState)(()=>{let e=pi(`yafm.preview.width`,320);return e>=220?e:320}),[bt,St]=(0,Y.useState)(null),[B,Ct]=(0,Y.useState)(null),[wt,Ot]=(0,Y.useState)({kind:null,info:null}),[At,Mt]=(0,Y.useState)(`primary`),[Nt,Pt]=(0,Y.useState)(null),[Ft,It]=(0,Y.useState)(null),[Lt,Rt]=(0,Y.useState)(null),[zt,Ht]=(0,Y.useState)(null),[Ut,Wt]=(0,Y.useState)(null),[Gt,Kt]=(0,Y.useState)({primary:0,secondary:0}),[qt,Yt]=(0,Y.useState)({primary:null,secondary:null}),[Xt,Qt]=(0,Y.useState)(null),[$t,en]=(0,Y.useState)([]),[tn,rn]=(0,Y.useState)({}),[an,on]=(0,Y.useState)(!1),[ln,dn]=(0,Y.useState)(null),pn=(0,Y.useRef)(null),[mn,gn]=(0,Y.useState)(null),[Sn,wn]=(0,Y.useState)(null),Tn=(0,Y.useRef)([]),Dn=(0,Y.useRef)([]),[Mn,Fn]=(0,Y.useState)([]),[Rn,Bn]=(0,Y.useState)([]),[Gn,Kn]=(0,Y.useState)(!1),[Yn,Xn]=(0,Y.useState)(ov),[Qn,ar]=(0,Y.useState)(cv),[or,sr]=(0,Y.useState)(uv),[lr,W]=(0,Y.useState)(fv),[dr,fr]=(0,Y.useState)(mv),mr=(0,Y.useCallback)(e=>{Xn(e),sv(e)},[]),hr=(0,Y.useCallback)(e=>{ar(e),lv(e)},[]),gr=(0,Y.useCallback)(e=>{e.mode&&(sr(e.mode),dv(e.mode)),e.gridSize!==void 0&&(W(e.gridSize),pv(e.gridSize)),e.iconSize!==void 0&&(fr(e.iconSize),hv(e.iconSize))},[]),_r=(0,Y.useMemo)(()=>Gn?new Set(Rn.map(e=>e.path)):new Set,[Rn,Gn]),[vr,br]=(0,Y.useState)(!1),[xr,Sr]=(0,Y.useState)([]),[Cr,Tr]=(0,Y.useState)(null),Er=(0,Y.useRef)(0),[Mr,Ir]=(0,Y.useState)(()=>{let e=_i(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?uy({x:e.x,y:e.y}):uy({x:Math.max(20,window.innerWidth-340),y:110})}),Lr=(0,Y.useCallback)(()=>{Ir(e=>uy(e)),br(!0)},[]),G=t.find(e=>e.id===i)??t[0],K=sy(G),Br=oy(G),Vr=cy(G),Gr=K===`files`?G.listing?.parent??O(Vr):null,q=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,qr=K===`files`&&q!==void 0,Jr=w||E,Yr=q?cy(q):``,ni=q?q.listing?.parent??O(Yr):null,ri=qr&&q&&At===`secondary`?q:G,ai=R?.defaultView??zn(),oi=dy(ri,ai);(0,Y.useEffect)(()=>{je(R?.accentColor,R?.secondaryColor,Ze)},[R?.accentColor,R?.secondaryColor,Ze]),(0,Y.useEffect)(()=>{Q_(R?.fonts)},[R?.fonts]),(0,Y.useEffect)(()=>{be(R?.timeFormat,R?.timeFormatPattern),Ke(R?.relativeTime,R?.relativeTimeWindowMinutes)},[R?.timeFormat,R?.timeFormatPattern,R?.relativeTime,R?.relativeTimeWindowMinutes]),(0,Y.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!R?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[R?.backgroundSource]),(0,Y.useEffect)(()=>(Jn(e=>new Promise(t=>{Tr({id:++Er.current,prompt:e,resolve:t})})),()=>Jn(null)),[]),(0,Y.useEffect)(()=>{Mt(`primary`)},[i]),(0,Y.useEffect)(()=>{Ne(vi),Ie(0),Re(0)},[K]),(0,Y.useEffect)(()=>{Ie(0)},[F.query,F.matchCase,F.regex]),(0,Y.useEffect)(()=>{Ie(e=>Le===0?0:Math.min(e,Le-1))},[Le]);let si=oi.columns.includes(`linkCount`),li=(0,Y.useMemo)(()=>{let e={},t=Xr(R),n={};for(let[e,t]of Object.entries(R?.placeNames??{}))n[x(e)]=t;for(let t of se)e[x(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=x(t),i=se.find(e=>x(e.path)===r);e[r]={name:n[r]??i?.name??(oe(t)||t),path:t,kind:`folder`,icon:i?.icon??R?.placeIcons?.[t]??null}}return e},[se,R]),ui=Dd(),fi=(0,Y.useMemo)(()=>({places:li,useIcons:R?.systemIcons===!1}),[li,R?.systemIcons]),hi=R?.defaultView?.showImages??zn().showImages,yi=R?.defaultView?.imageStripHeight??zn().imageStripHeight,bi=K===`home`?(0,$.jsx)(jt,{size:13}):K===`settings`?(0,$.jsx)(xt,{size:13}):K===`recycle`?(0,$.jsx)(ot,{size:13}):K===`gallery`?(0,$.jsx)(Tt,{size:13}):K===`history`?(0,$.jsx)(Bt,{size:13}):void 0,xi=N.open&&N.query.length>0,Si=(0,Y.useDeferredValue)(N),Ci=(0,Y.useMemo)(()=>xi&&ri.listing?ri.listing.entries.filter(e=>mi(e.isDirectory?da(fi,e.fullPath,e.name):e.name,Si)).map(e=>e.fullPath):[],[xi,Si,ri.listing,fi]);(0,Y.useEffect)(()=>{we(0)},[N.query,N.matchCase,N.regex,ri.listing?.path]);let wi=Ci.length===0?-1:Math.min(Ce,Ci.length-1);(0,Y.useEffect)(()=>{s(e=>e.has(i)?e:new Set([i]))},[i]);let Ti=(0,Y.useRef)(null),Di=(0,Y.useRef)(ri.id);Di.current=ri.id;let Oi=ri.id,ki=oy(ri);(0,Y.useEffect)(()=>{let e=Ti.current;if(!e)return;let t=t=>Dv(e,t.target,Di.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Ai=(0,Y.useRef)(null);(0,Y.useEffect)(()=>{let e=Ai.current;Ai.current={id:Oi,location:ki},e&&e.id===Oi&&e.location!==ki&&Ov(Oi)},[Oi,ki]),(0,Y.useEffect)(()=>{let e=Ti.current;if(e)return kv(e,Oi)},[Oi,ki]);let ji=(0,Y.useCallback)(()=>{P(e=>({...e,open:!1,query:``})),we(0)},[]),Mi=(0,Y.useCallback)(()=>{P(e=>({...e,open:!0})),Ee(e=>e+1)},[]),Ni=(0,Y.useCallback)(()=>{Ne(e=>({...e,open:!0})),Fe(e=>e+1)},[]),Pi=(0,Y.useCallback)(()=>{Ne(vi),Ie(0),Re(0)},[]),Li=(0,Y.useCallback)(e=>{Ie(t=>Le===0?0:(Math.min(t,Le-1)+e+Le)%Le)},[Le]),Ri=(0,Y.useCallback)(e=>{P(t=>({...t,open:!0,query:t.open?t.query+e:e})),Ee(e=>e+1)},[]),zi=(0,Y.useCallback)(e=>{we(t=>Ci.length===0?0:(Math.min(t,Ci.length-1)+e+Ci.length)%Ci.length)},[Ci.length]),X=(0,Y.useRef)({tabs:t,activeId:i,activePane:At});X.current={tabs:t,activeId:i,activePane:At};let Bi=(0,Y.useRef)(R);Bi.current=R;let Vi=(0,Y.useRef)(!1),Ui=(0,Y.useRef)([]),Z=(0,Y.useCallback)((e,t)=>{n(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Wi=(0,Y.useRef)(new Map),Gi=(0,Y.useCallback)(e=>{let t=(Wi.current.get(e)??0)+1;return Wi.current.set(e,t),()=>Wi.current.get(e)===t},[]),Ki=(0,Y.useRef)(new Map),qi=(0,Y.useRef)(new Map),Ji=(0,Y.useRef)(new Map),Yi=(0,Y.useCallback)((e,t)=>{let n=Ji.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Xi=(0,Y.useCallback)(e=>{let t=Ki.current.get(e.path),n=qi.current.get(e.path),r=Yi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Yi]),Zi=(0,Y.useCallback)((e,t)=>{U.available&&t&&e===ly(X.current)&&U.send({type:`fs.focus`,payload:{path:t}})},[]),Qi=(0,Y.useCallback)(async(e,t,n)=>{if(!(t&&fe(t)))try{let r=(await qn(t,si)).listing;if(!n()||!r)return;Z(e,e=>e.loading?{listing:Xi({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[si,Z,Xi]),Q=(0,Y.useCallback)(async(e,t,n=!1)=>{let r=Gi(e);ji(),Zi(e,t);let i=!n||!X.current.tabs.find(t=>t.id===e)?.listing,a=!n&&t!==void 0;Z(e,e=>{if(!a)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&m(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{i&&Qi(e,t,r);let o=t&&fe(t)?await ci(t,n?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await Ln(t,!0,si,Ve.current,t?my(t):void 0,e,n);if(!r())return;if(o.unchanged){Z(e,()=>({loading:!1}));return}Z(e,e=>({listing:Xi(o),view:o.view??null,loading:!1,fresh:!1,history:a?e.history.map((t,n)=>n===e.index?o.path:t):e.history,index:e.index})),!n&&!fe(o.path)&&nr(o.path).then(()=>et(e=>e+1))}catch(i){if(!r())return;let a=X.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?cy(a):``,s=O(o),c=ce(i);if(o&&er(c)){let i=We(o),a=await Ea(i,!!Un(i));if(a){In(i,a),r()&&Q(e,t,n);return}}Z(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...n?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Gi,si,Z,Zi,ji,Qi,Xi]),oa=(0,Y.useRef)(new Set),sa=(0,Y.useRef)(new Set),la=(0,Y.useCallback)((e,t,n)=>sa.current.has(e)?Ii(t,n):t,[]),fa=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||sy(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||pa.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(oa.current.add(i))try{let i=await jn(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);Z(e,a=>{let o=a.listing;if(!o||!m(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...Yi(o.path,i.entries)],c=i.total,l=la(e,s,dy(t,ai));return c>0&&l.length>=c&&sa.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{oa.current.delete(i)}},[Yi,Z,la,ai]),pa=(0,Y.useRef)(new Set),ma=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&sy(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&pa.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await jn(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(ry,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(Yi(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;Z(e,r=>{let a=r.listing;return!a||!m(a.path,n.path)||a.entries.length!==n.entries.length?{}:(sa.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{pa.current.delete(e)}},[Yi,Z]),ha=(0,Y.useCallback)(async e=>{await ma(e)},[ma]),ga=ri.id,_a=sy(ri),va=ri.listing?.entries.length??0,ya=ri.listing?.total??0;(0,Y.useEffect)(()=>{N.open&&N.query.length!==0&&(_a!==`files`||va>=ya||ma(ga))},[N.open,N.query,ga,_a,va,ya,ma]),(0,Y.useEffect)(()=>{if(oi.mode!==`grid`||_a!==`files`||va>=ya||ya>iy||fe(ri.listing?.path??``))return;let e=window.setTimeout(()=>void ma(ga),300);return()=>window.clearTimeout(e)},[oi.mode,ga,_a,va,ya,ma,ri.listing?.path]);let ba=(0,Y.useCallback)((e,t)=>{let n=Pd(t);n&&(Nd(n)?(ji(),Gi(e),Z(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[Gi,Q,Z,ji]),xa=(0,Y.useCallback)(async(e,t,n)=>{if(ji(),Nd(t)){Gi(e),Z(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Gi(e);Zi(e,t),Z(e,()=>({index:n,listing:null,loading:!0,error:null}));try{fe(t)||Qi(e,t,r);let n=fe(t)?await ci(t):await Ln(t,!0,si,Ve.current,my(t),e);if(!r())return;Z(e,()=>({listing:Xi(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=ce(i);if(er(a)){let i=We(t),a=await Ea(i,!!Un(i));if(a){In(i,a),r()&&xa(e,t,n);return}}Z(e,()=>({listing:{path:t,parent:O(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:ce(i)}))}},[Gi,si,Z,Zi,ji,Qi,Xi]),Sa=(0,Y.useCallback)((e,t=!0,r=!0)=>{let{tabs:i,activeId:o}=X.current,s=(r?i.find(e=>e.id===o&&!e.hidden):void 0)?.group,c={...fy(e??Md(`home`)),group:s};return n(e=>{if(!s||!e.some(e=>e.group===s))return[...e,c];let t=e.reduce((e,t,n)=>t.group===s?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&a(c.id),e&&!Nd(e)&&Q(c.id,e),c.id},[Q]),Ca=(0,Y.useCallback)(e=>{for(let t of X.current.tabs)sy(t)===`files`&&m(cy(t),e)&&Q(t.id,e,!0)},[Q]),Ta=(0,Y.useCallback)((e,t)=>{let n=oe(t);for(let r of X.current.tabs)r.listing?.entries.some(t=>m(t.fullPath,e))&&Z(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>m(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[Z]),Da=(0,Y.useRef)([]);(0,Y.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&C(t)&&e.add(x(We(t)))}let n=Da.current.filter(t=>!e.has(t));Da.current=[...e],n.length>0&&bn(n)},[t]);let Oa=(0,Y.useCallback)((e,t=!1)=>{t?Sa(Md(e)):ba(X.current.activeId,Md(e))},[Sa,ba]),ka=(0,Y.useCallback)(()=>{let e=pn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Aa=(0,Y.useCallback)(e=>{let{tabs:t,activeId:r}=X.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let o=t.filter(e=>i.has(e.id));if(o.length===0)return;let s=!1;for(let e of o)e.hidden||(s=!0,Dn.current.push(oy(e)),Dn.current.length>$v&&Dn.current.shift());s&&Fn([...Dn.current]);let c=t.filter(e=>!i.has(e.id));if(c.length===0){let e=fy();n([e]),a(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);n(c),i.has(r)&&a(c[Math.min(l,c.length-1)].id)},[]),ja=(0,Y.useCallback)(e=>Aa([e]),[Aa]),Ma=(0,Y.useCallback)(()=>{let e=Dn.current.pop();if(!e)return;Fn([...Dn.current]);let t={...fy(e),fresh:!1};n(e=>[...e,t]),a(t.id),sy(t)===`files`&&Q(t.id,cy(t))},[Q]),Na=(0,Y.useCallback)(e=>{let t=Dn.current,r=t[e];if(!r)return;t.splice(e,1),Fn([...t]);let i={...fy(r),fresh:!1};n(e=>[...e,i]),a(i.id),sy(i)===`files`&&Q(i.id,cy(i))},[Q]),Pa=(0,Y.useCallback)(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let r={...fy(oy(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};n(t=>{let n=t.findIndex(t=>t.id===e);return n<0?[...t,r]:[...t.slice(0,n+1),r,...t.slice(n+1)]}),a(r.id),sy(r)===`files`&&Q(r.id,cy(r),!0)},[Q]),Fa=(e,t)=>{if(t.ctrlKey||t.metaKey)s(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),c.current=e;else{if(t.shiftKey&&c.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(c.current),r=t.indexOf(e);if(n>=0&&r>=0){s(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),a(e);return}}s(new Set([e])),c.current=e,a(e)}},Ia=(0,Y.useCallback)((e,t)=>{n(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),La=(t,n)=>{let r={id:ny(),name:t.trim()||e(`group`),color:n??ey[l.length%ey.length],collapsed:!1};return u(e=>[...e,r]),r},Ra=(e,t)=>{n(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},za=(e,t)=>u(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Ba=(e,t)=>u(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Va=e=>{u(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ha=e=>{u(t=>t.filter(t=>t.id!==e)),n(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Wa=e=>{let t=X.current.tabs.filter(t=>t.group===e);u(t=>t.filter(t=>t.id!==e)),t.length>0&&Aa(t.map(e=>e.id))},Ga=e=>{let t=l.find(t=>t.id===e);if(!t)return;let r=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(r.length===0)return;let i={id:ny(),name:t.name,color:t.color,collapsed:!1},o=r.map(e=>({...fy(oy(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));u(e=>[...e,i]),n(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...o),r}),a(o[0].id);for(let e of o)sy(e)===`files`&&Q(e.id,cy(e),!0)},Ka=e=>{let t=l.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(f(e=>[...e,{name:t.name,color:t.color,tabs:n.map(oy)}]),u(t=>t.filter(t=>t.id!==e)),Aa(n.map(e=>e.id)))},qa=e=>{let t=d[e];if(!t)return;let r={id:ny(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...fy(e),fresh:!1,group:r.id}));if(i.length!==0){u(e=>[...e,r]),n(e=>[...e,...i]),f(t=>t.filter((t,n)=>n!==e)),a(i[0].id);for(let e of i){if(sy(e)!==`files`)continue;let t=cy(e);Q(e.id,t,!0),Nd(t)||nr(t).then(()=>et(e=>e+1))}}},Ja=(e,t)=>{if(!d[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(oy);r.length!==0&&(f(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Aa(t))},Ya=e=>{let t={...fy(),group:e};n(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),u(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),a(t.id)},Xa=(e,t,r=!1)=>{n(n=>{let i=n.filter(t=>t.group===e),a=n.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return n;let o=n.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return n;let c=r?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Za=e=>{n(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},Qa=e=>{n(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},eo=(e,t)=>{let n=_;v(null),n&&(n.kind===`rename-group`?za(n.group,e):Ra(n.tabs,La(e,t).id))},to=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>o.has(e.id)).map(e=>e.id),s=a.includes(n)&&a.length>1?a:[n],c=s.length>1,u=s.every(e=>r.find(t=>t.id===e)?.pinned),f=s.filter(e=>r.find(t=>t.id===e)?.group),p=[{label:e(`new_group`),icon:(0,$.jsx)(gt,{size:14}),onSelect:()=>v({kind:`new-group`,tabs:s})},...l.map(e=>({label:e.name,icon:(0,$.jsx)(xy,{style:{background:e.color}}),checked:s.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Ra(s,e.id)}))];f.length>0&&p.push({label:e(`remove_from_group`),icon:(0,$.jsx)(tt,{size:14}),separatorBefore:!0,onSelect:()=>Ra(s,null)}),d.forEach((t,n)=>{p.push({label:`${t.name} (${t.tabs.length})`,icon:(0,$.jsx)(Sy,{$color:t.color}),onSelect:()=>Ja(n,s),...n===0?{group:e(`saved_groups`)}:{}})});let m=[];return c||m.push({label:e(`duplicate`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>Pa(i.id)}),m.push({label:c?`${e(u?`unpin_tabs`:`pin_tabs`)} (${s.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,$.jsx)(Dt,{size:14}),onSelect:()=>Ia(s,!u)}),m.push({label:e(`group`),icon:(0,$.jsx)(Jt,{size:16}),children:p,onSelect:()=>void 0}),m.push({label:c?`${e(`close_tabs`)} (${s.length})`:e(`close_tab`),icon:(0,$.jsx)(tt,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of s)ja(e)}}),m},no=(e,t,n)=>{o.has(e)||(s(new Set([e])),c.current=e),h({x:t,y:n,tab:e})},ro=t=>{let n=l.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,$.jsx)(gt,{size:14}),onSelect:()=>Ya(n.id)},{label:e(`duplicate_group`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>Ga(n.id)},{label:e(`save_group`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>Ka(n.id)},{label:e(`rename_group`),icon:(0,$.jsx)(un,{size:14}),separatorBefore:!0,onSelect:()=>v({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,$.jsx)(ut,{size:12}),onSelect:()=>Va(n.id)},{label:e(`color`),icon:(0,$.jsx)(H,{size:16}),children:ey.map((t,r)=>({label:e(ty[r]),icon:(0,$.jsx)(xy,{style:{background:t}}),checked:n.color===t,onSelect:()=>Ba(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,$.jsx)(tt,{size:14}),separatorBefore:!0,onSelect:()=>Ha(n.id)},{label:e(`delete_group`),icon:(0,$.jsx)(ot,{size:14}),danger:!0,onSelect:()=>Wa(n.id)}]:[]},io=(0,Y.useCallback)((e,t=!1)=>{t?Sa(e):ba(ly(X.current),e??Md(`home`))},[ba,Sa]),ao=(0,Y.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;a(r[i].id)},[]),oo=(0,Y.useCallback)((e,t)=>{X.current.tabs.find(t=>t.id===e)?.splitWith===t&&(n(e=>e.filter(e=>e.id!==t)),Z(e,()=>({splitWith:void 0})),Mt(`primary`))},[Z]),so=(0,Y.useCallback)(()=>{ie.current!==null&&window.clearTimeout(ie.current),ie.current=null,ae.current=null,D(!1)},[]),co=(0,Y.useCallback)(()=>{let e=ae.current;so(),e&&oo(e.hostId,e.paneId)},[so,oo]);(0,Y.useEffect)(()=>()=>{ie.current!==null&&window.clearTimeout(ie.current),ie.current=null,ae.current=null},[]),(0,Y.useEffect)(()=>{if(!w)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>te(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[w]);let lo=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,r=e.find(e=>e.id===t);if(!r||sy(r)!==`files`)return;if(ae.current?.hostId===t){so(),te(!0);return}ae.current&&co();let i=r.splitWith?e.find(e=>e.id===r.splitWith):void 0;if(i){if(kt()){oo(t,i.id);return}ae.current={hostId:t,paneId:i.id},D(!0),ie.current=window.setTimeout(()=>{ie.current=null,ae.current=null,oo(t,i.id),D(!1)},200);return}let a=cy(r),o={...fy(a),hidden:!0};D(!1),te(!kt()),n(e=>[...e,o]),Z(t,()=>({splitWith:o.id})),Q(o.id,a),Mt(`primary`)},[so,co,Q,Z,oo]),uo=(0,Y.useCallback)(e=>{yt(e),gi(`yafm.preview.width`,e)},[]),fo=(0,Y.useCallback)((e,t,n)=>Ot(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),po=(0,Y.useCallback)((e,t)=>fo(`gallery`,e,t),[fo]),mo=(0,Y.useCallback)((e,t)=>fo(`recycle`,e,t),[fo]),go=(0,Y.useCallback)(e=>wn({tabId:i,kind:K,text:e}),[i,K]),_o=qr?At===`secondary`?B??bt:bt??B:bt,vo=qr&&At===`secondary`?Gt.secondary:Gt.primary,yo=K===`files`?_o:wt.kind===K?wt.info:null,bo=K===`files`?vo>1?r(e,vo,`k_1_item_selected`,`count_items_selected`):void 0:wt.kind===K?wt.note:void 0,xo=(0,Y.useMemo)(()=>K===`files`&&G.listing?hy(e,G.listing):Sn?.tabId===i&&Sn.kind===K?Sn.text:``,[K,G.listing,i,e,Sn]),So=K===`files`?G.listing?.git??null:null,Co=(0,Y.useRef)(null),wo=e=>{e.preventDefault();let t=Co.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);re(!0);let r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);S(r),gi(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),re(!1)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},To=(e,t,n)=>{t&&Pt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Eo=(0,Y.useCallback)((e,t)=>{Kt(n=>n[e]===t?n:{...n,[e]:t})},[]),Do=(0,Y.useCallback)(e=>Eo(`primary`,e),[Eo]),Oo=(0,Y.useCallback)(e=>Eo(`secondary`,e),[Eo]);(0,Y.useEffect)(()=>{K!==`files`&&Kt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[K]);let ko=(e,t)=>{Gt[e]!==0&&Yt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Ao=async(e,t=!1)=>{let n=Nt;if(Pt(null),!n)return;let r=e===null?await wr(n.directory,t):await kr(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;ji(),Qt(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},jo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===ly(X.current));t&&t.index>0&&xa(t.id,t.history[t.index-1],t.index-1)},[xa]),Mo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===ly(X.current));t&&t.index<t.history.length-1&&xa(t.id,t.history[t.index+1],t.index+1)},[xa]),No=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===ly(X.current));t&&sy(t)===`files`&&t.listing?.parent&&io(t.listing.parent)},[io]),Po=(0,Y.useRef)(null),Fo=(0,Y.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),Io=(0,Y.useCallback)(e=>{e.length!==0&&(Sr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Lr())},[Lr]),Lo=(0,Y.useCallback)(async e=>{let t=await Or(e);t.length!==0&&Io(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Io]),Ro=(0,Y.useCallback)(e=>{let t=new Set(e);Sr(e=>e.filter(e=>!t.has(e.path)))},[]),zo=(0,Y.useCallback)(async e=>{let t=Bi.current;if(!t)return;let n=await Or(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>x(e.path))),i=n.filter(e=>!r.has(x(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Xe(a),await On(a),at(e=>e+1)},[]),Bo=(0,Y.useCallback)(async e=>{let t=Bi.current;if(!t)return;let n=new Set(e.map(x)),r=(t.favorites??[]).filter(e=>!n.has(x(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Xe(i),await On(i),at(e=>e+1)},[]),Ho=(0,Y.useCallback)(()=>Sr([]),[]),Uo=(0,Y.useRef)(-1),Wo=(0,Y.useCallback)(e=>{Bn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Kn(e.move),e.entries.length>0&&Lr()},[Lr]),Go=(0,Y.useCallback)(async()=>{if(U.available)try{let e=await Pr();Uo.current=e.sequence,Wo(e)}catch{}},[Wo]),Ko=(0,Y.useCallback)(async e=>{e.length!==0&&await Nr(e,!1)&&await Go()},[Go]),qo=(0,Y.useRef)(xr);qo.current=xr;let Jo=(0,Y.useRef)(vr);Jo.current=vr;let Yo=(0,Y.useRef)(!1);(0,Y.useEffect)(()=>{let e=R?.trayAutoShow??xn().trayAutoShow,t=t=>{e&&mc(t)&&(Jo.current||(Yo.current=!0),Lr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Yo.current&&window.setTimeout(()=>{Yo.current&&qo.current.length===0&&br(!1),Yo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Lr,R?.trayAutoShow]),(0,Y.useEffect)(()=>{let e=()=>Ir(e=>uy(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Xo=(0,Y.useCallback)(async()=>{let e=qo.current;if(e.length>0){let t=await Or(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Sr(e=>e.filter(e=>n.has(e.path)))}await Go()},[Go]),Zo=(0,Y.useCallback)(()=>{Xo(),dt(e=>e+1),Fo()},[Xo,Fo]),Qo=(0,Y.useCallback)(e=>{let t=uy(e);Ir(t),di(`yafm.tray.position`,t)},[]),$o=(0,Y.useCallback)(()=>{Yo.current=!1,vr?br(!1):Lr()},[Lr,vr]),es=(0,Y.useCallback)(async(t,n,r)=>{let i=await cr(t,n,r);if(i.cancelled)return;if(!i.ok){wa(i.error??e(`the_files_could_not_be_transferred`));return}r&&Ro(t),dt(e=>e+1),Fo(),Go();let{tabs:a,activeId:o,activePane:s}=X.current,c=a.find(e=>e.id===ly({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&m(cy(c),n)&&(Me.current+=1,Ae({directory:n,paths:i.created,token:Me.current}))},[Fo,Go,Ro]);(0,Y.useEffect)(()=>{if(!U.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await $i(),t=n&&e.some(e=>{let t=Tn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Tn.current=e,en(e),t&&on(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),U.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let ts=(0,Y.useCallback)(()=>{ea().then(()=>$i().then(e=>{Tn.current=e,en(e)},()=>void 0))},[]),ns=(0,Y.useCallback)(e=>{ta(e)},[]);(0,Y.useEffect)(()=>{if(!U.available)return;let e=()=>{ia().then(rn,()=>void 0)};return e(),Hi(`fs.busy.changed`,t=>{t?.entries?rn(aa(t.entries)):e()})},[]),(0,Y.useEffect)(()=>{if(!U.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Pr();if(!e||t.sequence===Uo.current)return;Uo.current=t.sequence,Wo(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Wo]);let rs=(0,Y.useCallback)(async e=>{let t=e?await pr():await yr();t.ok?(dt(e=>e+1),Fo()):t.error&&!t.error.startsWith(`Nothing to`)&&wa(t.error)},[Fo]),is=(0,Y.useRef)(si);(0,Y.useEffect)(()=>{is.current!==si&&(is.current=si,Fo())},[si,Fo]);let as=(0,Y.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||sy(r)!==`files`)return;let i=cy(r),a=Bi.current?.defaultView??zn(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||zn().iconSize,gridSize:r.view?.gridSize||a.gridSize||zn().gridSize,sort:r.view?.sort??zn().sort,sortDescending:r.view?.sortDescending??zn().sortDescending,...t};Z(e,()=>({view:o})),Po.current!==null&&window.clearTimeout(Po.current),Po.current=window.setTimeout(()=>{Po.current=null,Vn(i,o)},250)},[Z]),os=(0,Y.useCallback)(e=>{as(ly(X.current),e)},[as]),ss=(0,Y.useCallback)(e=>{let t=Bi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??zn(),columns:e}};Xe(n),On(n)},[]),cs=(0,Y.useCallback)(e=>{let t=Bi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??zn(),showImages:e}};Xe(n),On(n)},[]),ls=(0,Y.useCallback)(e=>{let t=Bi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??zn(),imageStripHeight:e}};Xe(n),On(n)},[]),us=(0,Y.useCallback)(e=>{let t=Bi.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??zn(),gridSize:e.gridSize}};Xe(n),On(n)},[]),ds=(0,Y.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||sy(i)!==`files`||!i.listing)return;let a=cy(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Z(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),vn(a,t,n,r)},[Z]),fs=(0,Y.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=dy(n,Bi.current?.defaultView??zn());as(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,cy(n),!0)},[as,Q]),ps=(0,Y.useCallback)((e,t,r=!1,i)=>{n(n=>{let a=n.findIndex(t=>t.id===e);if(a<0||e===t)return n;let o=i===void 0?n[a]:{...n[a],group:i??void 0,pinned:!i&&n[a].pinned},s=n.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?n:(s.splice(r?c+1:c,0,o),s)})},[]),ms=(0,Y.useCallback)(()=>{tr().then(le,()=>le([]))},[]),hs=(0,Y.useCallback)(e=>{f(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Pd).filter(e=>e!==null);if(t.length===0)return!1;let r=new Set(e.pinnedTabs??[]),i=t.map((t,n)=>e.restoreTabs||r.has(n));if(!i.some(Boolean))return!1;let o=t.map((e,t)=>t).filter(e=>i[e]),s=o.map(e=>({...fy(t[e]),fresh:!1,pinned:r.has(e)})),c=new Map(o.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!s[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)s[n]={...s[n],group:t.id}}}n(s),u(l);let d=Math.min(Math.max(c.get(e.activeTab??0)??0,0),s.length-1),p=s[d].group;if(p&&l.some(e=>e.id===p&&e.collapsed)){let e=s.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(d=e)}a(s[d].id);let m=s[d];return(sy(m)===`files`?Q(m.id,cy(m),!0):Promise.resolve()).then(()=>{for(let e of s)e!==m&&sy(e)===`files`&&Q(e.id,cy(e),!0)}),!0},[Q]),gs=(0,Y.useCallback)(e=>{let t=Ui.current;if(Ui.current=[],t.length===0)return;let n=t.filter(e=>!Zv.has(e));for(let e of t)n.includes(e)||Qv(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){ba(r[0].id,n[0]),Qv(n[0]);for(let e of n.slice(1))Sa(e,!0,!1),Qv(e);return}let i=n.map(e=>{let t=Sa(e,!0,!1);return Qv(e),t}).at(-1);i&&setTimeout(()=>a(i),0)},[Sa,ba]),_s=(0,Y.useCallback)(()=>{yn().then(e=>{Xe(e),qe(e.recentLimit);let t=Kr(e.shortcuts);nt(t),ii(Wr(t,`openInNewTab`)),at(e=>e+1),Vi.current||(Vi.current=!0,gs(hs(e)))},()=>{qe(10),Vi.current=!0,gs(!1)})},[gs,hs]),vs=(0,Y.useCallback)(()=>{ir().then(Ue,()=>Ue([]))},[]),ys=(0,Y.useCallback)(()=>{Wn().then(de,()=>de([]))},[]),bs=t.filter(e=>!e.hidden),xs=bs.map(oy),Ss=Math.max(bs.findIndex(e=>e.id===i),0),Cs=bs.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),ws=l.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:bs.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Ts=JSON.stringify([xs,Ss,Cs,ws,d]);(0,Y.useEffect)(()=>{if(!R)return;let e=(R.pinnedTabs?.length??0)>0||(R.tabGroups?.length??0)>0||(R.savedTabGroups?.length??0)>0;if(!R.restoreTabs&&!e&&Cs.length===0&&ws.length===0&&d.length===0)return;let t=setTimeout(()=>void En(xs,Ss,Cs,ws,d),700);return()=>clearTimeout(t)},[Ts,R?.restoreTabs]),(0,Y.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&sy(n)===`files`&&Q(n.id,cy(n),!0),ms(),_s(),ys(),it().then(me,()=>me(null))},[Q,ms,_s,ys]),(0,Y.useEffect)(()=>{if(vt().then(j,()=>j(null)),U.available)return Hi(`update.checked`,()=>{vt().then(j,()=>j(null))})},[]),(0,Y.useEffect)(()=>{if(!U.available)return;let t=Hi(`share.pair.request`,e=>{e.requestId&&e.code&&b({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Hi(`share.pair.code`,t=>{t.code&&wa(e(`pairing_code_code`,{code:t.code}))}),r=Hi(`share.pair.result`,t=>{t.ok===!1&&wa(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,Y.useEffect)(()=>{let e=setInterval(ys,3e4);return()=>clearInterval(e)},[ys]),(0,Y.useEffect)(()=>{K===`home`&&(vs(),ys())},[K,G.id,vs,ys]),(0,Y.useEffect)(()=>{if(U.available)return Hi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;kn(t).then(e=>{Object.keys(e).length!==0&&(_y(Ji.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{if(!U.available)return;let e=U.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>U.send({type:`app.ready`}),200)});return U.send({type:`app.ready`}),e},[]),(0,Y.useEffect)(()=>{if(U.available)return Hi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=X.current,r=e.startup===!0;r&&Zv.has(t)?Qv(t):r&&!Vi.current?Ui.current.includes(t)||Ui.current.push(t):(r&&n.length===1&&n[0].fresh?ba(n[0].id,t):Nd(t)?ba(ly(X.current),t):Sa(t,!0,!1),r&&Qv(t))})},[ba,Sa]),(0,Y.useEffect)(()=>{if(U.available)return Hi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;An(t).then(({sizes:e,counts:r})=>{Object.keys(e).length>0&&(gy(Ki.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(r).length>0&&(gy(qi.current,t,r),n(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...r}}}:e):e))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{let e=e=>{if(Zr(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),jo();return}if(e.key===`BrowserForward`){e.preventDefault(),Mo();return}if(e.key===`Escape`&&N.open){e.preventDefault(),ji();return}let t=zr(e);if(J(z,`closeTab`,t)&&(e.preventDefault(),ja(ly(X.current))),J(z,`newTab`,t)&&(e.preventDefault(),Sa()),J(z,`reopenTab`,t)&&(e.preventDefault(),Ma()),J(z,`goBack`,t)&&(e.preventDefault(),jo()),J(z,`goForward`,t)&&(e.preventDefault(),Mo()),J(z,`goUp`,t)&&(e.preventDefault(),No()),J(z,`find`,t)&&(e.preventDefault(),K===`files`?Mi():Ni()),J(z,`location`,t)&&(e.preventDefault(),ct(e=>e+1)),J(z,`home`,t)){e.preventDefault();let t=se.find(e=>e.kind===`home`)?.path;t&&io(t)}J(z,`iconsView`,t)&&(e.preventDefault(),K===`files`&&os({mode:`grid`})),J(z,`detailsView`,t)&&(e.preventDefault(),K===`files`&&os({mode:`list`})),J(z,`nextTab`,t)&&(e.preventDefault(),ao(1)),J(z,`previousTab`,t)&&(e.preventDefault(),ao(-1)),J(z,`hidden`,t)&&(e.preventDefault(),Cn().then(()=>{dt(e=>e+1),Fo()})),J(z,`undo`,t)&&(e.preventDefault(),rs(!0)),J(z,`redo`,t)&&(e.preventDefault(),rs(!1)),J(z,`statusCenter`,t)&&(e.preventDefault(),dn(null),on(e=>!e)),J(z,`historyPanel`,t)&&(e.preventDefault(),on(!1),dn(e=>e===`history`?null:`history`)),J(z,`sharePanel`,t)&&(e.preventDefault(),on(!1),dn(e=>e===`share`?null:`share`)),J(z,`closedTabsPanel`,t)&&(e.preventDefault(),on(!1),dn(e=>e===`closedTabs`?null:`closedTabs`)),J(z,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(on(!1),dn(e=>e===`view`?null:`view`))),J(z,`fileTray`,t)&&(e.preventDefault(),$o()),J(z,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&mt(e=>!e)),J(z,`overview`,t)&&(e.preventDefault(),dn(null),on(!1),Oa(`home`)),J(z,`recycleBin`,t)&&(e.preventDefault(),dn(null),on(!1),Oa(`recycle`)),J(z,`gallery`,t)&&(e.preventDefault(),dn(null),on(!1),Oa(`gallery`)),J(z,`settings`,t)&&(e.preventDefault(),dn(null),on(!1),Oa(`settings`)),J(z,`sidebar`,t)&&(e.preventDefault(),ka()),J(z,`splitView`,t)?(e.preventDefault(),lo()):Object.keys(z).some(e=>e!==`openInNewTab`&&J(z,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Ri(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[z,K,N.open,ja,Ma,Sa,jo,Mo,No,Mi,Ni,ji,Ri,os,ao,io,se,Fo,rs,lo,Oa,ka,$o]),(0,Y.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),jo()):(e.button===4||e.button===9)&&(e.preventDefault(),Mo())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[jo,Mo]),(0,Y.useEffect)(()=>{if(U.available)return Hi(`app.navigation`,e=>{switch(e?.direction){case`back`:jo();break;case`forward`:Mo()}})},[jo,Mo]);let Es=(0,Y.useMemo)(()=>{let e=new Set;for(let n of t){if(sy(n)!==`files`)continue;let t=cy(n);if(t&&!fe(t)){if(C(t)){let n=O(We(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Ds=Es.join(`\0`);(0,Y.useEffect)(()=>{if(!U.available)return;let e=()=>U.send({type:`fs.watch`,payload:{paths:Es,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[Ds,i]);let Os=sy(ri)===`files`?cy(ri):``;(0,Y.useEffect)(()=>{U.available&&U.send({type:`fs.focus`,payload:{path:Os||null}})},[Os]);let ks=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||sy(n)!==`files`||n.loading)return;let r=cy(n);r&&Q(n.id,r,!0)},[Q]),As=(0,Y.useRef)(new Map),js=(0,Y.useRef)(i);(0,Y.useEffect)(()=>{if(js.current===i)return;js.current=i;let e=Date.now();e-(As.current.get(i)??0)<1e3||(As.current.set(i,e),ks())},[i,ks]),(0,Y.useEffect)(()=>{if(!U.available)return;let e=()=>{document.visibilityState===`visible`&&ks()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[ks]),(0,Y.useEffect)(()=>{if(!U.available)return;let e=e=>{let{tabs:t,activeId:n}=X.current;for(let r of t){if(sy(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=cy(r);t&&fe(t)&&Q(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Q]);let Ms=(0,Y.useCallback)((e,t)=>{let n=!0;for(let r of X.current.tabs){let i=r.listing;if(sy(r)!==`files`||!i||!m(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>m(t.fullPath,e.path)))){n=!1;continue}let a=dy(r,ai);Z(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>m(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(Fi(i,l,a),0,l),(n.total??0)>i.length&&sa.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[Z,ai]);(0,Y.useEffect)(()=>{if(U.available)return Hi(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&Ms(t,e.entries))return;let n=X.current.tabs.filter(e=>sy(e)===`files`&&m(cy(e),t)),r=X.current.tabs.filter(e=>{let n=cy(e);return sy(e)===`files`&&n.length>0&&C(n)&&m(We(n),t)});if(n.length!==0||r.length!==0){$n(t);for(let e of r){let n=X.current.tabs.find(t=>t.id===e.id),r=n?cy(n):``;n&&sy(n)===`files`&&!n.loading&&C(r)&&m(We(r),t)&&Q(e.id,r,!0)}n.length!==0&&Ln(t,!0,si,0,void 0,void 0,!0).then(e=>{let t=t=>Xi({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),r=(n,i)=>{window.setTimeout(()=>{let a=X.current.tabs.find(e=>e.id===n);a&&sy(a)===`files`&&m(cy(a),e.path)&&(a.loading?i>1&&r(n,i-1):Z(n,()=>({listing:t(a.listing??void 0)})))},300)};for(let i of n){let n=X.current.tabs.find(e=>e.id===i.id);n&&sy(n)===`files`&&m(cy(n),e.path)&&(n.loading?r(i.id,10):Z(i.id,()=>({listing:t(n.listing??void 0)})))}},()=>void 0)}})},[si,Q,Z,Ms,Xi]);let Ns=G.index>0,Ps=G.index<G.history.length-1,Fs=(e,t)=>{let n=dy(e,ai),r=e.listing?.path??e.history[e.index]??``,i=C(r),a=i&&g(r);return(0,$.jsx)(Kc,{platform:pe?.platform,busyPaths:tn,confirmDelete:R?.confirmDelete??xn().confirmDelete,cutPaths:_r,previewVideoAudio:R?.previewVideoAudio??xn().previewVideoAudio,previewVideoAutoplay:R?.previewVideoAutoplay??xn().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?St:Ct,onActivate:()=>Mt(t?`primary`:`secondary`),enableShortcuts:!qr||(t?At===`primary`:At===`secondary`),error:e.error,find:e.id===ri.id?{...N,currentPath:wi<0?null:Ci[wi]}:void 0,selectMatchesToken:e.id===ri.id?De:0,selectRequest:e.id===ri.id?ke:null,imageStripHeight:yi,listing:e.listing,loading:e.loading,onImageStripHeight:ls,readOnly:i&&!a||fe(e.listing?.path??``),onOpen:(t,n)=>{n?Sa(t):Q(e.id,t)},onOpenFile:(t,n)=>{fe(t)?ti(t).catch(e=>void wa(ce(e))):T(t)?R?.archiveHandler??xn().archiveHandler?n?Sa(t):Q(e.id,t):rr(t):C(t)?(async()=>{let e=await Nn(t,Ve.current,my(t));if(!e.path&&er(e.error)){let n=We(t),r=Un(n);r&&Pn(n);let i=await Ea(n,!!r);i&&(In(n,i),e=await Nn(t,Ve.current,i))}e.path?rr(e.path):e.error&&wa(e.error)})():rr(t)},onRefresh:()=>{let t=e.listing?.path;t&&Ca(t)},onLoadMore:()=>void fa(e.id),onLoadRest:()=>void ma(e.id),onEnsureComplete:()=>void ha(e.id),onRename:Ta,onSelectionCountChange:t?Do:Oo,onSetTags:(t,n,r)=>ds(e.id,t,n,r),selectionMenuRequest:t?qt.primary:qt.secondary,onSort:t=>fs(e.id,t),onPaste:Zo,onClipboardChanged:()=>void Go(),onTransfer:es,onAddToTray:e=>void Lo(e),onAddFavorite:e=>void zo(e),onRemoveFavorite:e=>void Bo(e),favoritePaths:Qe,onExtractArchive:(e,t)=>void Hs(e,t),onOpenAsArchive:e=>void Gs(e),onAddToStartMenu:(e,t,n)=>void Ws(e,t,n),openOnSingleClick:R?.openOnSingleClick??xn().openOnSingleClick,pendingRename:Xt&&t===(At===`primary`)&&m(Xt.directory,e.listing?.path??``)?Xt.path:null,pendingRenameToken:Xt?.token??0,refreshToken:lt,shortcuts:z,showCheckboxes:R?.showCheckboxes??xn().showCheckboxes,showImages:hi,view:n})},Is=N.open&&(0,$.jsx)(dm,{current:wi,focusToken:Te,matchCase:N.matchCase,mode:N.mode,onClose:ji,onMatchCase:()=>P(e=>({...e,matchCase:!e.matchCase})),onMode:()=>P(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>zi(1),onPrevious:()=>zi(-1),onQuery:e=>P(t=>({...t,query:e})),onRegex:()=>P(e=>({...e,regex:!e.regex})),query:N.query,regex:N.regex,total:Ci.length,onSelectMatches:Ci.length>0?()=>Oe(e=>e+1):void 0}),Ls=K===`files`&&C(Vr),Rs=Ls&&g(Vr),zs=Ls&&G.listing?.archiveEncrypted===!0,Bs=async(e,t,n=!1)=>{let r=We(e),i=await Zn(r,t,Ve.current,my(r),n);if(!i.ok&&er(i.error)){let e=Un(r);e&&Pn(r);let a=await Ea(r,!!e);a&&(In(r,a),i=await Zn(r,t,Ve.current,a,n))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},Vs=async(e,t)=>{let n=O(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t=m(e,Vr)?G.listing?.entries??[]:(await Ln(e,!1,!1,Ve.current,my(e))).entries;r=!(t.length===1&&t[0].isDirectory)}let i=n.includes(`\\`)?`\\`:`/`;return r?`${n.replace(/[\\/]+$/,``)}${i}${py(e)}`:n},Hs=async(t,n)=>{let r=n.endsWith(`-delete`),i=r?n.slice(0,-7):n,a=t.map(We),o=[];if(i===`choose`){let e=O(a[0]),t=e?await Hr(e):null;if(!t)return;for(let e of a)o.push({archive:e,target:t})}else for(let e of a){let t=await Vs(e,i);t&&o.push({archive:e,target:t})}let s=[],c=[];for(let{archive:e,target:t}of o){let n=await Bs(e,t,r);c.push(...n.nested),n.error!==null&&s.push(n.error.length>0&&o.length>1?`${oe(e)}: ${n.error}`:n.error)}_n();for(let e of new Set([...o.map(e=>e.target),Vr]))Ca(e);let l=[];if(s.length>0&&l.push(`${e(`could_not_extract_the_archive`)}\n${s.join(`
`)}`),c.length>0&&l.push(`${e(`some_inner_archives_were_not_extracted`)}\n${c.join(`
`)}`),l.length>0&&wa(l.join(`

`)),s.length>0)return;let u=r&&C(Vr)?o.find(e=>m(We(Vr),e.archive)):void 0;if(u){let e=O(u.archive)??Vr;Z(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Q(G.id,e,!0)}},Us=async(e,t)=>{await Hs([e],t)},Ws=async(t,n,r)=>{let i=await Fr(t,n,r);i.ok?r&&!i.pinned&&wa(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):wa(i.error??e(`could_not_add_the_shortcut`))},Gs=async t=>{await Hn(t)?(ue(t),Q(G.id,t)):wa(e(`this_file_could_not_be_opened_as_an_archive`))},Ks=async e=>{Ls&&await Us(Vr,e)},qs=async()=>{Ls&&await Us(Vr,`choose`)},Js=e=>{let t=Number(e);Be(t),Ve.current=t,Ls&&Q(G.id,Vr,!0)},Ys=K===`home`&&!!R?.overviewBanner,Xs=(0,$.jsxs)(Ty,{children:[(0,$.jsx)(Dy,{"data-shortcut":Ur(z.goBack),disabled:!Ns,onClick:e=>{G.index>0&&$r(e)?Sa(G.history[G.index-1]):jo()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(hn,{})}),(0,$.jsx)(Dy,{"data-shortcut":Ur(z.goForward),disabled:!Ps,onClick:e=>{G.index<G.history.length-1&&$r(e)?Sa(G.history[G.index+1]):Mo()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Et,{})}),(0,$.jsx)(Dy,{"data-shortcut":Ur(z.goUp),disabled:K!==`files`||!Gr,onClick:e=>{Gr&&($r(e)?Sa(Gr):io(Gr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(vm,{focusToken:st,icon:bi,label:K===`files`?void 0:e(Od[K]),onContextMenu:K===`files`?(e,t,n)=>Ht({x:t,y:n,path:e}):void 0,onNavigate:io,path:K===`files`?Vr:Br}),K===`files`&&(!Ls||Rs)&&(0,$.jsx)(Dy,{onClick:e=>To(e,Vr,()=>void Q(G.id,Vr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(gt,{})}),(0,$.jsx)(Dy,{"data-shortcut":Ur(z.find),onClick:()=>K===`files`?Mi():Ni(),title:e(`search`),type:`button`,children:(0,$.jsx)(_t,{})}),K===`files`&&Gt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Rv,{}),(0,$.jsx)(Dy,{onClick:e=>ko(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(sn,{})})]}),(0,$.jsx)(`span`,{ref:gn,style:{display:`contents`}}),Ls&&(0,$.jsxs)(Oy,{children:[(0,$.jsx)(Rv,{}),zs&&(0,$.jsxs)(ky,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Vt,{size:12}),e(`encrypted`)]}),(0,$.jsx)(Dy,{onClick:()=>void qs(),onContextMenu:e=>{e.preventDefault(),It({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,$.jsx)(cn,{})}),(0,$.jsx)(k,{icon:(0,$.jsx)(Je,{size:15}),onChange:Js,options:ay.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(ay.find(e=>e.value===String(ze))?.label??`auto`)}`,value:String(ze)})]})]}),Zs=F.open?{...F,index:L}:null,Qs=t=>{let n=Nd(t);return n?e(Od[n]):I(t,ui)??da(fi,t,Id(t)||e(`files`))},$s=(0,Y.useMemo)(()=>({columns:Yn,gridSize:lr,iconSize:dr,mode:or,sort:`name`,sortDescending:!1}),[Yn,lr,dr,or]),ec=(0,Y.useMemo)(()=>({...oi,columns:[],mode:`grid`}),[oi]),tc=(0,Y.useMemo)(()=>K===`recycle`?{columnList:ev,columns:Yn,defaults:zn(),global:!1,onChange:gr,onColumns:mr,onShowImages:hr,resetSizes:{iconSize:18},resetWidths:!1,showImages:Qn,view:$s}:K===`gallery`?{columnsPanel:!1,defaults:zn(),listIconSize:!1,modeSwitch:!1,onChange:us,view:ec}:{defaults:zn(),onChange:os,onColumns:ss,onShowImages:cs,showImages:hi,view:oi},[K,Yn,Qn,$s,mr,hr,gr,ec,us,oi,os,ss,hi,cs]);return(0,$.jsx)(ca,{value:fi,children:(0,$.jsxs)(yy,{$rounded:ve,children:[(0,$.jsx)(Rd,{settings:R,theme:Ze}),(0,$.jsx)(g_,{activeId:G.id,closedTabs:Mn,groups:l.map(e=>({...e,count:bs.filter(t=>t.group===e.id).length})),selectedTabs:o,onClose:ja,onGroupContextMenu:(e,t,n)=>h({x:t,y:n,group:e}),onNewTab:()=>Sa(),onReorder:ps,onReorderGroup:Xa,onReorderGroupToEnd:Qa,onReorderToEnd:Za,savedGroups:d.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:qa,onOpenHistory:e=>Oa(`history`,e),onRestoreClosed:Na,onTabContextMenu:no,onTabSelect:Fa,onToggleGroup:Va,onTransferToTab:es,onSelect:a,viewMenu:tc,tasks:$t,onClearTasks:ts,onCancelTask:ns,activityOpen:an,onActivityOpenChange:on,panel:ln,onPanelChange:dn,trayCount:xr.length+Rn.length,trayVisible:vr,onToggleTray:$o,split:qr,canSplit:K===`files`,onToggleSplit:lo,details:pt,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>mt(e=>!e),currentFolder:K===`files`&&!fe(Vr)?Vr:``,shortcuts:z,tabs:t.filter(e=>!e.hidden).map(n=>{let r=sy(n),i=cy(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?cy(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?ua(fi,i):void 0,archive:r===`files`&&C(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?I(i,ui)??da(fi,i,oe(i)||e(`files`)):e(Od[r]),partner:a?{title:I(o,ui)??da(fi,o,oe(o)||e(`files`)),place:ua(fi,o)}:void 0}})}),(0,$.jsxs)(by,{children:[(0,$.jsx)(Nm,{activeKind:K,asideRef:pn,currentPath:K===`files`?Br:``,drives:A,historyVersion:$e,onNavigate:io,onOpenView:Oa,homePath:se.find(e=>e.kind===`home`)?.path??``,places:se,recent:He,recentLimit:Ge,version:rt}),(0,$.jsxs)(Cy,{ref:Ti,children:[(0,$.jsxs)(Fy,{children:[(0,$.jsxs)(Iy,{children:[K!==`files`&&(Ys?(0,$.jsx)(Ey,{children:Xs}):Xs),(0,$.jsx)(wy,{children:(0,$.jsxs)(Y.Suspense,{fallback:null,children:[K!==`files`&&F.open&&(0,$.jsx)(dm,{current:L,focusToken:Pe,matchCase:F.matchCase,mode:F.mode,onClose:Pi,onMatchCase:()=>Ne(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Ne(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Li(1),onPrevious:()=>Li(-1),onQuery:e=>Ne(t=>({...t,query:e})),onRegex:()=>Ne(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:F.query,regex:F.regex,total:Le,onSelectMatches:K===`gallery`||K===`recycle`?()=>Oe(e=>e+1):void 0}),K===`files`?qr&&q?(0,$.jsxs)(jy,{ref:Co,children:[(0,$.jsxs)(My,{$eased:!ne,style:{flex:Jr?1:ee},children:[(0,$.jsxs)(Ay,{$active:At===`primary`,onPointerDown:()=>Mt(`primary`),children:[(0,$.jsx)(Dy,{"data-shortcut":Ur(z.goBack),disabled:!Ns,onClick:e=>{let t=G.index-1;t<0||($r(e)?Sa(G.history[t]):xa(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(hn,{})}),(0,$.jsx)(Dy,{"data-shortcut":Ur(z.goForward),disabled:!Ps,onClick:e=>{let t=G.index+1;t>=G.history.length||($r(e)?Sa(G.history[t]):xa(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Et,{})}),(0,$.jsx)(Dy,{"data-shortcut":Ur(z.goUp),disabled:!Gr,onClick:e=>{Gr&&($r(e)?Sa(Gr):Q(G.id,Gr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(vm,{focusToken:At===`primary`?st:void 0,onContextMenu:(e,t,n)=>Ht({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Sa(e):void Q(G.id,e),path:Vr}),(0,$.jsx)(Dy,{onClick:e=>To(e,Vr,()=>void Q(G.id,Vr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(gt,{})}),(0,$.jsx)(Dy,{"data-shortcut":Ur(z.find),onClick:Mi,title:e(`search`),type:`button`,children:(0,$.jsx)(_t,{})}),Gt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Rv,{}),(0,$.jsx)(Dy,{onClick:e=>ko(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(sn,{})})]})]}),Fs(G,!0),At===`primary`&&Is]}),(0,$.jsx)(Ny,{$closing:E,onDoubleClick:()=>S(.5),onPointerDown:wo,title:e(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(My,{$eased:!ne,$folded:Jr,style:{flex:Jr?0:1-ee},children:[(0,$.jsxs)(Ay,{$active:At===`secondary`,onPointerDown:()=>Mt(`secondary`),children:[(0,$.jsx)(Dy,{"data-shortcut":Ur(z.goBack),disabled:q.index<=0,onClick:e=>{let t=q.index-1;t<0||($r(e)?Sa(q.history[t]):xa(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(hn,{})}),(0,$.jsx)(Dy,{"data-shortcut":Ur(z.goForward),disabled:q.index>=q.history.length-1,onClick:e=>{let t=q.index+1;t>=q.history.length||($r(e)?Sa(q.history[t]):xa(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Et,{})}),(0,$.jsx)(Dy,{"data-shortcut":Ur(z.goUp),disabled:!ni,onClick:e=>{ni&&($r(e)?Sa(ni):Q(q.id,ni))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(vm,{focusToken:At===`secondary`?st:void 0,onContextMenu:(e,t,n)=>Ht({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Sa(e):void Q(q.id,e),path:Yr}),(0,$.jsx)(Dy,{onClick:e=>To(e,Yr,()=>void Q(q.id,Yr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(gt,{})}),(0,$.jsx)(Dy,{"data-shortcut":Ur(z.find),onClick:Mi,title:e(`search`),type:`button`,children:(0,$.jsx)(_t,{})}),Gt.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Rv,{}),(0,$.jsx)(Dy,{onClick:e=>ko(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(sn,{})})]})]}),Fs(q,!1),At===`secondary`&&Is]})]}):(0,$.jsxs)($.Fragment,{children:[Xs,(0,$.jsxs)(Py,{children:[Fs(G,!0),Is]})]}):K===`home`?(0,$.jsx)(Gv,{platform:pe?.platform,drives:A,find:Zs,historyVersion:$e,onSearchMatches:Re,homePath:se.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:ys,onHistoryChanged:()=>et(e=>e+1),onAddToTray:e=>void Lo(e),onAddFavorite:e=>void zo(e),onRemoveFavorite:e=>void Bo(e),favoritePaths:Qe,onExtractArchive:(e,t)=>void Hs(e,t),onOpenAsArchive:e=>void Gs(e),onAddToStartMenu:(e,t,n)=>void Ws(e,t,n),settingsVersion:rt,theme:Ze,onOpen:io,onLayoutChanged:_s,onPlacesChanged:le,onRecentCleared:vs,places:se,recent:He,recentLimit:Ge,visibilityVersion:lt}):K===`settings`?(0,$.jsx)(Kv,{appInfo:pe,find:Zs,focusSection:ge,onSearchMatches:Re,onSettingsChanged:_s}):K===`gallery`?(0,$.jsx)(qv,{platform:pe?.platform,toolbarSlot:mn,onStatusChange:go,confirmDelete:R?.confirmDelete??xn().confirmDelete,find:Zs,onSearchMatches:Re,openOnSingleClick:R?.openOnSingleClick??xn().openOnSingleClick,onAddToTray:e=>void Lo(e),onAddFavorite:e=>void zo(e),onRemoveFavorite:e=>void Bo(e),favoritePaths:Qe,onExtractArchive:(e,t)=>void Hs(e,t),onOpenAsArchive:e=>void Gs(e),onAddToStartMenu:(e,t,n)=>void Ws(e,t,n),shortcuts:z,showCheckboxes:R?.showCheckboxes??xn().showCheckboxes,selectMatchesToken:De,onPreviewChange:po,view:oi}):K===`history`?(0,$.jsx)(Yv,{onOpen:(e,t)=>t?Sa(e):io(e),onStatusChange:go,toolbarSlot:mn}):(0,$.jsx)(Jv,{find:Zs,toolbarSlot:mn,columns:Yn,gridSize:lr,iconSize:dr,imageStripHeight:yi,mode:or,onImageStripHeight:ls,onStatusChange:go,onOpenLocation:io,onShowDetails:()=>mt(!0),platform:pe?.platform,selectMatchesToken:De,showPreview:Qn,onPreviewChange:mo})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,$.jsx)(Vo,{emptyNote:e(`nothing_selected`),info:yo,onWidth:uo,open:pt,selectionNote:bo,videoAudio:R?.previewVideoAudio??xn().previewVideoAudio,videoAutoplay:R?.previewVideoAutoplay??xn().previewVideoAutoplay,width:ht})]}),(0,$.jsxs)(Vy,{children:[(0,$.jsx)(`span`,{children:xo}),pe?(0,$.jsxs)(Ly,{children:[(0,$.jsx)(td,{}),So&&(0,$.jsx)(mu,{git:So}),(0,$.jsxs)(`span`,{children:[`v`,pe.version,` · `,pe.platform]}),pe.debug&&(0,$.jsx)(By,{children:`debug`}),he?.available&&(0,$.jsxs)(Ry,{onClick:e=>{_e(`updates`),Oa(`settings`,$r(e))},title:e(`version_version_is_available`,{version:he.latest}),type:`button`,children:[(0,$.jsx)(zy,{}),e(`update_available`)]})]}):(0,$.jsxs)(Ly,{children:[So&&(0,$.jsx)(mu,{git:So}),(0,$.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,$.jsx)(bc,{clipboardItems:Rn,clipboardMove:Gn,currentDirectory:K===`files`?Br:``,items:xr,onAdd:e=>void Lo(e),onClear:Ho,onClose:()=>br(!1),onCopyToClipboard:e=>void Ko(e),onPosition:Qo,onRemove:Ro,onTransfer:es,position:Mr,visible:vr}),Nt&&(0,$.jsx)(Ua,{creationOnly:!0,directory:Nt.directory,menu:{x:Nt.x,y:Nt.y,paths:[],background:!0},onClose:()=>Pt(null),onCreateFile:e=>void Ao(e),onCreateFolder:e=>void Ao(null,e),shortcuts:z}),zt&&(0,$.jsx)(Ua,{allowCompression:!0,directory:O(zt.path)??zt.path,menu:{x:zt.x,y:zt.y,paths:[zt.path]},onAddToTray:e=>void Lo(e),onAddFavorite:e=>void zo(e),onRemoveFavorite:e=>void Bo(e),favoritePaths:Qe,onExtractArchive:(e,t)=>void Hs(e,t),onOpenAsArchive:e=>void Gs(e),onAddToStartMenu:(e,t,n)=>void Ws(e,t,n),onArchiveCreated:e=>{e&&Ca(O(zt.path)??zt.path)},onClose:()=>Ht(null),onCompressTo:(e,t)=>Wt({paths:e,name:t}),onCopy:(e,t)=>void Nr(e,t),onDelete:e=>void jr(e,!1).then(()=>Ca(O(zt.path)??zt.path)),onOpen:(e,t)=>t?Sa(e):void Q(G.id,e),onOpenFile:e=>void rr(e),onPaste:e=>void Rr(e).then(t=>{t.ok&&Ca(e)}),onRefresh:()=>Ca(zt.path),shortcuts:z,target:{path:zt.path,isDirectory:!0}}),Ut&&(0,$.jsx)($a,{initialDirectory:O(zt?.path??Vr)??Vr,initialName:Ut.name,onCancel:()=>Wt(null),onCompress:async e=>{let t=await Ar(Ut.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&wa(t.error),t.ok)}}),Lt&&(0,$.jsx)(Ei,{items:[{label:Qs(Lt.tab.history[Lt.tab.index]??``),icon:(0,$.jsx)(Fd,{location:Lt.tab.history[Lt.tab.index]??``}),tooltip:Lt.tab.history[Lt.tab.index]??``,disabled:!0,onSelect:()=>void 0},...Lt.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>Lt.direction===`back`?e<Lt.tab.index:e>Lt.tab.index).sort((e,t)=>Lt.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Qs(e),icon:(0,$.jsx)(Fd,{location:e}),tooltip:e,onSelect:()=>{let n=Lt.tab;Rt(null),xa(n.id,e,t)}}))],onClose:()=>Rt(null),x:Lt.x,y:Lt.y}),p&&`tab`in p&&(0,$.jsx)(Ei,{items:to(p.tab),onClose:()=>h(null),x:p.x,y:p.y}),p&&`group`in p&&(0,$.jsx)(Ei,{items:ro(p.group),onClose:()=>h(null),x:p.x,y:p.y}),_&&(0,$.jsx)(ho,{colors:_.kind===`new-group`?ey.map((t,n)=>({value:t,label:e(ty[n])})):void 0,confirmLabel:e(`ok`),initial:_.kind===`rename-group`?_.value:e(`group`),initialColor:_.kind===`new-group`?ey[l.length%ey.length]:void 0,onCancel:()=>v(null),onConfirm:eo,title:_.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,$.jsx)(Iv,{}),Ft&&(0,$.jsx)(Ei,{items:[{label:e(`extract_here`),onSelect:()=>void Ks(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Ks(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Ks(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Ks(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Ks(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Ks(`auto-delete`)}],onClose:()=>It(null),x:Ft.x,y:Ft.y}),Cr&&(0,$.jsx)(zd,{action:Cr.prompt.action,delaySeconds:Cr.prompt.delaySeconds,hits:Cr.prompt.hits,onCancel:()=>{Cr.resolve(!1),Tr(null)},onConfirm:()=>{Cr.resolve(!0),Tr(null)},permanent:Cr.prompt.permanent},Cr.id),(0,$.jsx)($d,{}),(0,$.jsx)(am,{}),(0,$.jsx)(im,{}),ye&&(0,$.jsx)(sf,{request:ye}),xe&&(0,$.jsx)(kp,{conflicts:xe.conflicts,move:xe.move,defaultAction:R?.conflictDefaultAction??xn().conflictDefaultAction,remember:R?.conflictRememberChoice??xn().conflictRememberChoice,onResolve:e=>{xe.resolve(e),M(null)}}),y&&(0,$.jsx)(gv,{code:y.code,deviceName:y.deviceName,onAccept:()=>{ei(y.requestId,!0),b(null)},onReject:()=>{ei(y.requestId,!1),b(null)}}),(0,$.jsx)(G_,{}),(0,$.jsx)(nn,{})]})})}var yy=B.div`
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
`,by=B.div`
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
`,xy=B.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Sy=B.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,Cy=B.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,wy=B.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Ot}
`,Ty=B.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${Ct}
`,Ey=B.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Dy=Lv,Oy=B.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,ky=B.span`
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
`,Ay=B.div`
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
    ${({$active:e})=>!e&&Nt`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,jy=B.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,My=B.div`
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
    ${({$folded:e})=>e&&qt}
`,Ny=B.div`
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
`,Py=B.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Fy=B.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Iy=B.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ly=B.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Ry=B.button`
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
`,zy=B.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,By=B.span`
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
`,Vy=B.footer`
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
`;async function Hy(){return U.available?await U.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ht()?`dark`:`light`;var Uy=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,Uy),Re(),Me(),window.addEventListener(`pagehide`,yi);var Wy=document.getElementById(`root`),Gy=new URLSearchParams(window.location.search).get(`picker`),Ky=Gy===`folder`||Gy===`file`||Gy===`save`?(0,Y.lazy)(()=>Wv(()=>import(`./PickerWindow-CSqIkywN.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,qy=Ky===null?Promise.resolve(null):Hy().catch(()=>null);if(Wy){let e=e=>{hi(),(0,Mi.createRoot)(Wy).render((0,$.jsx)(Y.StrictMode,{children:(0,$.jsx)(wt,{children:Ky===null?(0,$.jsx)(vy,{}):(0,$.jsx)(Y.Suspense,{fallback:null,children:(0,$.jsx)(Ky,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:Gy===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:Gy===`save`})})})}))};Promise.all([ar().catch(()=>null),qy]).then(([t,n])=>{t!==null&&(Yr(t.shortcuts),be(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Z as A,fo as C,ua as D,pa as E,Xi as F,Q as I,Wi as L,Qi as M,Ki as N,la as O,Gi as P,Hi as R,ds as S,wa as T,Kc as _,$_ as a,Ms as b,dm as c,nf as d,$d as f,Nd as g,Ld as h,X_ as i,Yi as j,Ji as k,im as l,Fd as m,Lv as n,Nm as o,zd as p,Rv as r,vm as s,Wv as t,kp as u,dc as v,Ua as w,Cs as x,Qs as y};