import{A as e,C as t,E as n,P as r,S as i,g as ee,j as te,m as a,y as o}from"./dist-CYaT4qoF.js";import{A as ne,Ct as s,E as re,N as ie,Q as ae,f as oe,g as se,h as ce,j as le,n as c,o as ue,q as l,st as de,w as u}from"./ConfirmDialog-BaReAls1.js";import{C as d,S as f,a as p,c as m,k as fe,r as h,s as pe,u as g}from"./theme-DZeTjFF1.js";import{$ as me,C as he,E as _,Ft as ge,Gt as _e,Tt as v,Ut as ve,an as ye,c as be,ct as y,d as xe,dt as Se,en as Ce,et as we,f as Te,ft as Ee,h as b,k as De,l as Oe,m as ke,mt as Ae,nn as je,nt as Me,o as x,tt as Ne,u as Pe,ut as Fe,vt as Ie,w as Le,xn as Re}from"./main-CcmVr7eO.js";import{h as ze,l as Be,m as Ve}from"./operations-BLbCfOjM.js";import{t as He}from"./GalleryView-CfqUQG17.js";import{t as Ue}from"./OverviewView-b85QPGkX.js";var S=r(te(),1),We=fe(),C=t();function w({initial:e=``,mode:t=`folder`,multiple:r=!1,extensions:ee,types:te,typeIndex:a=0,inline:o=!1,places:s,fileView:c,showImages:ue,save:p=!1,initialName:m=``,defaultExtension:fe=``,lastExtension:h=``,theme:pe,onCancel:y,onSelect:xe}){let b=i(),ke=Le(),Me=De(`picker`),x=t===`file`,w=ee??[],E=te??[],lt=fe.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,ut]=(0,S.useState)(()=>{if(E.length===0)return w.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(a>=2&&a<=E.length)return a-1;let t=e(lt);if(t>=0)return t;let n=m.lastIndexOf(`.`),r=n>0?e([m.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(h.length>0?[h.startsWith(`.`)?h.toLowerCase():`.${h}`.toLowerCase()]:[]);return i>=0?i:a>=1&&a<=E.length?a-1:0}),dt=typeof D==`number`?E[D]??null:null,O=typeof D==`number`?dt?.extensions??[]:D===`supported`?w:[],ft=typeof D==`number`?D+1:0,k=(e,t=ft)=>xe(e,t,O[0]??``),pt=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),mt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},ht=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:pt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},gt=e=>{ut(e),H(t=>ht(t,typeof e==`number`?E[e]??null:null))},[A,j]=(0,S.useState)(e),[M,_t]=(0,S.useState)(null),[vt,yt]=(0,S.useState)(!0),[bt,xt]=(0,S.useState)(null),[N,P]=(0,S.useState)(()=>new Set),[F,St]=(0,S.useState)(s??[]),[Ct,wt]=(0,S.useState)([]),[Tt,Et]=(0,S.useState)([]),[I,L]=(0,S.useState)([]),[R,z]=(0,S.useState)([]),[B,V]=(0,S.useState)(null),[Dt,H]=(0,S.useState)(()=>{let e=O[0]??``,t=m.lastIndexOf(`.`);return e.length===0||t<=0?m:pt(m.slice(t).toLowerCase())?m.slice(0,t)+e:m}),[U,Ot]=(0,S.useState)(null),[W,kt]=(0,S.useState)(`files`),[At,jt]=(0,S.useState)(0),[G,K]=(0,S.useState)(Ce),[Mt,Nt]=(0,S.useState)(0),[Pt,Ft]=(0,S.useState)(0),[It,Lt]=(0,S.useState)(0),[Rt,zt]=(0,S.useState)(null),[Bt,Vt]=(0,S.useState)(null),[Ht,Ut]=(0,S.useState)(0),[q,Wt]=(0,S.useState)(null),[Gt,Kt]=(0,S.useState)(()=>se().imageStripHeight);(0,S.useEffect)(()=>{ae().then(Wt,()=>Wt(null))},[]),(0,S.useEffect)(()=>{s?St(s):ne().then(St,()=>St([]))},[s]),(0,S.useEffect)(()=>{re().then(wt,()=>wt([])),le().then(Et,()=>Et([]))},[]),(0,S.useEffect)(()=>{let e=!0;return yt(!0),xt(null),P(new Set),p||H(x?``:g(A)),u(A||void 0,!0).then(t=>{e&&(_t(t),j(t.path),p||H(x?``:g(t.path)),yt(!1))},t=>{e&&(xt(t instanceof Error?t.message:String(t)),yt(!1))}),()=>{e=!1}},[A,At,x]),(0,S.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),K(e=>({...e,open:!0})),Nt(e=>e+1);return}if(e.key===`Escape`){G.open?(K(e=>({...e,open:!1,query:``})),Ft(0)):y();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),qt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Y();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),K(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Nt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||un()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,S.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),qt()):(e.button===4||e.button===9)&&(e.preventDefault(),Y())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let J=e=>{let t=e.trim();t.length!==0&&f(t)!==f(A)&&(L(e=>[...e,A]),z([]),kt(`files`),j(t))},qt=()=>{let e=I.at(-1);e!==void 0&&(L(e=>e.slice(0,-1)),z(e=>[A,...e]),j(e))},Y=()=>{let e=R[0];e!==void 0&&(z(e=>e.slice(1)),L(e=>[...e,A]),j(e))},Jt=(e,t)=>{if(e===`back`){let e=I[t];if(e===void 0)return;L(I.slice(0,t)),z([...I.slice(t+1),A,...R]),j(e);return}let n=R[t];n!==void 0&&(L([...I,A,...R.slice(0,t)]),z(R.slice(t+1)),j(n))};(0,S.useEffect)(()=>{if(n.available)return Re(`picker.navigation`,e=>{switch(e?.direction){case`back`:qt();break;case`forward`:Y()}})});let X=M?.path??A,Yt=M?.parent??(A?d(A):null),Xt=(0,S.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,S.useEffect)(()=>{n.available&&X&&n.send({type:`fs.watch`,payload:{paths:[X],owner:Xt}})},[X,Xt]),(0,S.useEffect)(()=>{if(n.available)return()=>n.send({type:`fs.watch`,payload:{paths:[],owner:Xt}})},[Xt]),(0,S.useEffect)(()=>{if(!n.available||!X)return;let e=X;return Re(`fs.measure`,t=>{typeof t?.path==`string`&&f(t.path)===f(e)&&de(e).then(({sizes:t,counts:n})=>{_t(r=>r&&f(r.path)===f(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]),(0,S.useEffect)(()=>{if(n.available&&X)return Re(`fs.changed`,e=>{typeof e?.path==`string`&&f(e.path)===f(X)&&u(X,!0,!1,0,void 0,void 0,!0).then(e=>{_t(e);let t=new Set(e.entries.map(e=>e.fullPath));P(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0)})},[X]);let Zt=(M?.entries??[]).filter(e=>e.isDirectory||x&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),Qt=M?{...M,entries:Zt}:null,$t=G.open&&G.query.length>0,Z=(0,S.useMemo)(()=>$t?Zt.filter(e=>je(e.name,G)).map(e=>e.fullPath):[],[$t,Zt,G]);(0,S.useEffect)(()=>{Ft(0)},[G.query,G.matchCase,G.regex,M?.path]);let en=Z.length===0?-1:Math.min(Pt,Z.length-1),tn=(0,S.useMemo)(()=>({...G,currentPath:en>=0?Z[en]:null}),[G,en,Z]),Q=q?.defaultView??se(),nn=c??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},rn=(ue??Q.showImages)&&nn.mode===`list`,an=!x||O.length===0,on=N.size===1?[...N][0]:null,sn=on!==null&&(M?.entries.find(e=>e.fullPath===on)?.isDirectory??!1),cn=!p&&an&&(sn||N.size===0&&Dt.trim().length===0),$=Dt.trim(),ln=$.length>0?Ke($)?$:Ge(X,$):null,un=()=>{if(vt||bt)return;if(p){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){oe(b(`the_file_name_is_not_valid`));return}let t=O[0]??lt[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Ke(e)?e+n:Ge(X,e+n);Be([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=M?.entries.find(e=>f(e.fullPath)===f(r));Ot({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=r?[...N]:[...N].slice(0,1);e.length>0?k(e):ln!==null&&$!==g(X)?k([ln]):an&&X&&xe([X])},dn=(0,S.useCallback)(e=>{P(new Set(e));let t=e.length===1&&(d(e[0])!==X||M?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(p&&t)?H(g(e[0])):p||H(e.length===0&&!x?g(X):``)},[X,x,M,p]),fn=e=>{e.length!==0&&(p?H(g(e[0])):k(e))},pn=e=>{M?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):ie(e)},mn=e=>{M?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):p?H(g(e)):x&&k([e])},hn=e=>H(e),gn=async e=>{let t=Rt;if(zt(null),!t||!X)return;let n=e===null?await ze(X):await Ve(X,e);n.ok&&n.path!==null&&(K(e=>({...e,open:!1,query:``})),e!==null&&ut(`all`),jt(e=>e+1),window.setTimeout(()=>{Vt(n.path),Ut(e=>e+1)},120))},_n=()=>{K(e=>({...e,open:!0})),Nt(e=>e+1)},vn=!p&&r&&N.size>1,yn=e=>{Ft(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},bn=e=>(0,C.jsxs)(nt,{children:[(0,C.jsxs)(rt,{children:[(0,C.jsx)(it,{children:b(x||p?`file_name`:`folder_3`)}),(0,C.jsx)(ot,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),un())},placeholder:vn?b(`count_items_selected`,{count:N.size}):void 0,spellCheck:!1,value:Dt}),vn&&(0,C.jsx)(at,{children:b(`count_items_selected`,{count:N.size})}),x&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(it,{children:b(`files_of_type`)}),(0,C.jsx)(me,{onChange:e=>gt(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:mt(e)})),{value:`all`,label:`${b(`all_files`)} (*.*)`}]:[...w.length>0?[{value:`supported`,label:`${b(`supported_files`)} (${w.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${b(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,C.jsxs)(st,{children:[(0,C.jsx)(ct,{onClick:y,type:`button`,children:b(`cancel`)}),(0,C.jsxs)(ct,{$primary:!0,disabled:vt||bt!==null||(p?$.length===0:N.size===0&&$.length===0&&!an),onClick:un,type:`button`,children:[(0,C.jsx)(Ae,{size:12}),p?b(`save_as`):vn?b(`select_count_files`,{count:N.size}):b(cn?`select_this_folder`:`select_this_file`)]})]}),U!==null&&(0,C.jsx)(Te,{conflicts:[{source:U.path,destination:U.path,name:g(U.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:U.size,targetModified:U.modified,targetCreated:U.created,samePath:!1,suggestedName:qe(U.path)}],defaultAction:q?.conflictDefaultAction??l().conflictDefaultAction,move:!1,onResolve:e=>{let t=U.path;Ot(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ge(X,e);Be([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=M?.entries.find(e=>f(e.fullPath)===f(t));Ot({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:q?.conflictRememberChoice??l().conflictRememberChoice,subtitle:b(`an_entry_with_that_name_already_exists`),title:b(`overwrite`)}),B&&(0,C.jsx)(Ne,{items:B.direction===`back`?[...I].reverse().map((e,t)=>({label:ke(e),icon:(0,C.jsx)(he,{location:e}),tooltip:e,onSelect:()=>{V(null),Jt(`back`,I.length-1-t)}})):R.map((e,t)=>({label:ke(e),icon:(0,C.jsx)(he,{location:e}),tooltip:e,onSelect:()=>{V(null),Jt(`forward`,t)}})),onClose:()=>V(null),x:B.x,y:B.y})]}),xn=(0,C.jsxs)(Ye,{$inline:o,role:`dialog`,"aria-modal":!o,children:[!o&&(0,C.jsxs)(Xe,{children:[(0,C.jsxs)(Ze,{children:[(0,C.jsx)(v,{size:16}),b(p?`save_as`:x?`choose_a_file`:`choose_a_folder`)]}),(0,C.jsx)(Qe,{onClick:y,title:b(`cancel`),type:`button`,children:(0,C.jsx)(Ie,{size:12})})]}),(0,C.jsxs)($e,{children:[(0,C.jsx)(be,{activeKind:W===`overview`?`home`:W===`gallery`?`gallery`:`files`,currentPath:X,drives:Ct,hiddenPanels:[`share`],hiddenViews:x?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:F.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>J(e),onOpenView:e=>{e===`home`?(P(new Set),H(x?``:g(X)),kt(`overview`)):e===`gallery`&&x&&(P(new Set),H(``),kt(`gallery`))},places:F,recent:Tt,recentLimit:10}),(0,C.jsx)(et,{children:W===`overview`?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Ue,{drives:Ct,theme:pe,historyVersion:0,homePath:F.find(e=>e.kind===`home`)?.path??``,onOpen:e=>J(e),onPick:x?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:dn,places:F,readOnly:!0,recent:Tt,recentLimit:10,visibilityVersion:0}),bn(H)]}):W===`gallery`?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(He,{onPick:e=>k([e]),onSelectionChange:dn,showCheckboxes:q?.showCheckboxes??l().showCheckboxes,view:{...ce(),columns:[]}}),bn(H)]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(tt,{children:[(0,C.jsx)(T,{disabled:I.length===0,onClick:qt,onContextMenu:e=>{if(I.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`back`})},title:b(`back`),type:`button`,children:(0,C.jsx)(Fe,{})}),(0,C.jsx)(T,{disabled:R.length===0,onClick:Y,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`forward`})},title:b(`forward`),type:`button`,children:(0,C.jsx)(Se,{})}),(0,C.jsx)(T,{disabled:!Yt,onClick:()=>Yt&&J(Yt),title:b(`up_one_level`),type:`button`,children:(0,C.jsx)(Ee,{})}),(0,C.jsx)(Oe,{onNavigate:J,path:X}),(0,C.jsx)(T,{onClick:e=>zt({x:e.clientX,y:e.clientY}),title:b(`new_folder_or_file`),type:`button`,children:(0,C.jsx)(ve,{})}),(0,C.jsx)(T,{onClick:_n,title:b(`search`),type:`button`,children:(0,C.jsx)(_e,{})}),Me.available&&(0,C.jsx)(T,{onClick:e=>Me.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,C.jsx)(ge,{})})]}),G.open&&(0,C.jsx)(Pe,{current:en,focusToken:Mt,matchCase:G.matchCase,mode:G.mode,onClose:()=>{K(e=>({...e,open:!1,query:``})),Ft(0)},onMatchCase:()=>K(e=>({...e,matchCase:!e.matchCase})),onMode:()=>K(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>yn(1),onPrevious:()=>yn(-1),onQuery:e=>K(t=>({...t,query:e})),onRegex:()=>K(e=>({...e,regex:!e.regex})),query:G.query,regex:G.regex,total:Z.length,onSelectMatches:()=>Lt(e=>e+1)}),(0,C.jsx)(_,{allowBackgroundMenu:!0,confirmDelete:q?.confirmDelete??l().confirmDelete,enableShortcuts:!0,error:bt,find:tn,selectMatchesToken:It,imageStripHeight:Gt,loading:vt,listing:Qt,onImageStripHeight:Kt,onOpen:mn,onOpenExternally:pn,onOpenFile:mn,onSelectEntry:fn,onRefresh:()=>jt(e=>e+1),onSelectionChange:dn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:q?.openOnSingleClick??l().openOnSingleClick,refreshToken:At,pendingRename:Bt,pendingRenameToken:Ht,showCheckboxes:q?.showCheckboxes??l().showCheckboxes,showDetails:!1,showImages:rn,singleSelect:!r,view:nn}),bn(hn)]})})]}),Rt&&(0,C.jsx)(we,{creationOnly:!0,directory:X,menu:{x:Rt.x,y:Rt.y,paths:[],background:!0},onClose:()=>zt(null),onCreateFile:x?e=>void gn(e):void 0,onCreateFolder:()=>void gn(null),shortcuts:ye()})]});return o?xn:(0,We.createPortal)((0,C.jsx)(Je,{onPointerDown:e=>{e.target===e.currentTarget&&y()},children:xn}),document.body)}function Ge(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Ke(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function qe(e){let t=g(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Je=e.div`
    position: fixed;
    inset: 0;
    z-index: 3100;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    ${c}
`,Ye=e.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:Me}
    ${({$inline:e})=>e?``:ue}
`,Xe=e.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,Ze=e.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,Qe=e.button`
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
`,$e=e.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,et=e.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,tt=e.header`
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
`,nt=e.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,rt=e.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,it=e.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,at=e.span`
    grid-column: 1 / -1;
    color: var(--text-muted);
    font-size: 11px;
`,ot=e.input`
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
`,st=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 7px;
`,ct=e.button`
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
`;function E(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function lt({mode:e,save:t=!1,multiple:r,extensions:te,types:ne,typeIndex:re=0,initial:ie,initialName:oe=``,defaultExtension:ce=``,lastExtension:le=``}){let c=i(),ue=o(),[l,de]=(0,S.useState)(null),u=a(p(l?.themeMode)),[d,f]=(0,S.useState)({}),[fe,g]=(0,S.useState)(null),[me,he]=(0,S.useState)(null),[_,ge]=(0,S.useState)(null),_e=(0,S.useRef)(0);(0,S.useEffect)(()=>{n.send({type:`app.ready`})},[]),(0,S.useEffect)(()=>(s(e=>new Promise(t=>{ge({id:++_e.current,prompt:e,resolve:t})})),()=>s(null)),[]),(0,S.useEffect)(()=>{ae().then(de,()=>void 0)},[]),(0,S.useEffect)(()=>{h(l?.accentColor,l?.secondaryColor,u)},[l?.accentColor,l?.secondaryColor,u]),(0,S.useEffect)(()=>{m(l?.timeFormat,l?.timeFormatPattern),pe(l?.relativeTime,l?.relativeTimeWindowMinutes)},[l?.timeFormat,l?.timeFormatPattern,l?.relativeTime,l?.relativeTimeWindowMinutes]);let v=l?.defaultView??se(),ve={mode:d.mode??v.mode,iconSize:d.iconSize??v.iconSize,gridSize:d.gridSize??v.gridSize,sort:`name`,sortDescending:!1,columns:fe??v.columns??[`type`,`size`,`modified`]},ye=e=>f(t=>({...t,...e}));return(0,C.jsxs)(D,{children:[(0,C.jsxs)(ut,{children:[(0,C.jsx)(dt,{children:(0,C.jsx)(y,{size:17})}),(0,C.jsx)(O,{...ue,children:c(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,C.jsx)(x,{onChange:ye,onColumns:g,onShowImages:he,showImages:me??v.showImages,view:ve}),(0,C.jsx)(ft,{children:(0,C.jsx)(k,{onClick:()=>n.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:c(`cancel`),type:`button`,children:(0,C.jsx)(Ie,{size:12})})})]}),(0,C.jsx)(pt,{children:(0,C.jsx)(w,{extensions:te,types:E(ne),typeIndex:re,initial:ie,initialName:oe,defaultExtension:ce,lastExtension:le,inline:!0,mode:e,multiple:r,onCancel:()=>n.send({type:`pick.cancel`}),onSelect:(e,t,r)=>n.send({type:`pick.submit`,payload:{paths:e,type:t,extension:r}}),save:t,showImages:me??v.showImages,fileView:ve,theme:u})}),_&&(0,C.jsx)(b,{action:_.prompt.action,delaySeconds:_.prompt.delaySeconds,hits:_.prompt.hits,onCancel:()=>{_.resolve(!1),ge(null)},onConfirm:()=>{_.resolve(!0),ge(null)},permanent:_.prompt.permanent},_.id),(0,C.jsx)(ke,{}),(0,C.jsx)(xe,{}),(0,C.jsx)(ee,{})]})}var D=e.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,ut=e.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,dt=e.span`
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
`,ft=e.div`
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
`,pt=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{lt as PickerWindow};