import{$t as e,D as t,F as n,J as r,St as ee,Tt as te,_ as ne,_n as i,b as re,in as ie,ln as ae,pn as a,r as oe,tn as o,u as s,un as c,ut as se,vn as ce,x as le,xn as l,y as ue}from"./panel-D5xGElg4.js";import{R as u,U as de,_t as d,b as fe,et as pe,h as f,i as me,p as he,r as ge,w as _e,x as ve}from"./files-CWWWkeCW.js";import{A as p,B as ye,T as m,c as be,d as xe,g as h,h as g,l as Se,m as Ce,o as we,p as _,u as Te,v as Ee}from"./main-BO6IU0zN.js";import{Dt as De,G as Oe,Q as ke,St as v,Vt as Ae,Zt as y,et as je,gt as b,i as Me,q as Ne,tt as x,vt as S,wt as C,xt as w,zt as T}from"./scrollbars-B2Js2pWY.js";import{V as Pe}from"./share-jipDYYan.js";import{b as Fe,i as Ie,m as Le,y as Re}from"./dialogs-0wRZUUfL.js";import{a as ze,s as Be}from"./grouping-lVbCb8XG.js";import{l as Ve,s as He}from"./storage-DQOfUNUN.js";import{r as Ue,t as We}from"./dialog-DPnkXZXU.js";import{t as Ge}from"./GalleryView-CUspIMlt.js";import{t as Ke}from"./OverviewView-CDJ2X5lp.js";var E=l(ce(),1),qe=y();function Je(e,t){let n=new Map(t.map(e=>[T(e.path),e]));return t.every(t=>e.some(e=>T(e.fullPath)===T(t.path)))?e.map(e=>{let t=n.get(T(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var D=c();function O({initial:e=``,mode:ne=`folder`,multiple:i=!1,extensions:ie,types:oe,typeIndex:o=0,inline:s=!1,places:c,fileView:ce,showImages:l,save:d=!1,initialName:p=``,defaultExtension:Ce=``,lastExtension:_=``,theme:Te,platform:v,onCancel:y,onSelect:je}){let b=ae(),Me=h(),Ne=ze(`picker`),x=ne===`file`,S=ie??[],w=oe??[],We=Ce.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[O,dt]=(0,E.useState)(()=>{if(w.length===0)return S.length===0?`all`:`supported`;let e=e=>e.length===0?-1:w.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(o>=2&&o<=w.length)return o-1;let t=e(We);if(t>=0)return t;let n=p.lastIndexOf(`.`),r=n>0?e([p.slice(n).toLowerCase()]):-1;if(r>=0)return r;let ee=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return ee>=0?ee:o>=1&&o<=w.length?o-1:0}),ft=typeof O==`number`?w[O]??null:null,A=typeof O==`number`?ft?.extensions??[]:O===`supported`?S:[],pt=typeof O==`number`?O+1:0,j=(e,t=pt)=>je(e,t,A[0]??``),mt=e=>w.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ht=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},gt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:mt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},_t=e=>{dt(e),U(t=>gt(t,typeof e==`number`?w[e]??null:null))},[M,N]=(0,E.useState)(e),[P,F]=(0,E.useState)(null),[vt,yt]=(0,E.useState)(!0),[bt,xt]=(0,E.useState)(null),[I,L]=(0,E.useState)(()=>new Set),[St,Ct]=(0,E.useState)(c??[]),[wt,Tt]=(0,E.useState)([]),[Et,Dt]=(0,E.useState)([]),[R,z]=(0,E.useState)([]),[B,V]=(0,E.useState)([]),[Ot,H]=(0,E.useState)(null),[kt,U]=(0,E.useState)(()=>{let e=A[0]??``,t=p.lastIndexOf(`.`);return e.length===0||t<=0?p:mt(p.slice(t).toLowerCase())?p.slice(0,t)+e:p}),[W,At]=(0,E.useState)(null),[G,jt]=(0,E.useState)(`files`),[Mt,Nt]=(0,E.useState)(0),[K,q]=(0,E.useState)(He),[Pt,Ft]=(0,E.useState)(0),[It,Lt]=(0,E.useState)(0),[Rt,zt]=(0,E.useState)(0),[Bt,Vt]=(0,E.useState)(null),[Ht,Ut]=(0,E.useState)(null),[Wt,Gt]=(0,E.useState)(0),[J,Kt]=(0,E.useState)(null),[qt,Jt]=(0,E.useState)(()=>me().imageStripHeight);(0,E.useEffect)(()=>{de().then(Kt,()=>Kt(null))},[]),(0,E.useEffect)(()=>{c?Ct(c):fe().then(Ct,()=>Ct([]))},[c]),(0,E.useEffect)(()=>{f().then(Tt,()=>Tt([])),ve().then(Dt,()=>Dt([]))},[]),(0,E.useEffect)(()=>{let e=!0;return yt(!0),xt(null),L(new Set),d||U(x?``:C(M)),he(M||void 0,!0).then(t=>{e&&(F(t),N(t.path),d||U(x?``:C(t.path)),yt(!1))},t=>{e&&(xt(De(t)),yt(!1))}),()=>{e=!1}},[M,Mt,x]),(0,E.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Ft(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Lt(0)):y();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Ft(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,E.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&T(t)!==T(M)&&(z(e=>[...e,M]),V([]),jt(`files`),N(t))},Yt=()=>{let e=R.at(-1);e!==void 0&&(z(e=>e.slice(0,-1)),V(e=>[M,...e]),N(e))},Xt=()=>{let e=B[0];e!==void 0&&(V(e=>e.slice(1)),z(e=>[...e,M]),N(e))},Zt=(e,t)=>{if(e===`back`){let e=R[t];if(e===void 0)return;z(R.slice(0,t)),V([...R.slice(t+1),M,...B]),N(e);return}let n=B[t];n!==void 0&&(z([...R,M,...B.slice(0,t)]),V(B.slice(t+1)),N(n))};(0,E.useEffect)(()=>{if(a.available)return ye(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let X=P?.path??M,Qt=P?.parent??(M?Ae(M):null),$t=(0,E.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,E.useEffect)(()=>{a.available&&X&&a.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,E.useEffect)(()=>{if(a.available)return()=>a.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,E.useEffect)(()=>{if(!a.available||!X)return;let e=X;return ye(`fs.measure`,t=>{typeof t?.path==`string`&&T(t.path)===T(e)&&pe(e).then(({sizes:t,counts:n})=>{F(r=>r&&T(r.path)===T(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,E.useRef)(P);en.current=P;let tn=e=>{let t=en.current?.entries;return!t||!Je(t,e)?!1:(F(t=>{let n=t?Je(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,E.useEffect)(()=>{if(a.available&&X)return ye(`fs.changed`,e=>{typeof e?.path==`string`&&T(e.path)===T(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||he(X,!0,!1,0,void 0,void 0,!0).then(e=>{F(e);let t=new Set(e.entries.map(e=>e.fullPath));L(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(P?.entries??[]).filter(e=>e.isDirectory||x&&(A.length===0||A.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=P?{...P,entries:nn}:null,an=K.open&&K.query.length>0,Z=(0,E.useMemo)(()=>an?nn.filter(e=>Ve(e.name,K)).map(e=>e.fullPath):[],[an,nn,K]);(0,E.useEffect)(()=>{Lt(0)},[K.query,K.matchCase,K.regex,P?.path]);let on=Z.length===0?-1:Math.min(It,Z.length-1),sn=(0,E.useMemo)(()=>({...K,currentPath:on>=0?Z[on]:null}),[K,on,Z]),Q=J?.defaultView??me(),cn=ce??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(l??Q.showImages)&&cn.mode===`list`,un=!x||A.length===0,dn=I.size===1?[...I][0]:null,fn=dn!==null&&(P?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!d&&un&&(fn||I.size===0&&kt.trim().length===0),$=kt.trim(),mn=$.length>0?Xe($)?$:Ye(X,$):null,hn=()=>{if(vt||bt)return;if(d){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Ie(b(`the_file_name_is_not_valid`));return}let t=A[0]??We[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Xe(e)?e+n:Ye(X,e+n);Le([r]).then(e=>{if(!e[0]?.exists){j([r]);return}let t=P?.entries.find(e=>T(e.fullPath)===T(r));At({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>j([r]));return}let e=i?[...I]:[...I].slice(0,1);e.length>0?j(e):mn!==null&&$!==C(X)?j([mn]):un&&X&&je([X])},gn=(0,E.useCallback)(e=>{L(new Set(e));let t=e.length===1&&(Ae(e[0])!==X||P?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!d&&i&&e.length>1?U(e.map(e=>`"${C(e)}"`).join(`, `)):e.length===1&&!(d&&t)?U(C(e[0])):d||U(e.length===0&&!x?C(X):``)},[X,x,P,i,d]),_n=e=>{e.length!==0&&(d?U(C(e[0])):j(e))},vn=e=>{P?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):_e(e)},yn=e=>{P?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):d?U(C(e)):x&&j([e])},bn=e=>U(e),xn=async(e,t=!1)=>{let n=Bt;if(Vt(null),!n||!X)return;let r=e===null?await Fe(X,t):await Re(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&dt(`all`),Nt(e=>e+1),window.setTimeout(()=>{Ut(r.path),Gt(e=>e+1)},120))},Sn=()=>{q(e=>({...e,open:!0})),Ft(e=>e+1)},Cn=!d&&i&&I.size>1,wn=e=>{Lt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=e=>(0,D.jsxs)(it,{children:[(0,D.jsxs)(at,{children:[(0,D.jsx)(ot,{children:b(x||d?`file_name`:`folder_3`)}),(0,D.jsx)(st,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?b(`count_items_selected`,{count:I.size}):void 0,readOnly:Cn,spellCheck:!1,value:kt}),x&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(ot,{children:b(`files_of_type`)}),(0,D.jsx)(Oe,{onChange:e=>_t(e===`all`||e===`supported`?e:Number(e)),options:w.length>0?[...w.map((e,t)=>({value:String(t),label:ht(e)})),{value:`all`,label:`${b(`all_files`)} (*.*)`}]:[...S.length>0?[{value:`supported`,label:`${b(`supported_files`)} (${S.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${b(`all_files`)} (*.*)`}],value:String(O)})]})]}),(0,D.jsxs)(ct,{children:[(0,D.jsx)(lt,{onClick:y,type:`button`,children:b(`cancel`)}),(0,D.jsxs)(ut,{disabled:vt||bt!==null||(d?$.length===0:I.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,D.jsx)(t,{size:12}),d?b(`save_as`):Cn?b(`select_count_files`,{count:I.size}):b(pn?`select_this_folder`:`select_this_file`)]})]}),W!==null&&(0,D.jsx)(xe,{conflicts:[{source:W.path,destination:W.path,name:C(W.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:W.size,targetModified:W.modified,targetCreated:W.created,samePath:!1,suggestedName:Ze(W.path)}],defaultAction:J?.conflictDefaultAction??u().conflictDefaultAction,move:!1,onResolve:e=>{let t=W.path;At(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ye(X,e);Le([t]).then(e=>{if(!e[0]?.exists){j([t]);return}let n=P?.entries.find(e=>T(e.fullPath)===T(t));At({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>j([t]))}else j([t])}},remember:J?.conflictRememberChoice??u().conflictRememberChoice,subtitle:b(`an_entry_with_that_name_already_exists`),title:b(`overwrite`)}),Ot&&(0,D.jsx)(Be,{items:Ot.direction===`back`?[...R].reverse().map((e,t)=>({label:Me(e),icon:(0,D.jsx)(g,{location:e}),tooltip:e,onSelect:()=>{H(null),Zt(`back`,R.length-1-t)}})):B.map((e,t)=>({label:Me(e),icon:(0,D.jsx)(g,{location:e}),tooltip:e,onSelect:()=>{H(null),Zt(`forward`,t)}})),onClose:()=>H(null),x:Ot.x,y:Ot.y})]}),En=(0,D.jsxs)(Qe,{$inline:s,role:`dialog`,"aria-modal":!s,children:[!s&&(0,D.jsxs)($e,{children:[(0,D.jsxs)(et,{children:[(0,D.jsx)(r,{size:16}),b(d?`save_as`:x?`choose_a_file`:`choose_a_folder`)]}),(0,D.jsx)(ke,{onClick:y,title:b(`cancel`),type:`button`,children:(0,D.jsx)(n,{size:12})})]}),(0,D.jsxs)(tt,{children:[(0,D.jsx)(we,{activeKind:G===`overview`?`home`:G===`gallery`?`gallery`:`files`,currentPath:X,drives:wt,hiddenPanels:[`share`],hiddenViews:x?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:St.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(L(new Set),U(x?``:C(X)),jt(`overview`)):e===`gallery`&&x&&(L(new Set),U(``),jt(`gallery`))},places:St,recent:Et,recentLimit:10}),(0,D.jsx)(nt,{children:G===`overview`?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Ke,{drives:wt,theme:Te,historyVersion:0,homePath:St.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:x?e=>j([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:St,platform:v,readOnly:!0,recent:Et,recentLimit:10,visibilityVersion:0}),Tn(U)]}):G===`gallery`?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Ge,{onPick:e=>j([e]),onSelectionChange:gn,platform:v,showCheckboxes:J?.showCheckboxes??u().showCheckboxes,view:{...ge(),columns:[]}}),Tn(U)]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(rt,{children:[(0,D.jsx)(k,{disabled:R.length===0,onClick:Yt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();H({x:t.left,y:t.bottom+4,direction:`back`})},title:b(`back`),type:`button`,children:(0,D.jsx)(ue,{})}),(0,D.jsx)(k,{disabled:B.length===0,onClick:Xt,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();H({x:t.left,y:t.bottom+4,direction:`forward`})},title:b(`forward`),type:`button`,children:(0,D.jsx)(re,{})}),(0,D.jsx)(k,{disabled:!Qt,onClick:()=>Qt&&Y(Qt),title:b(`up_one_level`),type:`button`,children:(0,D.jsx)(le,{})}),(0,D.jsx)(be,{onNavigate:Y,path:X}),(0,D.jsx)(k,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:b(`new_folder_or_file`),type:`button`,children:(0,D.jsx)(ee,{})}),(0,D.jsx)(k,{onClick:Sn,title:b(`search`),type:`button`,children:(0,D.jsx)(te,{})}),Ne.available&&(0,D.jsx)(k,{onClick:e=>Ne.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,D.jsx)(se,{})})]}),K.open&&(0,D.jsx)(Se,{current:on,focusToken:Pt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Lt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>zt(e=>e+1)}),(0,D.jsx)(Ee,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??u().confirmDelete,enableShortcuts:!0,error:bt,find:sn,selectMatchesToken:Rt,imageStripHeight:qt,loading:vt,listing:rn,onImageStripHeight:Jt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Nt(e=>e+1),onSelectionChange:gn,platform:v,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??u().openOnSingleClick,refreshToken:Mt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:J?.showCheckboxes??u().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!i,view:cn}),Tn(bn)]})})]}),Bt&&(0,D.jsx)(m,{creationOnly:!0,directory:X,menu:{x:Bt.x,y:Bt.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:x?e=>void xn(e):void 0,onCreateFolder:e=>void xn(null,e),platform:v,shortcuts:Pe()})]});return s?En:(0,qe.createPortal)((0,D.jsx)(Ue,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&y()},children:En}),document.body)}function Ye(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Xe(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Ze(e){let t=C(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Qe=i.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:oe}
    ${({$inline:e})=>e?``:s}
`,$e=i.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,et=i.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,tt=i.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,nt=i.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,rt=i.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,k=i.button`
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
`,it=i.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,at=i.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ot=i.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,st=i(Ne)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ct=i(We)`
    gap: 7px;
`,lt=i(je)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,ut=i(x)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    border-color: transparent;
    background: var(--accent-gradient);
    color: #fff;
    font-size: 11px;

    &:hover:not(:disabled) {
        border-color: transparent;
        color: #fff;
        filter: brightness(1.08);
    }

    &:disabled {
        opacity: 0.4;
    }
`;function dt(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function ft({mode:t,save:r=!1,multiple:ee,extensions:te,types:i,typeIndex:re=0,initial:oe,initialName:s=``,defaultExtension:c=``,lastExtension:se=``}){let ce=ae(),le=ie(),[l,ue]=(0,E.useState)(null),[u,fe]=(0,E.useState)(void 0),pe=e(S(l?.themeMode)),[f,he]=(0,E.useState)({}),[ge,_e]=(0,E.useState)(null),[ve,ye]=(0,E.useState)(null),[m,be]=(0,E.useState)(null),xe=(0,E.useRef)(0);(0,E.useEffect)(()=>{a.send({type:`app.ready`})},[]),(0,E.useEffect)(()=>(d(e=>new Promise(t=>{be({id:++xe.current,prompt:e,resolve:t})})),()=>d(null)),[]),(0,E.useEffect)(()=>{de().then(ue,()=>void 0),p().then(e=>fe(e.platform),()=>void 0)},[]),(0,E.useEffect)(()=>{b(l?.accentColor,l?.secondaryColor,pe)},[l?.accentColor,l?.secondaryColor,pe]),(0,E.useEffect)(()=>{v(l?.timeFormat,l?.timeFormatPattern),w(l?.relativeTime,l?.relativeTimeWindowMinutes)},[l?.timeFormat,l?.timeFormatPattern,l?.relativeTime,l?.relativeTimeWindowMinutes]);let h=l?.defaultView??me(),g={mode:f.mode??h.mode,iconSize:f.iconSize??h.iconSize,gridSize:f.gridSize??h.gridSize,sort:`name`,sortDescending:!1,columns:ge??h.columns??[`type`,`size`,`modified`]},Se=e=>he(t=>({...t,...e}));return(0,D.jsxs)(A,{children:[(0,D.jsxs)(pt,{children:[(0,D.jsx)(j,{children:(0,D.jsx)(ne,{size:17})}),(0,D.jsx)(mt,{...le,children:ce(r?`save_as`:t===`file`?`choose_a_file`:`choose_a_folder`)}),(0,D.jsx)(Me,{defaults:me(),onChange:Se,onColumns:_e,onShowImages:ye,showImages:ve??h.showImages,view:g}),(0,D.jsx)(ht,{children:(0,D.jsx)(gt,{onClick:()=>a.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ce(`cancel`),type:`button`,children:(0,D.jsx)(n,{size:12})})})]}),(0,D.jsx)(_t,{children:(0,D.jsx)(O,{extensions:te,types:dt(i),typeIndex:re,initial:oe,initialName:s,defaultExtension:c,lastExtension:se,inline:!0,mode:t,multiple:ee,platform:u,onCancel:()=>a.send({type:`pick.cancel`}),onSelect:(e,t,n)=>a.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:r,showImages:ve??h.showImages,fileView:g,theme:pe})}),m&&(0,D.jsx)(Ce,{action:m.prompt.action,delaySeconds:m.prompt.delaySeconds,hits:m.prompt.hits,onCancel:()=>{m.resolve(!1),be(null)},onConfirm:()=>{m.resolve(!0),be(null)},permanent:m.prompt.permanent},m.id),(0,D.jsx)(_,{}),(0,D.jsx)(Te,{}),(0,D.jsx)(o,{})]})}var A=i.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,pt=i.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,j=i.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,mt=i.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ht=i.div`
    display: flex;
    flex-shrink: 0;
`,gt=i.button`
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
`,_t=i.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{ft as PickerWindow};