import{$t as e,D as t,F as n,J as r,St as i,Tt as a,_ as o,a as s,b as ee,gn as c,in as te,ln as ne,pn as l,r as u,rn as d,tn as f,u as re,un as ie,ut as ae,vn as p,x as oe,xn as m,y as h}from"./panel-C2XFgkgh.js";import{R as g,U as se,_t as ce,b as le,et as ue,h as de,i as fe,p as pe,r as me,w as he,x as ge}from"./files-M5KOHNdw.js";import{a as _,c as _e}from"./main-Dt_e4fSf.js";import{E as v,L as y,O as b,a as x,c as ve,d as S,l as C,m as ye,r as be}from"./theme-Dv0UyHvj.js";import{t as w}from"./notifications-C3px5vD9.js";import{V as xe}from"./share-DqrFrff4.js";import{b as Se,i as Ce,m as we,y as Te}from"./dialogs-R6X8peSw.js";import{a as Ee,c as De,d as Oe,i as T,l as ke,n as Ae,o as E,r as je,s as D,t as Me}from"./Sidebar-uJgYglaK.js";import{a as Ne,s as Pe}from"./grouping-ChsdQIg2.js";import{l as Fe,s as Ie}from"./storage-DLJNkAnr.js";import{i as Le,r as O,t as Re}from"./buttons-CjnqyUoR.js";import{r as ze,t as Be}from"./dialog-C_FtLOEk.js";import{n as Ve}from"./inputs-D-E-QWJJ.js";import{r as He}from"./PathIcon-BVLr5iGI.js";import{t as Ue}from"./FileList-CA_V1ieR.js";import{t as We}from"./GalleryView-CtrfDF50.js";import{t as Ge}from"./OverviewView-uuBu34EJ.js";import{s as Ke}from"./viewColumns-BlZ60XHa.js";import{t as k}from"./ViewMenu-Y2Go7oXT.js";var A=m(p(),1),qe=y();function Je(e,t){let n=new Map(t.map(e=>[v(e.path),e]));return t.every(t=>e.some(e=>v(e.fullPath)===v(t.path)))?e.map(e=>{let t=n.get(v(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var j=ie();function Ye({initial:e=``,mode:o=`folder`,multiple:s=!1,extensions:c,types:te,typeIndex:u=0,inline:d=!1,places:f,fileView:re,showImages:ie,save:p=!1,initialName:m=``,defaultExtension:ce=``,lastExtension:_=``,theme:_e,platform:y,onCancel:x,onSelect:ve}){let C=ne(),be=Oe(),De=Ne(`picker`),T=o===`file`,E=c??[],D=te??[],Le=ce.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[O,Be]=(0,A.useState)(()=>{if(D.length===0)return E.length===0?`all`:`supported`;let e=e=>e.length===0?-1:D.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(u>=2&&u<=D.length)return u-1;let t=e(Le);if(t>=0)return t;let n=m.lastIndexOf(`.`),r=n>0?e([m.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:u>=1&&u<=D.length?u-1:0}),Ve=typeof O==`number`?D[O]??null:null,k=typeof O==`number`?Ve?.extensions??[]:O===`supported`?E:[],Ye=typeof O==`number`?O+1:0,N=(e,t=Ye)=>ve(e,t,k[0]??``),ft=e=>D.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),pt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},mt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ft(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},ht=e=>{Be(e),G(t=>mt(t,typeof e==`number`?D[e]??null:null))},[P,F]=(0,A.useState)(e),[I,L]=(0,A.useState)(null),[gt,_t]=(0,A.useState)(!0),[vt,yt]=(0,A.useState)(null),[R,z]=(0,A.useState)(()=>new Set),[bt,xt]=(0,A.useState)(f??[]),[St,Ct]=(0,A.useState)([]),[wt,Tt]=(0,A.useState)([]),[B,V]=(0,A.useState)([]),[H,U]=(0,A.useState)([]),[Et,W]=(0,A.useState)(null),[Dt,G]=(0,A.useState)(()=>{let e=k[0]??``,t=m.lastIndexOf(`.`);return e.length===0||t<=0?m:ft(m.slice(t).toLowerCase())?m.slice(0,t)+e:m}),[K,Ot]=(0,A.useState)(null),[kt,At]=(0,A.useState)(`files`),[jt,Mt]=(0,A.useState)(0),[q,J]=(0,A.useState)(Ie),[Nt,Pt]=(0,A.useState)(0),[Ft,It]=(0,A.useState)(0),[Lt,Rt]=(0,A.useState)(0),[zt,Bt]=(0,A.useState)(null),[Vt,Ht]=(0,A.useState)(null),[Ut,Wt]=(0,A.useState)(0),[Y,Gt]=(0,A.useState)(null),[Kt,qt]=(0,A.useState)(()=>fe().imageStripHeight);(0,A.useEffect)(()=>{se().then(Gt,()=>Gt(null))},[]),(0,A.useEffect)(()=>{f?xt(f):le().then(xt,()=>xt([]))},[f]),(0,A.useEffect)(()=>{de().then(Ct,()=>Ct([])),ge().then(Tt,()=>Tt([]))},[]),(0,A.useEffect)(()=>{let e=!0;return _t(!0),yt(null),z(new Set),p||G(T?``:S(P)),pe(P||void 0,!0).then(t=>{e&&(L(t),F(t.path),p||G(T?``:S(t.path)),_t(!1))},t=>{e&&(yt(ye(t)),_t(!1))}),()=>{e=!1}},[P,jt,T]),(0,A.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),J(e=>({...e,open:!0})),Pt(e=>e+1);return}if(e.key===`Escape`){q.open?(J(e=>({...e,open:!1,query:``})),It(0)):x();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Jt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Yt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),J(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Pt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,A.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Jt()):(e.button===4||e.button===9)&&(e.preventDefault(),Yt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let X=e=>{let t=e.trim();t.length!==0&&v(t)!==v(P)&&(V(e=>[...e,P]),U([]),At(`files`),F(t))},Jt=()=>{let e=B.at(-1);e!==void 0&&(V(e=>e.slice(0,-1)),U(e=>[P,...e]),F(e))},Yt=()=>{let e=H[0];e!==void 0&&(U(e=>e.slice(1)),V(e=>[...e,P]),F(e))},Xt=(e,t)=>{if(e===`back`){let e=B[t];if(e===void 0)return;V(B.slice(0,t)),U([...B.slice(t+1),P,...H]),F(e);return}let n=H[t];n!==void 0&&(V([...B,P,...H.slice(0,t)]),U(H.slice(t+1)),F(n))};(0,A.useEffect)(()=>{if(l.available)return w(`picker.navigation`,e=>{switch(e?.direction){case`back`:Jt();break;case`forward`:Yt()}})});let Z=I?.path??P,Zt=I?.parent??(P?b(P):null),Qt=(0,A.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,A.useEffect)(()=>{l.available&&Z&&l.send({type:`fs.watch`,payload:{paths:[Z],owner:Qt}})},[Z,Qt]),(0,A.useEffect)(()=>{if(l.available)return()=>l.send({type:`fs.watch`,payload:{paths:[],owner:Qt}})},[Qt]),(0,A.useEffect)(()=>{if(!l.available||!Z)return;let e=Z;return w(`fs.measure`,t=>{typeof t?.path==`string`&&v(t.path)===v(e)&&ue(e).then(({sizes:t,counts:n})=>{L(r=>r&&v(r.path)===v(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[Z]);let $t=(0,A.useRef)(I);$t.current=I;let en=e=>{let t=$t.current?.entries;return!t||!Je(t,e)?!1:(L(t=>{let n=t?Je(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,A.useEffect)(()=>{if(l.available&&Z)return w(`fs.changed`,e=>{typeof e?.path==`string`&&v(e.path)===v(Z)&&(e.entries&&e.entries.length>0&&en(e.entries)||pe(Z,!0,!1,0,void 0,void 0,!0).then(e=>{L(e);let t=new Set(e.entries.map(e=>e.fullPath));z(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[Z]);let tn=(I?.entries??[]).filter(e=>e.isDirectory||T&&(k.length===0||k.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),nn=I?{...I,entries:tn}:null,rn=q.open&&q.query.length>0,Q=(0,A.useMemo)(()=>rn?tn.filter(e=>Fe(e.name,q)).map(e=>e.fullPath):[],[rn,tn,q]);(0,A.useEffect)(()=>{It(0)},[q.query,q.matchCase,q.regex,I?.path]);let an=Q.length===0?-1:Math.min(Ft,Q.length-1),on=(0,A.useMemo)(()=>({...q,currentPath:an>=0?Q[an]:null}),[q,an,Q]),sn=Y?.defaultView??fe(),cn=re??{mode:sn.mode,iconSize:sn.iconSize,gridSize:sn.gridSize,sort:`name`,sortDescending:!1,columns:sn.columns??[`type`,`size`,`modified`]},ln=(ie??sn.showImages)&&cn.mode===`list`,un=!T||k.length===0,dn=R.size===1?[...R][0]:null,fn=dn!==null&&(I?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!p&&un&&(fn||R.size===0&&Dt.trim().length===0),$=Dt.trim(),mn=$.length>0?Ze($)?$:Xe(Z,$):null,hn=()=>{if(gt||vt)return;if(p){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Ce(C(`the_file_name_is_not_valid`));return}let t=k[0]??Le[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Ze(e)?e+n:Xe(Z,e+n);we([r]).then(e=>{if(!e[0]?.exists){N([r]);return}let t=I?.entries.find(e=>v(e.fullPath)===v(r));Ot({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>N([r]));return}let e=s?[...R]:[...R].slice(0,1);e.length>0?N(e):mn!==null&&$!==S(Z)?N([mn]):un&&Z&&ve([Z])},gn=(0,A.useCallback)(e=>{z(new Set(e));let t=e.length===1&&(b(e[0])!==Z||I?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!p&&s&&e.length>1?G(e.map(e=>`"${S(e)}"`).join(`, `)):e.length===1&&!(p&&t)?G(S(e[0])):p||G(e.length===0&&!T?S(Z):``)},[Z,T,I,s,p]),_n=e=>{e.length!==0&&(p?G(S(e[0])):N(e))},vn=e=>{I?.entries.find(t=>t.fullPath===e)?.isDirectory?X(e):he(e)},yn=e=>{I?.entries.find(t=>t.fullPath===e)?.isDirectory?X(e):p?G(S(e)):T&&N([e])},bn=e=>G(e),xn=async(e,t=!1)=>{let n=zt;if(Bt(null),!n||!Z)return;let r=e===null?await Se(Z,t):await Te(Z,e);r.ok&&r.path!==null&&(J(e=>({...e,open:!1,query:``})),e!==null&&Be(`all`),Mt(e=>e+1),window.setTimeout(()=>{Ht(r.path),Wt(e=>e+1)},120))},Sn=()=>{J(e=>({...e,open:!0})),Pt(e=>e+1)},Cn=!p&&s&&R.size>1,wn=e=>{It(t=>Q.length===0?0:(t+e+Q.length)%Q.length)},Tn=e=>(0,j.jsxs)(at,{children:[(0,j.jsxs)(ot,{children:[(0,j.jsx)(st,{children:C(T||p?`file_name`:`folder_3`)}),(0,j.jsx)(ct,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?C(`count_items_selected`,{count:R.size}):void 0,readOnly:Cn,spellCheck:!1,value:Dt}),T&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(st,{children:C(`files_of_type`)}),(0,j.jsx)(Ke,{onChange:e=>ht(e===`all`||e===`supported`?e:Number(e)),options:D.length>0?[...D.map((e,t)=>({value:String(t),label:pt(e)})),{value:`all`,label:`${C(`all_files`)} (*.*)`}]:[...E.length>0?[{value:`supported`,label:`${C(`supported_files`)} (${E.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${C(`all_files`)} (*.*)`}],value:String(O)})]})]}),(0,j.jsxs)(lt,{children:[(0,j.jsx)(ut,{onClick:x,type:`button`,children:C(`cancel`)}),(0,j.jsxs)(dt,{disabled:gt||vt!==null||(p?$.length===0:R.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,j.jsx)(t,{size:12}),p?C(`save_as`):Cn?C(`select_count_files`,{count:R.size}):C(pn?`select_this_folder`:`select_this_file`)]})]}),K!==null&&(0,j.jsx)(Ee,{conflicts:[{source:K.path,destination:K.path,name:S(K.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:K.size,targetModified:K.modified,targetCreated:K.created,samePath:!1,suggestedName:Qe(K.path)}],defaultAction:Y?.conflictDefaultAction??g().conflictDefaultAction,move:!1,onResolve:e=>{let t=K.path;Ot(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Xe(Z,e);we([t]).then(e=>{if(!e[0]?.exists){N([t]);return}let n=I?.entries.find(e=>v(e.fullPath)===v(t));Ot({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>N([t]))}else N([t])}},remember:Y?.conflictRememberChoice??g().conflictRememberChoice,subtitle:C(`an_entry_with_that_name_already_exists`),title:C(`overwrite`)}),Et&&(0,j.jsx)(Pe,{items:Et.direction===`back`?[...B].reverse().map((e,t)=>({label:be(e),icon:(0,j.jsx)(ke,{location:e}),tooltip:e,onSelect:()=>{W(null),Xt(`back`,B.length-1-t)}})):H.map((e,t)=>({label:be(e),icon:(0,j.jsx)(ke,{location:e}),tooltip:e,onSelect:()=>{W(null),Xt(`forward`,t)}})),onClose:()=>W(null),x:Et.x,y:Et.y})]}),En=(0,j.jsxs)($e,{$inline:d,role:`dialog`,"aria-modal":!d,children:[!d&&(0,j.jsxs)(et,{children:[(0,j.jsxs)(tt,{children:[(0,j.jsx)(r,{size:16}),C(p?`save_as`:T?`choose_a_file`:`choose_a_folder`)]}),(0,j.jsx)(Re,{onClick:x,title:C(`cancel`),type:`button`,children:(0,j.jsx)(n,{size:12})})]}),(0,j.jsxs)(nt,{children:[(0,j.jsx)(Me,{activeKind:kt===`overview`?`home`:kt===`gallery`?`gallery`:`files`,currentPath:Z,drives:St,hiddenPanels:[`share`],hiddenViews:T?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:bt.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>X(e),onOpenView:e=>{e===`home`?(z(new Set),G(T?``:S(Z)),At(`overview`)):e===`gallery`&&T&&(z(new Set),G(``),At(`gallery`))},places:bt,recent:wt,recentLimit:10}),(0,j.jsx)(rt,{children:kt===`overview`?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Ge,{drives:St,theme:_e,historyVersion:0,homePath:bt.find(e=>e.kind===`home`)?.path??``,onOpen:e=>X(e),onPick:T?e=>N([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:bt,platform:y,readOnly:!0,recent:wt,recentLimit:10,visibilityVersion:0}),Tn(G)]}):kt===`gallery`?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(We,{onPick:e=>N([e]),onSelectionChange:gn,platform:y,showCheckboxes:Y?.showCheckboxes??g().showCheckboxes,view:{...me(),columns:[]}}),Tn(G)]}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(it,{children:[(0,j.jsx)(M,{disabled:B.length===0,onClick:Jt,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();W({x:t.left,y:t.bottom+4,direction:`back`})},title:C(`back`),type:`button`,children:(0,j.jsx)(h,{})}),(0,j.jsx)(M,{disabled:H.length===0,onClick:Yt,onContextMenu:e=>{if(H.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();W({x:t.left,y:t.bottom+4,direction:`forward`})},title:C(`forward`),type:`button`,children:(0,j.jsx)(ee,{})}),(0,j.jsx)(M,{disabled:!Zt,onClick:()=>Zt&&X(Zt),title:C(`up_one_level`),type:`button`,children:(0,j.jsx)(oe,{})}),(0,j.jsx)(Ae,{onNavigate:X,path:Z}),(0,j.jsx)(M,{onClick:e=>Bt({x:e.clientX,y:e.clientY}),title:C(`new_folder_or_file`),type:`button`,children:(0,j.jsx)(i,{})}),(0,j.jsx)(M,{onClick:Sn,title:C(`search`),type:`button`,children:(0,j.jsx)(a,{})}),De.available&&(0,j.jsx)(M,{onClick:e=>De.open(e.clientX,e.clientY),title:C(`selection_menu`),type:`button`,children:(0,j.jsx)(ae,{})})]}),q.open&&(0,j.jsx)(je,{current:an,focusToken:Nt,matchCase:q.matchCase,mode:q.mode,onClose:()=>{J(e=>({...e,open:!1,query:``})),It(0)},onMatchCase:()=>J(e=>({...e,matchCase:!e.matchCase})),onMode:()=>J(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>J(t=>({...t,query:e})),onRegex:()=>J(e=>({...e,regex:!e.regex})),query:q.query,regex:q.regex,total:Q.length,onSelectMatches:()=>Rt(e=>e+1)}),(0,j.jsx)(Ue,{allowBackgroundMenu:!0,confirmDelete:Y?.confirmDelete??g().confirmDelete,enableShortcuts:!0,error:vt,find:on,selectMatchesToken:Lt,imageStripHeight:Kt,loading:gt,listing:nn,onImageStripHeight:qt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Mt(e=>e+1),onSelectionChange:gn,platform:y,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:Y?.openOnSingleClick??g().openOnSingleClick,refreshToken:jt,pendingRename:Vt,pendingRenameToken:Ut,showCheckboxes:Y?.showCheckboxes??g().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!s,view:cn}),Tn(bn)]})})]}),zt&&(0,j.jsx)(He,{creationOnly:!0,directory:Z,menu:{x:zt.x,y:zt.y,paths:[],background:!0},onClose:()=>Bt(null),onCreateFile:T?e=>void xn(e):void 0,onCreateFolder:e=>void xn(null,e),platform:y,shortcuts:xe()})]});return d?En:(0,qe.createPortal)((0,j.jsx)(ze,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&x()},children:En}),document.body)}function Xe(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Ze(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Qe(e){let t=S(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var $e=c.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:u}
    ${({$inline:e})=>e?``:re}
`,et=c.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,tt=c.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,nt=c.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,rt=c.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,it=c.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${s}
`,M=c.button`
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
    transition: color 130ms ease, border-color 130ms ease, background 130ms ease, transform 130ms ease;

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
`,at=c.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${u}
`,ot=c.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,st=c.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ct=c(Ve)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,lt=c(Be)`
    gap: 7px;
`,ut=c(O)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,dt=c(Le)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    border-color: transparent;
    background: var(--accent-gradient);
    color: var(--selection-ink, #fff);
    font-size: 11px;

    &:hover:not(:disabled) {
        border-color: transparent;
        color: var(--selection-ink, #fff);
        filter: brightness(1.08);
    }

    &:disabled {
        opacity: 0.4;
    }
`,N=30,ft=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function pt(){let[e,t]=(0,A.useState)(null);return(0,A.useEffect)(()=>{if(!l.available)return;let e=0,n=!1,r=!1,i=0,a=()=>{r||n||(n=!0,l.request(`window.backdrop`).then(e=>{if(n=!1,r)return;if(!e){r=!0,t(null);return}let i=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/i,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,c=window.outerHeight-window.innerHeight,te={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-c};t(e=>e&&ft(e,te)?e:te)}).catch(()=>{n=!1}))},o=t=>{e=requestAnimationFrame(o),t-i<N||(i=t,a())};return a(),e=requestAnimationFrame(o),()=>{r=!0,cancelAnimationFrame(e)}},[]),e}function mt(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function ht({mode:t,save:r=!1,multiple:i,extensions:a,types:s,typeIndex:ee=0,initial:c,initialName:u=``,defaultExtension:re=``,lastExtension:ie=``}){let ae=ne(),p=te(),oe=d(),m=pt(),[h,g]=(0,A.useState)(null),[le,ue]=(0,A.useState)(void 0),de=e(x(h?.themeMode)),[pe,me]=(0,A.useState)({}),[he,ge]=(0,A.useState)(null),[v,y]=(0,A.useState)(null),[b,S]=(0,A.useState)(null),ye=(0,A.useRef)(0);(0,A.useEffect)(()=>{l.send({type:`app.ready`})},[]),(0,A.useEffect)(()=>(ce(e=>new Promise(t=>{S({id:++ye.current,prompt:e,resolve:t})})),()=>ce(null)),[]),(0,A.useEffect)(()=>{se().then(g,()=>void 0),_e().then(e=>ue(e.platform),()=>void 0)},[]),(0,A.useEffect)(()=>{be(h?.accentColor,h?.secondaryColor,de)},[h?.accentColor,h?.secondaryColor,de]),(0,A.useEffect)(()=>{_(h?.fonts)},[h?.fonts]),(0,A.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!h?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[h?.backgroundSource]),(0,A.useEffect)(()=>{C(h?.timeFormat,h?.timeFormatPattern),ve(h?.relativeTime,h?.relativeTimeWindowMinutes)},[h?.timeFormat,h?.timeFormatPattern,h?.relativeTime,h?.relativeTimeWindowMinutes]);let w=h?.defaultView??fe(),xe={mode:pe.mode??w.mode,iconSize:pe.iconSize??w.iconSize,gridSize:pe.gridSize??w.gridSize,sort:`name`,sortDescending:!1,columns:he??w.columns??[`type`,`size`,`modified`]},Se=e=>me(t=>({...t,...e}));return(0,j.jsxs)(P,{$rounded:oe,children:[(0,j.jsx)(De,{bounds:m,settings:h,theme:de}),(0,j.jsxs)(F,{children:[(0,j.jsx)(I,{children:(0,j.jsx)(o,{size:17})}),(0,j.jsx)(L,{...p,children:ae(r?`save_as`:t===`file`?`choose_a_file`:`choose_a_folder`)}),(0,j.jsx)(k,{defaults:fe(),onChange:Se,onColumns:ge,onShowImages:y,showImages:v??w.showImages,view:xe}),(0,j.jsx)(gt,{children:(0,j.jsx)(_t,{onClick:()=>l.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ae(`cancel`),type:`button`,children:(0,j.jsx)(n,{size:12})})})]}),(0,j.jsx)(vt,{children:(0,j.jsx)(Ye,{extensions:a,types:mt(s),typeIndex:ee,initial:c,initialName:u,defaultExtension:re,lastExtension:ie,inline:!0,mode:t,multiple:i,platform:le,onCancel:()=>l.send({type:`pick.cancel`}),onSelect:(e,t,n)=>l.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:r,showImages:v??w.showImages,fileView:xe,theme:de})}),b&&(0,j.jsx)(D,{action:b.prompt.action,delaySeconds:b.prompt.delaySeconds,hits:b.prompt.hits,onCancel:()=>{b.resolve(!1),S(null)},onConfirm:()=>{b.resolve(!0),S(null)},permanent:b.prompt.permanent},b.id),(0,j.jsx)(E,{}),(0,j.jsx)(T,{}),(0,j.jsx)(f,{})]})}var P=c.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,F=c.header`
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    font-family: var(--font-title), var(--font-cjk);
    user-select: none;
    -webkit-user-select: none;

    html.has-wallpaper & {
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
`,I=c.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,L=c.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gt=c.div`
    display: flex;
    flex-shrink: 0;
`,_t=c.button`
    display: grid;
    place-items: center;
    width: 46px;
    height: 44px;
    border: 0;
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: background 100ms ease, color 100ms ease;

    &:hover {
        background: #e81123;
        color: #fff;
    }
`,vt=c.div`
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
    }

    html.has-wallpaper[data-theme="light"] & {
        background: transparent;
    }
`;export{ht as PickerWindow};