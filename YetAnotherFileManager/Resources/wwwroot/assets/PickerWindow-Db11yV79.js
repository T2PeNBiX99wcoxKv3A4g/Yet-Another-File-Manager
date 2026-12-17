import{Ct as e,D as t,Et as n,F as r,J as i,Sn as a,_ as o,_n as s,a as ee,an as te,b as ne,dn as c,en as l,in as u,mn as d,nn as re,r as ie,u as f,un as ae,ut as oe,x as se,y as ce,yn as p}from"./panel-DKdNYOhl.js";import{H as m,O as le,T as ue,_ as h,a as de,it as fe,o as pe,q as me,w as he,xt as ge,y as _e}from"./files-GKXI21Z6.js";import{i as g,s as ve}from"./main-8lC1Wv1z.js";import{H as _,N as ye,a as v,g as y,j as b,l as be,m as x,p as xe,r as Se,u as S,y as Ce}from"./theme-DRXox56a.js";import{V as we}from"./share-C_L4cByK.js";import{b as Te,i as Ee,m as De,y as Oe}from"./dialogs-D3Q3CVi4.js";import{a as ke,c as C,d as Ae,i as w,l as je,n as Me,o as T,r as Ne,s as Pe,t as Fe}from"./Sidebar-Cpy_pCFf.js";import{a as Ie,s as Le}from"./grouping-Dy1lg0wj.js";import{l as Re,s as ze}from"./storage-CGuwuHcg.js";import{i as E,r as Be,t as Ve}from"./buttons-Ja-JSGXP.js";import{r as He,t as Ue}from"./dialog-BCIjyc9t.js";import{n as D}from"./inputs-C8bjj323.js";import{r as We}from"./PathIcon-D4sdWOrV.js";import{t as Ge}from"./FileList--C45-M0-.js";import{t as Ke}from"./GalleryView-CupjYJ4m.js";import{t as qe}from"./OverviewView-Cn5QLhWn.js";import{s as Je}from"./viewColumns-BwEnKLKo.js";import{t as Ye}from"./ViewMenu-BER9-KLg.js";var O=a(p(),1),Xe=_();function Ze(e,t){let n=new Map(t.map(e=>[b(e.path),e]));return t.every(t=>e.some(e=>b(e.fullPath)===b(t.path)))?e.map(e=>{let t=n.get(b(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var k=c();function A({initial:a=``,mode:o=`folder`,multiple:s=!1,extensions:ee,types:te,typeIndex:c=0,inline:l=!1,places:u,fileView:re,showImages:ie,save:f=!1,initialName:p=``,defaultExtension:ge=``,lastExtension:g=``,theme:ve,platform:_,onCancel:v,onSelect:be}){let x=ae(),xe=Ae(),Se=Ie(`picker`),C=o===`file`,w=ee??[],T=te??[],Pe=ge.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[E,Be]=(0,O.useState)(()=>{if(T.length===0)return w.length===0?`all`:`supported`;let e=e=>e.length===0?-1:T.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(c>=2&&c<=T.length)return c-1;let t=e(Pe);if(t>=0)return t;let n=p.lastIndexOf(`.`),r=n>0?e([p.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(g.length>0?[g.startsWith(`.`)?g.toLowerCase():`.${g}`.toLowerCase()]:[]);return i>=0?i:c>=1&&c<=T.length?c-1:0}),Ue=typeof E==`number`?T[E]??null:null,D=typeof E==`number`?Ue?.extensions??[]:E===`supported`?w:[],Ye=typeof E==`number`?E+1:0,A=(e,t=Ye)=>be(e,t,D[0]??``),mt=e=>T.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ht=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},gt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:mt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},_t=e=>{Be(e),U(t=>gt(t,typeof e==`number`?T[e]??null:null))},[M,N]=(0,O.useState)(a),[P,F]=(0,O.useState)(null),[vt,yt]=(0,O.useState)(!0),[bt,xt]=(0,O.useState)(null),[I,L]=(0,O.useState)(()=>new Set),[St,Ct]=(0,O.useState)(u??[]),[wt,Tt]=(0,O.useState)([]),[Et,Dt]=(0,O.useState)([]),[R,z]=(0,O.useState)([]),[B,V]=(0,O.useState)([]),[Ot,H]=(0,O.useState)(null),[kt,U]=(0,O.useState)(()=>{let e=D[0]??``,t=p.lastIndexOf(`.`);return e.length===0||t<=0?p:mt(p.slice(t).toLowerCase())?p.slice(0,t)+e:p}),[W,At]=(0,O.useState)(null),[jt,Mt]=(0,O.useState)(`files`),[Nt,Pt]=(0,O.useState)(0),[G,K]=(0,O.useState)(ze),[Ft,It]=(0,O.useState)(0),[Lt,Rt]=(0,O.useState)(0),[zt,Bt]=(0,O.useState)(0),[Vt,Ht]=(0,O.useState)(null),[Ut,Wt]=(0,O.useState)(null),[Gt,Kt]=(0,O.useState)(0),[q,qt]=(0,O.useState)(null),[Jt,Yt]=(0,O.useState)(()=>pe().imageStripHeight);(0,O.useEffect)(()=>{me().then(qt,()=>qt(null))},[]),(0,O.useEffect)(()=>{u?Ct(u):he().then(Ct,()=>Ct([]))},[u]),(0,O.useEffect)(()=>{_e().then(Tt,()=>Tt([])),ue().then(Dt,()=>Dt([]))},[]),(0,O.useEffect)(()=>{let e=!0;return yt(!0),xt(null),L(new Set),f||U(C?``:y(M)),h(M||void 0,!0).then(t=>{e&&(F(t),N(t.path),f||U(C?``:y(t.path)),yt(!1))},t=>{e&&(xt(Ce(t)),yt(!1))}),()=>{e=!1}},[M,Nt,C]),(0,O.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),K(e=>({...e,open:!0})),It(e=>e+1);return}if(e.key===`Escape`){G.open?(K(e=>({...e,open:!1,query:``})),Rt(0)):v();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Xt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Y();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),K(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),It(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,O.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Xt()):(e.button===4||e.button===9)&&(e.preventDefault(),Y())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let J=e=>{let t=e.trim();t.length!==0&&b(t)!==b(M)&&(z(e=>[...e,M]),V([]),Mt(`files`),N(t))},Xt=()=>{let e=R.at(-1);e!==void 0&&(z(e=>e.slice(0,-1)),V(e=>[M,...e]),N(e))},Y=()=>{let e=B[0];e!==void 0&&(V(e=>e.slice(1)),z(e=>[...e,M]),N(e))},Zt=(e,t)=>{if(e===`back`){let e=R[t];if(e===void 0)return;z(R.slice(0,t)),V([...R.slice(t+1),M,...B]),N(e);return}let n=B[t];n!==void 0&&(z([...R,M,...B.slice(0,t)]),V(B.slice(t+1)),N(n))};(0,O.useEffect)(()=>{if(d.available)return S(`picker.navigation`,e=>{switch(e?.direction){case`back`:Xt();break;case`forward`:Y()}})});let X=P?.path??M,Qt=P?.parent??(M?ye(M):null),$t=(0,O.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,O.useEffect)(()=>{d.available&&X&&d.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,O.useEffect)(()=>{if(d.available)return()=>d.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,O.useEffect)(()=>{if(!d.available||!X)return;let e=X;return S(`fs.measure`,t=>{typeof t?.path==`string`&&b(t.path)===b(e)&&fe(e).then(({sizes:t,counts:n})=>{F(r=>r&&b(r.path)===b(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,O.useRef)(P);en.current=P;let tn=e=>{let t=en.current?.entries;return!t||!Ze(t,e)?!1:(F(t=>{let n=t?Ze(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,O.useEffect)(()=>{if(d.available&&X)return S(`fs.changed`,e=>{typeof e?.path==`string`&&b(e.path)===b(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||h(X,!0,!1,0,void 0,void 0,!0).then(e=>{F(e);let t=new Set(e.entries.map(e=>e.fullPath));L(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(P?.entries??[]).filter(e=>e.isDirectory||C&&(D.length===0||D.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=P?{...P,entries:nn}:null,an=G.open&&G.query.length>0,Z=(0,O.useMemo)(()=>an?nn.filter(e=>Re(e.name,G)).map(e=>e.fullPath):[],[an,nn,G]);(0,O.useEffect)(()=>{Rt(0)},[G.query,G.matchCase,G.regex,P?.path]);let on=Z.length===0?-1:Math.min(Lt,Z.length-1),sn=(0,O.useMemo)(()=>({...G,currentPath:on>=0?Z[on]:null}),[G,on,Z]),Q=q?.defaultView??pe(),cn=re??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(ie??Q.showImages)&&cn.mode===`list`,un=!C||D.length===0,dn=I.size===1?[...I][0]:null,fn=dn!==null&&(P?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!f&&un&&(fn||I.size===0&&kt.trim().length===0),$=kt.trim(),mn=$.length>0?$e($)?$:Qe(X,$):null,hn=()=>{if(vt||bt)return;if(f){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Ee(x(`the_file_name_is_not_valid`));return}let t=D[0]??Pe[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=$e(e)?e+n:Qe(X,e+n);De([r]).then(e=>{if(!e[0]?.exists){A([r]);return}let t=P?.entries.find(e=>b(e.fullPath)===b(r));At({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>A([r]));return}let e=s?[...I]:[...I].slice(0,1);e.length>0?A(e):mn!==null&&$!==y(X)?A([mn]):un&&X&&be([X])},gn=(0,O.useCallback)(e=>{L(new Set(e));let t=e.length===1&&(ye(e[0])!==X||P?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!f&&s&&e.length>1?U(e.map(e=>`"${y(e)}"`).join(`, `)):e.length===1&&!(f&&t)?U(y(e[0])):f||U(e.length===0&&!C?y(X):``)},[X,C,P,s,f]),_n=e=>{e.length!==0&&(f?U(y(e[0])):A(e))},vn=e=>{P?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):le(e)},yn=e=>{P?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):f?U(y(e)):C&&A([e])},bn=e=>U(e),xn=async(e,t=!1)=>{let n=Vt;if(Ht(null),!n||!X)return;let r=e===null?await Te(X,t):await Oe(X,e);r.ok&&r.path!==null&&(K(e=>({...e,open:!1,query:``})),e!==null&&Be(`all`),Pt(e=>e+1),window.setTimeout(()=>{Wt(r.path),Kt(e=>e+1)},120))},Sn=()=>{K(e=>({...e,open:!0})),It(e=>e+1)},Cn=!f&&s&&I.size>1,wn=e=>{Rt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=e=>(0,k.jsxs)(st,{children:[(0,k.jsxs)(ct,{children:[(0,k.jsx)(lt,{children:x(C||f?`file_name`:`folder_3`)}),(0,k.jsx)(ut,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?x(`count_items_selected`,{count:I.size}):void 0,readOnly:Cn,spellCheck:!1,value:kt}),C&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(lt,{children:x(`files_of_type`)}),(0,k.jsx)(Je,{onChange:e=>_t(e===`all`||e===`supported`?e:Number(e)),options:T.length>0?[...T.map((e,t)=>({value:String(t),label:ht(e)})),{value:`all`,label:`${x(`all_files`)} (*.*)`}]:[...w.length>0?[{value:`supported`,label:`${x(`supported_files`)} (${w.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${x(`all_files`)} (*.*)`}],value:String(E)})]})]}),(0,k.jsxs)(dt,{children:[(0,k.jsx)(ft,{onClick:v,type:`button`,children:x(`cancel`)}),(0,k.jsxs)(pt,{disabled:vt||bt!==null||(f?$.length===0:I.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,k.jsx)(t,{size:12}),f?x(`save_as`):Cn?x(`select_count_files`,{count:I.size}):x(pn?`select_this_folder`:`select_this_file`)]})]}),W!==null&&(0,k.jsx)(ke,{conflicts:[{source:W.path,destination:W.path,name:y(W.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:W.size,targetModified:W.modified,targetCreated:W.created,samePath:!1,suggestedName:et(W.path)}],defaultAction:q?.conflictDefaultAction??m().conflictDefaultAction,move:!1,onResolve:e=>{let t=W.path;At(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Qe(X,e);De([t]).then(e=>{if(!e[0]?.exists){A([t]);return}let n=P?.entries.find(e=>b(e.fullPath)===b(t));At({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>A([t]))}else A([t])}},remember:q?.conflictRememberChoice??m().conflictRememberChoice,subtitle:x(`an_entry_with_that_name_already_exists`),title:x(`overwrite`)}),Ot&&(0,k.jsx)(Le,{items:Ot.direction===`back`?[...R].reverse().map((e,t)=>({label:xe(e),icon:(0,k.jsx)(je,{location:e}),tooltip:e,onSelect:()=>{H(null),Zt(`back`,R.length-1-t)}})):B.map((e,t)=>({label:xe(e),icon:(0,k.jsx)(je,{location:e}),tooltip:e,onSelect:()=>{H(null),Zt(`forward`,t)}})),onClose:()=>H(null),x:Ot.x,y:Ot.y})]}),En=(0,k.jsxs)(tt,{$inline:l,role:`dialog`,"aria-modal":!l,children:[!l&&(0,k.jsxs)(nt,{children:[(0,k.jsxs)(rt,{children:[(0,k.jsx)(i,{size:16}),x(f?`save_as`:C?`choose_a_file`:`choose_a_folder`)]}),(0,k.jsx)(Ve,{onClick:v,title:x(`cancel`),type:`button`,children:(0,k.jsx)(r,{size:12})})]}),(0,k.jsxs)(it,{children:[(0,k.jsx)(Fe,{activeKind:jt===`overview`?`home`:jt===`gallery`?`gallery`:`files`,currentPath:X,drives:wt,hiddenPanels:[`share`],hiddenViews:C?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:St.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>J(e),onOpenView:e=>{e===`home`?(L(new Set),U(C?``:y(X)),Mt(`overview`)):e===`gallery`&&C&&(L(new Set),U(``),Mt(`gallery`))},places:St,recent:Et,recentLimit:10}),(0,k.jsx)(at,{children:jt===`overview`?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(qe,{drives:wt,theme:ve,historyVersion:0,homePath:St.find(e=>e.kind===`home`)?.path??``,onOpen:e=>J(e),onPick:C?e=>A([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:St,platform:_,readOnly:!0,recent:Et,recentLimit:10,visibilityVersion:0}),Tn(U)]}):jt===`gallery`?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Ke,{onPick:e=>A([e]),onSelectionChange:gn,platform:_,showCheckboxes:q?.showCheckboxes??m().showCheckboxes,view:{...de(),columns:[]}}),Tn(U)]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(ot,{children:[(0,k.jsx)(j,{disabled:R.length===0,onClick:Xt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();H({x:t.left,y:t.bottom+4,direction:`back`})},title:x(`back`),type:`button`,children:(0,k.jsx)(ce,{})}),(0,k.jsx)(j,{disabled:B.length===0,onClick:Y,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();H({x:t.left,y:t.bottom+4,direction:`forward`})},title:x(`forward`),type:`button`,children:(0,k.jsx)(ne,{})}),(0,k.jsx)(j,{disabled:!Qt,onClick:()=>Qt&&J(Qt),title:x(`up_one_level`),type:`button`,children:(0,k.jsx)(se,{})}),(0,k.jsx)(Me,{onNavigate:J,path:X}),(0,k.jsx)(j,{onClick:e=>Ht({x:e.clientX,y:e.clientY}),title:x(`new_folder_or_file`),type:`button`,children:(0,k.jsx)(e,{})}),(0,k.jsx)(j,{onClick:Sn,title:x(`search`),type:`button`,children:(0,k.jsx)(n,{})}),Se.available&&(0,k.jsx)(j,{onClick:e=>Se.open(e.clientX,e.clientY),title:x(`selection_menu`),type:`button`,children:(0,k.jsx)(oe,{})})]}),G.open&&(0,k.jsx)(Ne,{current:on,focusToken:Ft,matchCase:G.matchCase,mode:G.mode,onClose:()=>{K(e=>({...e,open:!1,query:``})),Rt(0)},onMatchCase:()=>K(e=>({...e,matchCase:!e.matchCase})),onMode:()=>K(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>K(t=>({...t,query:e})),onRegex:()=>K(e=>({...e,regex:!e.regex})),query:G.query,regex:G.regex,total:Z.length,onSelectMatches:()=>Bt(e=>e+1)}),(0,k.jsx)(Ge,{allowBackgroundMenu:!0,confirmDelete:q?.confirmDelete??m().confirmDelete,enableShortcuts:!0,error:bt,find:sn,selectMatchesToken:zt,imageStripHeight:Jt,loading:vt,listing:rn,onImageStripHeight:Yt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Pt(e=>e+1),onSelectionChange:gn,platform:_,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:q?.openOnSingleClick??m().openOnSingleClick,refreshToken:Nt,pendingRename:Ut,pendingRenameToken:Gt,showCheckboxes:q?.showCheckboxes??m().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!s,view:cn}),Tn(bn)]})})]}),Vt&&(0,k.jsx)(We,{creationOnly:!0,directory:X,menu:{x:Vt.x,y:Vt.y,paths:[],background:!0},onClose:()=>Ht(null),onCreateFile:C?e=>void xn(e):void 0,onCreateFolder:e=>void xn(null,e),platform:_,shortcuts:we()})]});return l?En:(0,Xe.createPortal)((0,k.jsx)(He,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&v()},children:En}),document.body)}function Qe(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function $e(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function et(e){let t=y(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var tt=s.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:ie}
    ${({$inline:e})=>e?``:f}
`,nt=s.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,rt=s.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,it=s.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,at=s.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,ot=s.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${ee}
`,j=s.button`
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
`,st=s.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${ie}
`,ct=s.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,lt=s.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ut=s(D)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,dt=s(Ue)`
    gap: 7px;
`,ft=s(Be)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,pt=s(E)`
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
`,mt=30,ht=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function gt(){let[e,t]=(0,O.useState)(null),n=be();return(0,O.useEffect)(()=>{if(!n||!d.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,d.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,te=window.outerHeight-window.innerHeight,ne={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-te};t(e=>e&&ht(e,ne)?e:ne)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<mt||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function _t(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function M({mode:e,save:t=!1,multiple:n,extensions:i,types:a,typeIndex:s=0,initial:ee,initialName:ne=``,defaultExtension:c=``,lastExtension:ie=``}){let f=ae(),oe=te(),se=u(),ce=gt(),[p,m]=(0,O.useState)(null),[le,ue]=(0,O.useState)(void 0),h=l(v(p?.themeMode)),[de,fe]=(0,O.useState)({}),[he,_e]=(0,O.useState)(null),[_,ye]=(0,O.useState)(null),[y,b]=(0,O.useState)(null),be=(0,O.useRef)(0);(0,O.useEffect)(()=>{d.send({type:`app.ready`})},[]),(0,O.useEffect)(()=>(ge(e=>new Promise(t=>{b({id:++be.current,prompt:e,resolve:t})})),()=>ge(null)),[]),(0,O.useEffect)(()=>{me().then(m,()=>void 0),ve().then(e=>ue(e.platform),()=>void 0)},[]),(0,O.useEffect)(()=>{Se(p?.accentColor,p?.secondaryColor,h)},[p?.accentColor,p?.secondaryColor,h]),(0,O.useEffect)(()=>{g(p?.fonts)},[p?.fonts]),(0,O.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!p?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[p?.backgroundSource]),(0,O.useEffect)(()=>{x(p?.timeFormat,p?.timeFormatPattern),xe(p?.relativeTime,p?.relativeTimeWindowMinutes)},[p?.timeFormat,p?.timeFormatPattern,p?.relativeTime,p?.relativeTimeWindowMinutes]);let S=p?.defaultView??pe(),Ce={mode:de.mode??S.mode,iconSize:de.iconSize??S.iconSize,gridSize:de.gridSize??S.gridSize,sort:`name`,sortDescending:!1,columns:he??S.columns??[`type`,`size`,`modified`]},we=e=>fe(t=>({...t,...e}));return(0,k.jsxs)(N,{$rounded:se,children:[(0,k.jsx)(C,{bounds:ce,settings:p,theme:h}),(0,k.jsxs)(P,{children:[(0,k.jsx)(F,{children:(0,k.jsx)(o,{size:17})}),(0,k.jsx)(vt,{...oe,children:f(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,k.jsx)(Ye,{defaults:pe(),onChange:we,onColumns:_e,onShowImages:ye,showImages:_??S.showImages,view:Ce}),(0,k.jsx)(yt,{children:(0,k.jsx)(bt,{onClick:()=>d.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:f(`cancel`),type:`button`,children:(0,k.jsx)(r,{size:12})})})]}),(0,k.jsx)(xt,{children:(0,k.jsx)(A,{extensions:i,types:_t(a),typeIndex:s,initial:ee,initialName:ne,defaultExtension:c,lastExtension:ie,inline:!0,mode:e,multiple:n,platform:le,onCancel:()=>d.send({type:`pick.cancel`}),onSelect:(e,t,n)=>d.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:_??S.showImages,fileView:Ce,theme:h})}),y&&(0,k.jsx)(Pe,{action:y.prompt.action,delaySeconds:y.prompt.delaySeconds,hits:y.prompt.hits,onCancel:()=>{y.resolve(!1),b(null)},onConfirm:()=>{y.resolve(!0),b(null)},permanent:y.prompt.permanent},y.id),(0,k.jsx)(T,{}),(0,k.jsx)(w,{}),(0,k.jsx)(re,{})]})}var N=s.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,P=s.header`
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
`,F=s.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,vt=s.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yt=s.div`
    display: flex;
    flex-shrink: 0;
`,bt=s.button`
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
`,xt=s.div`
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
`;export{M as PickerWindow};