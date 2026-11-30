import{A as e,C as t,E as n,P as r,S as i,g as ee,j as te,m as a,y as o}from"./dist-CYaT4qoF.js";import{A as ne,Ct as s,E as re,N as ie,Q as ae,f as oe,g as se,h as ce,j as le,n as c,o as ue,q as l,w as de}from"./ConfirmDialog-CLUY05wP.js";import{C as u,S as d,a as f,c as p,k as fe,r as m,s as pe,u as h}from"./theme-DZeTjFF1.js";import{$ as me,C as g,E as he,Ft as _,Gt as ge,Tt as _e,Ut as v,an as ve,c as ye,ct as y,d as be,dt as xe,en as Se,et as Ce,f as we,ft as Te,h as b,k as Ee,l as De,m as Oe,mt as ke,nn as Ae,nt as je,o as x,tt as Me,u as Ne,ut as Pe,vt as Fe,w as Ie,xn as Le}from"./main-PvwP0kIO.js";import{c as Re,m as ze,p as Be}from"./operations-qmp5qP82.js";import{t as Ve}from"./GalleryView-CBNEnXsp.js";import{t as He}from"./OverviewView-_iD9QGDE.js";var S=r(te(),1),Ue=fe(),C=t();function w({initial:e=``,mode:t=`folder`,multiple:r=!1,extensions:ee,types:te,typeIndex:a=0,inline:o=!1,places:s,fileView:c,showImages:ue,save:f=!1,initialName:p=``,defaultExtension:fe=``,lastExtension:m=``,theme:pe,onCancel:y,onSelect:be}){let b=i(),Oe=Ie(),je=Ee(`picker`),x=t===`file`,w=ee??[],E=te??[],ct=fe.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,lt]=(0,S.useState)(()=>{if(E.length===0)return w.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(a>=2&&a<=E.length)return a-1;let t=e(ct);if(t>=0)return t;let n=p.lastIndexOf(`.`),r=n>0?e([p.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(m.length>0?[m.startsWith(`.`)?m.toLowerCase():`.${m}`.toLowerCase()]:[]);return i>=0?i:a>=1&&a<=E.length?a-1:0}),ut=typeof D==`number`?E[D]??null:null,O=typeof D==`number`?ut?.extensions??[]:D===`supported`?w:[],dt=typeof D==`number`?D+1:0,k=(e,t=dt)=>be(e,t,O[0]??``),ft=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),pt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},mt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ft(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},ht=e=>{lt(e),H(t=>mt(t,typeof e==`number`?E[e]??null:null))},[A,j]=(0,S.useState)(e),[M,gt]=(0,S.useState)(null),[_t,vt]=(0,S.useState)(!0),[yt,bt]=(0,S.useState)(null),[N,P]=(0,S.useState)(()=>new Set),[F,xt]=(0,S.useState)(s??[]),[St,Ct]=(0,S.useState)([]),[wt,Tt]=(0,S.useState)([]),[I,L]=(0,S.useState)([]),[R,z]=(0,S.useState)([]),[B,V]=(0,S.useState)(null),[Et,H]=(0,S.useState)(()=>{let e=O[0]??``,t=p.lastIndexOf(`.`);return e.length===0||t<=0?p:ft(p.slice(t).toLowerCase())?p.slice(0,t)+e:p}),[U,Dt]=(0,S.useState)(null),[W,Ot]=(0,S.useState)(`files`),[kt,At]=(0,S.useState)(0),[G,K]=(0,S.useState)(Se),[jt,Mt]=(0,S.useState)(0),[Nt,q]=(0,S.useState)(0),[Pt,Ft]=(0,S.useState)(0),[It,Lt]=(0,S.useState)(null),[Rt,zt]=(0,S.useState)(null),[Bt,Vt]=(0,S.useState)(0),[J,Ht]=(0,S.useState)(null),[Ut,Wt]=(0,S.useState)(()=>se().imageStripHeight);(0,S.useEffect)(()=>{ae().then(Ht,()=>Ht(null))},[]),(0,S.useEffect)(()=>{s?xt(s):ne().then(xt,()=>xt([]))},[s]),(0,S.useEffect)(()=>{re().then(Ct,()=>Ct([])),le().then(Tt,()=>Tt([]))},[]),(0,S.useEffect)(()=>{let e=!0;return vt(!0),bt(null),P(new Set),f||H(x?``:h(A)),de(A||void 0,!1).then(t=>{e&&(gt(t),j(t.path),f||H(x?``:h(t.path)),vt(!1))},t=>{e&&(bt(t instanceof Error?t.message:String(t)),vt(!1))}),()=>{e=!1}},[A,kt,x]),(0,S.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),K(e=>({...e,open:!0})),Mt(e=>e+1);return}if(e.key===`Escape`){G.open?(K(e=>({...e,open:!1,query:``})),q(0)):y();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Gt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Kt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),K(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Mt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||cn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,S.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Gt()):(e.button===4||e.button===9)&&(e.preventDefault(),Kt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&d(t)!==d(A)&&(L(e=>[...e,A]),z([]),Ot(`files`),j(t))},Gt=()=>{let e=I.at(-1);e!==void 0&&(L(e=>e.slice(0,-1)),z(e=>[A,...e]),j(e))},Kt=()=>{let e=R[0];e!==void 0&&(z(e=>e.slice(1)),L(e=>[...e,A]),j(e))},qt=(e,t)=>{if(e===`back`){let e=I[t];if(e===void 0)return;L(I.slice(0,t)),z([...I.slice(t+1),A,...R]),j(e);return}let n=R[t];n!==void 0&&(L([...I,A,...R.slice(0,t)]),z(R.slice(t+1)),j(n))};(0,S.useEffect)(()=>{if(n.available)return Le(`picker.navigation`,e=>{switch(e?.direction){case`back`:Gt();break;case`forward`:Kt()}})});let X=M?.path??A,Jt=M?.parent??(A?u(A):null);(0,S.useEffect)(()=>{n.available&&X&&n.send({type:`fs.watch`,payload:{paths:[X],owner:`picker`}})},[X]),(0,S.useEffect)(()=>{if(n.available&&X)return Le(`fs.changed`,e=>{typeof e?.path==`string`&&d(e.path)===d(X)&&de(X,!1).then(e=>{gt(e);let t=new Set(e.entries.map(e=>e.fullPath));P(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0)})},[X]);let Yt=(M?.entries??[]).filter(e=>e.isDirectory||x&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),Xt=M?{...M,entries:Yt}:null,Zt=G.open&&G.query.length>0,Z=(0,S.useMemo)(()=>Zt?Yt.filter(e=>Ae(e.name,G)).map(e=>e.fullPath):[],[Zt,Yt,G]);(0,S.useEffect)(()=>{q(0)},[G.query,G.matchCase,G.regex,M?.path]);let Qt=Z.length===0?-1:Math.min(Nt,Z.length-1),$t=(0,S.useMemo)(()=>({...G,currentPath:Qt>=0?Z[Qt]:null}),[G,Qt,Z]),Q=J?.defaultView??se(),en=c??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},tn=(ue??Q.showImages)&&en.mode===`list`,nn=!x||O.length===0,rn=N.size===1?[...N][0]:null,an=rn!==null&&(M?.entries.find(e=>e.fullPath===rn)?.isDirectory??!1),on=!f&&nn&&(an||N.size===0&&Et.trim().length===0),$=Et.trim(),sn=$.length>0?Ge($)?$:We(X,$):null,cn=()=>{if(_t||yt)return;if(f){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){oe(b(`the_file_name_is_not_valid`));return}let t=O[0]??ct[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Ge(e)?e+n:We(X,e+n);Re([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=M?.entries.find(e=>d(e.fullPath)===d(r));Dt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=r?[...N]:[...N].slice(0,1);e.length>0?k(e):sn!==null&&$!==h(X)?k([sn]):nn&&X&&be([X])},ln=(0,S.useCallback)(e=>{P(new Set(e));let t=e.length===1&&(u(e[0])!==X||M?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(f&&t)?H(h(e[0])):f||H(e.length===0&&!x?h(X):``)},[X,x,M,f]),un=e=>{e.length!==0&&(f?H(h(e[0])):k(e))},dn=e=>{M?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):ie(e)},fn=e=>{M?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):f?H(h(e)):x&&k([e])},pn=e=>H(e),mn=async e=>{let t=It;if(Lt(null),!t||!X)return;let n=e===null?await ze(X):await Be(X,e);n.ok&&n.path!==null&&(K(e=>({...e,open:!1,query:``})),e!==null&&lt(`all`),At(e=>e+1),window.setTimeout(()=>{zt(n.path),Vt(e=>e+1)},120))},hn=()=>{K(e=>({...e,open:!0})),Mt(e=>e+1)},gn=!f&&r&&N.size>1,_n=e=>{q(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},vn=e=>(0,C.jsxs)(tt,{children:[(0,C.jsxs)(nt,{children:[(0,C.jsx)(rt,{children:b(x||f?`file_name`:`folder_3`)}),(0,C.jsx)(at,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),cn())},placeholder:gn?b(`count_items_selected`,{count:N.size}):void 0,spellCheck:!1,value:Et}),gn&&(0,C.jsx)(it,{children:b(`count_items_selected`,{count:N.size})}),x&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(rt,{children:b(`files_of_type`)}),(0,C.jsx)(me,{onChange:e=>ht(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:pt(e)})),{value:`all`,label:`${b(`all_files`)} (*.*)`}]:[...w.length>0?[{value:`supported`,label:`${b(`supported_files`)} (${w.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${b(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,C.jsxs)(ot,{children:[(0,C.jsx)(st,{onClick:y,type:`button`,children:b(`cancel`)}),(0,C.jsxs)(st,{$primary:!0,disabled:_t||yt!==null||(f?$.length===0:N.size===0&&$.length===0&&!nn),onClick:cn,type:`button`,children:[(0,C.jsx)(ke,{size:12}),f?b(`save_as`):gn?b(`select_count_files`,{count:N.size}):b(on?`select_this_folder`:`select_this_file`)]})]}),U!==null&&(0,C.jsx)(we,{conflicts:[{source:U.path,destination:U.path,name:h(U.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:U.size,targetModified:U.modified,targetCreated:U.created,samePath:!1,suggestedName:Ke(U.path)}],defaultAction:J?.conflictDefaultAction??l().conflictDefaultAction,move:!1,onResolve:e=>{let t=U.path;Dt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=We(X,e);Re([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=M?.entries.find(e=>d(e.fullPath)===d(t));Dt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:J?.conflictRememberChoice??l().conflictRememberChoice,subtitle:b(`an_entry_with_that_name_already_exists`),title:b(`overwrite`)}),B&&(0,C.jsx)(Me,{items:B.direction===`back`?[...I].reverse().map((e,t)=>({label:Oe(e),icon:(0,C.jsx)(g,{location:e}),tooltip:e,onSelect:()=>{V(null),qt(`back`,I.length-1-t)}})):R.map((e,t)=>({label:Oe(e),icon:(0,C.jsx)(g,{location:e}),tooltip:e,onSelect:()=>{V(null),qt(`forward`,t)}})),onClose:()=>V(null),x:B.x,y:B.y})]}),yn=(0,C.jsxs)(Je,{$inline:o,role:`dialog`,"aria-modal":!o,children:[!o&&(0,C.jsxs)(Ye,{children:[(0,C.jsxs)(Xe,{children:[(0,C.jsx)(_e,{size:16}),b(f?`save_as`:x?`choose_a_file`:`choose_a_folder`)]}),(0,C.jsx)(Ze,{onClick:y,title:b(`cancel`),type:`button`,children:(0,C.jsx)(Fe,{size:12})})]}),(0,C.jsxs)(Qe,{children:[(0,C.jsx)(ye,{activeKind:W===`overview`?`home`:W===`gallery`?`gallery`:`files`,currentPath:X,drives:St,hiddenPanels:[`share`],hiddenViews:x?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:F.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(P(new Set),H(x?``:h(X)),Ot(`overview`)):e===`gallery`&&x&&(P(new Set),H(``),Ot(`gallery`))},places:F,recent:wt,recentLimit:10}),(0,C.jsx)($e,{children:W===`overview`?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(He,{drives:St,theme:pe,historyVersion:0,homePath:F.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:x?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:ln,places:F,readOnly:!0,recent:wt,recentLimit:10,visibilityVersion:0}),vn(H)]}):W===`gallery`?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Ve,{onPick:e=>k([e]),onSelectionChange:ln,showCheckboxes:J?.showCheckboxes??l().showCheckboxes,view:{...ce(),columns:[]}}),vn(H)]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(et,{children:[(0,C.jsx)(T,{disabled:I.length===0,onClick:Gt,onContextMenu:e=>{if(I.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`back`})},title:b(`back`),type:`button`,children:(0,C.jsx)(Pe,{})}),(0,C.jsx)(T,{disabled:R.length===0,onClick:Kt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`forward`})},title:b(`forward`),type:`button`,children:(0,C.jsx)(xe,{})}),(0,C.jsx)(T,{disabled:!Jt,onClick:()=>Jt&&Y(Jt),title:b(`up_one_level`),type:`button`,children:(0,C.jsx)(Te,{})}),(0,C.jsx)(De,{onNavigate:Y,path:X}),(0,C.jsx)(T,{onClick:e=>Lt({x:e.clientX,y:e.clientY}),title:b(`new_folder_or_file`),type:`button`,children:(0,C.jsx)(v,{})}),(0,C.jsx)(T,{onClick:hn,title:b(`search`),type:`button`,children:(0,C.jsx)(ge,{})}),je.available&&(0,C.jsx)(T,{onClick:e=>je.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,C.jsx)(_,{})})]}),G.open&&(0,C.jsx)(Ne,{current:Qt,focusToken:jt,matchCase:G.matchCase,mode:G.mode,onClose:()=>{K(e=>({...e,open:!1,query:``})),q(0)},onMatchCase:()=>K(e=>({...e,matchCase:!e.matchCase})),onMode:()=>K(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>_n(1),onPrevious:()=>_n(-1),onQuery:e=>K(t=>({...t,query:e})),onRegex:()=>K(e=>({...e,regex:!e.regex})),query:G.query,regex:G.regex,total:Z.length,onSelectMatches:()=>Ft(e=>e+1)}),(0,C.jsx)(he,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??l().confirmDelete,enableShortcuts:!0,error:yt,find:$t,selectMatchesToken:Pt,imageStripHeight:Ut,loading:_t,listing:Xt,onImageStripHeight:Wt,onOpen:fn,onOpenExternally:dn,onOpenFile:fn,onSelectEntry:un,onRefresh:()=>At(e=>e+1),onSelectionChange:ln,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??l().openOnSingleClick,refreshToken:kt,pendingRename:Rt,pendingRenameToken:Bt,showCheckboxes:J?.showCheckboxes??l().showCheckboxes,showDetails:!1,showImages:tn,singleSelect:!r,view:en}),vn(pn)]})})]}),It&&(0,C.jsx)(Ce,{creationOnly:!0,directory:X,menu:{x:It.x,y:It.y,paths:[],background:!0},onClose:()=>Lt(null),onCreateFile:x?e=>void mn(e):void 0,onCreateFolder:()=>void mn(null),shortcuts:ve()})]});return o?yn:(0,Ue.createPortal)((0,C.jsx)(qe,{onPointerDown:e=>{e.target===e.currentTarget&&y()},children:yn}),document.body)}function We(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Ge(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Ke(e){let t=h(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var qe=e.div`
    position: fixed;
    inset: 0;
    z-index: 3100;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    ${c}
`,Je=e.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:je}
    ${({$inline:e})=>e?``:ue}
`,Ye=e.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,Xe=e.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,Ze=e.button`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,Qe=e.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,$e=e.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,et=e.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,T=e.button`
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
`,tt=e.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,nt=e.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,rt=e.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,it=e.span`
    grid-column: 1 / -1;
    color: var(--text-muted);
    font-size: 11px;
`,at=e.input`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    outline: 0;

    &:focus {
        border-color: var(--border-color-focus);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,ot=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 7px;
`,st=e.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    border: 1px solid ${({$primary:e})=>e?`transparent`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$primary:e})=>e?`var(--accent-gradient)`:`transparent`};
    color: ${({$primary:e})=>e?`#fff`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: ${({$primary:e})=>e?`transparent`:`var(--border-color-hover)`};
        color: ${({$primary:e})=>e?`#fff`:`var(--text-primary)`};
        filter: ${({$primary:e})=>e?`brightness(1.08)`:`none`};
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`;function E(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function ct({mode:e,save:t=!1,multiple:r,extensions:te,types:ne,typeIndex:re=0,initial:ie,initialName:oe=``,defaultExtension:ce=``,lastExtension:le=``}){let c=i(),ue=o(),[l,de]=(0,S.useState)(null),u=a(f(l?.themeMode)),[d,fe]=(0,S.useState)({}),[h,me]=(0,S.useState)(null),[g,he]=(0,S.useState)(null),[_,ge]=(0,S.useState)(null),_e=(0,S.useRef)(0);(0,S.useEffect)(()=>{n.send({type:`app.ready`})},[]),(0,S.useEffect)(()=>(s(e=>new Promise(t=>{ge({id:++_e.current,prompt:e,resolve:t})})),()=>s(null)),[]),(0,S.useEffect)(()=>{ae().then(de,()=>void 0)},[]),(0,S.useEffect)(()=>{m(l?.accentColor,l?.secondaryColor,u)},[l?.accentColor,l?.secondaryColor,u]),(0,S.useEffect)(()=>{p(l?.timeFormat,l?.timeFormatPattern),pe(l?.relativeTime,l?.relativeTimeWindowMinutes)},[l?.timeFormat,l?.timeFormatPattern,l?.relativeTime,l?.relativeTimeWindowMinutes]);let v=l?.defaultView??se(),ve={mode:d.mode??v.mode,iconSize:d.iconSize??v.iconSize,gridSize:d.gridSize??v.gridSize,sort:`name`,sortDescending:!1,columns:h??v.columns??[`type`,`size`,`modified`]},ye=e=>fe(t=>({...t,...e}));return(0,C.jsxs)(D,{children:[(0,C.jsxs)(lt,{children:[(0,C.jsx)(ut,{children:(0,C.jsx)(y,{size:17})}),(0,C.jsx)(O,{...ue,children:c(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,C.jsx)(x,{onChange:ye,onColumns:me,onShowImages:he,showImages:g??v.showImages,view:ve}),(0,C.jsx)(dt,{children:(0,C.jsx)(k,{onClick:()=>n.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:c(`cancel`),type:`button`,children:(0,C.jsx)(Fe,{size:12})})})]}),(0,C.jsx)(ft,{children:(0,C.jsx)(w,{extensions:te,types:E(ne),typeIndex:re,initial:ie,initialName:oe,defaultExtension:ce,lastExtension:le,inline:!0,mode:e,multiple:r,onCancel:()=>n.send({type:`pick.cancel`}),onSelect:(e,t,r)=>n.send({type:`pick.submit`,payload:{paths:e,type:t,extension:r}}),save:t,showImages:g??v.showImages,fileView:ve,theme:u})}),_&&(0,C.jsx)(b,{action:_.prompt.action,delaySeconds:_.prompt.delaySeconds,hits:_.prompt.hits,onCancel:()=>{_.resolve(!1),ge(null)},onConfirm:()=>{_.resolve(!0),ge(null)},permanent:_.prompt.permanent},_.id),(0,C.jsx)(Oe,{}),(0,C.jsx)(be,{}),(0,C.jsx)(ee,{})]})}var D=e.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,lt=e.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,ut=e.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,O=e.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dt=e.div`
    display: flex;
    flex-shrink: 0;
`,k=e.button`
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
`,ft=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{ct as PickerWindow};