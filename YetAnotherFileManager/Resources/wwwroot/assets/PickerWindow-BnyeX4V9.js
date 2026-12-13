import{A as e,C as t,E as n,P as r,S as ee,g as te,j as ne,m as i,y as a}from"./dist-CYaT4qoF.js";import{A as re,Ct as o,E as ie,N as ae,Q as oe,f as se,g as ce,h as le,j as ue,n as de,o as fe,q as s,st as pe,w as c}from"./ConfirmDialog-C2qsyCJa.js";import{C as l,S as u,a as d,c as f,k as me,r as p,s as he,u as m}from"./theme-DZeTjFF1.js";import{At as ge,C as _e,Cn as h,E as g,Gt as ve,Mt as _,On as ye,Ot as v,Pt as be,Rt as xe,St as Se,Tn as Ce,Wn as we,bt as Te,c as Ee,d as y,dn as De,f as Oe,h as ke,jt as Ae,k as je,l as Me,ln as Ne,m as Pe,o as b,tn as Fe,u as Ie,w as Le,xt as Re,yt as ze}from"./main-DfUnwqdH.js";import{h as Be,l as Ve,m as He}from"./operations-B-4rCy1b.js";import{t as Ue}from"./GalleryView-hBrNYNIT.js";import{t as We}from"./OverviewView-BxkYGplM.js";var x=r(ne(),1),Ge=me();function Ke(e,t){let n=new Map(t.map(e=>[u(e.path),e]));return t.every(t=>e.some(e=>u(e.fullPath)===u(t.path)))?e.map(e=>{let t=n.get(u(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var S=t();function C({initial:e=``,mode:t=`folder`,multiple:r=!1,extensions:te,types:ne,typeIndex:i=0,inline:a=!1,places:o,fileView:de,showImages:fe,save:d=!1,initialName:f=``,defaultExtension:me=``,lastExtension:p=``,theme:he,onCancel:v,onSelect:Se}){let y=ee(),ke=Le(),Pe=je(`picker`),b=t===`file`,C=te??[],T=ne??[],dt=me.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[E,ft]=(0,x.useState)(()=>{if(T.length===0)return C.length===0?`all`:`supported`;let e=e=>e.length===0?-1:T.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(i>=2&&i<=T.length)return i-1;let t=e(dt);if(t>=0)return t;let n=f.lastIndexOf(`.`),r=n>0?e([f.slice(n).toLowerCase()]):-1;if(r>=0)return r;let ee=e(p.length>0?[p.startsWith(`.`)?p.toLowerCase():`.${p}`.toLowerCase()]:[]);return ee>=0?ee:i>=1&&i<=T.length?i-1:0}),pt=typeof E==`number`?T[E]??null:null,D=typeof E==`number`?pt?.extensions??[]:E===`supported`?C:[],mt=typeof E==`number`?E+1:0,O=(e,t=mt)=>Se(e,t,D[0]??``),ht=e=>T.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),gt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},_t=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ht(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},vt=e=>{ft(e),H(t=>_t(t,typeof e==`number`?T[e]??null:null))},[k,A]=(0,x.useState)(e),[j,M]=(0,x.useState)(null),[yt,bt]=(0,x.useState)(!0),[xt,St]=(0,x.useState)(null),[N,P]=(0,x.useState)(()=>new Set),[F,Ct]=(0,x.useState)(o??[]),[wt,Tt]=(0,x.useState)([]),[Et,Dt]=(0,x.useState)([]),[I,L]=(0,x.useState)([]),[R,z]=(0,x.useState)([]),[B,V]=(0,x.useState)(null),[Ot,H]=(0,x.useState)(()=>{let e=D[0]??``,t=f.lastIndexOf(`.`);return e.length===0||t<=0?f:ht(f.slice(t).toLowerCase())?f.slice(0,t)+e:f}),[U,kt]=(0,x.useState)(null),[W,At]=(0,x.useState)(`files`),[jt,Mt]=(0,x.useState)(0),[G,K]=(0,x.useState)(h),[Nt,Pt]=(0,x.useState)(0),[Ft,q]=(0,x.useState)(0),[It,Lt]=(0,x.useState)(0),[Rt,zt]=(0,x.useState)(null),[Bt,Vt]=(0,x.useState)(null),[Ht,Ut]=(0,x.useState)(0),[J,Wt]=(0,x.useState)(null),[Gt,Kt]=(0,x.useState)(()=>ce().imageStripHeight);(0,x.useEffect)(()=>{oe().then(Wt,()=>Wt(null))},[]),(0,x.useEffect)(()=>{o?Ct(o):re().then(Ct,()=>Ct([]))},[o]),(0,x.useEffect)(()=>{ie().then(Tt,()=>Tt([])),ue().then(Dt,()=>Dt([]))},[]),(0,x.useEffect)(()=>{let e=!0;return bt(!0),St(null),P(new Set),d||H(b?``:m(k)),c(k||void 0,!0).then(t=>{e&&(M(t),A(t.path),d||H(b?``:m(t.path)),bt(!1))},t=>{e&&(St(t instanceof Error?t.message:String(t)),bt(!1))}),()=>{e=!1}},[k,jt,b]),(0,x.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),K(e=>({...e,open:!0})),Pt(e=>e+1);return}if(e.key===`Escape`){G.open?(K(e=>({...e,open:!1,query:``})),q(0)):v();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),qt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Jt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),K(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Pt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||pn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,x.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),qt()):(e.button===4||e.button===9)&&(e.preventDefault(),Jt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&u(t)!==u(k)&&(L(e=>[...e,k]),z([]),At(`files`),A(t))},qt=()=>{let e=I.at(-1);e!==void 0&&(L(e=>e.slice(0,-1)),z(e=>[k,...e]),A(e))},Jt=()=>{let e=R[0];e!==void 0&&(z(e=>e.slice(1)),L(e=>[...e,k]),A(e))},Yt=(e,t)=>{if(e===`back`){let e=I[t];if(e===void 0)return;L(I.slice(0,t)),z([...I.slice(t+1),k,...R]),A(e);return}let n=R[t];n!==void 0&&(L([...I,k,...R.slice(0,t)]),z(R.slice(t+1)),A(n))};(0,x.useEffect)(()=>{if(n.available)return we(`picker.navigation`,e=>{switch(e?.direction){case`back`:qt();break;case`forward`:Jt()}})});let X=j?.path??k,Xt=j?.parent??(k?l(k):null),Zt=(0,x.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,x.useEffect)(()=>{n.available&&X&&n.send({type:`fs.watch`,payload:{paths:[X],owner:Zt}})},[X,Zt]),(0,x.useEffect)(()=>{if(n.available)return()=>n.send({type:`fs.watch`,payload:{paths:[],owner:Zt}})},[Zt]),(0,x.useEffect)(()=>{if(!n.available||!X)return;let e=X;return we(`fs.measure`,t=>{typeof t?.path==`string`&&u(t.path)===u(e)&&pe(e).then(({sizes:t,counts:n})=>{M(r=>r&&u(r.path)===u(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let Qt=(0,x.useRef)(j);Qt.current=j;let $t=e=>{let t=Qt.current?.entries;return!t||!Ke(t,e)?!1:(M(t=>{let n=t?Ke(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,x.useEffect)(()=>{if(n.available&&X)return we(`fs.changed`,e=>{typeof e?.path==`string`&&u(e.path)===u(X)&&(e.entries&&e.entries.length>0&&$t(e.entries)||c(X,!0,!1,0,void 0,void 0,!0).then(e=>{M(e);let t=new Set(e.entries.map(e=>e.fullPath));P(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let en=(j?.entries??[]).filter(e=>e.isDirectory||b&&(D.length===0||D.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),tn=j?{...j,entries:en}:null,nn=G.open&&G.query.length>0,Z=(0,x.useMemo)(()=>nn?en.filter(e=>Ce(e.name,G)).map(e=>e.fullPath):[],[nn,en,G]);(0,x.useEffect)(()=>{q(0)},[G.query,G.matchCase,G.regex,j?.path]);let rn=Z.length===0?-1:Math.min(Ft,Z.length-1),an=(0,x.useMemo)(()=>({...G,currentPath:rn>=0?Z[rn]:null}),[G,rn,Z]),Q=J?.defaultView??ce(),on=de??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},sn=(fe??Q.showImages)&&on.mode===`list`,cn=!b||D.length===0,ln=N.size===1?[...N][0]:null,un=ln!==null&&(j?.entries.find(e=>e.fullPath===ln)?.isDirectory??!1),dn=!d&&cn&&(un||N.size===0&&Ot.trim().length===0),$=Ot.trim(),fn=$.length>0?Je($)?$:qe(X,$):null,pn=()=>{if(yt||xt)return;if(d){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){se(y(`the_file_name_is_not_valid`));return}let t=D[0]??dt[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Je(e)?e+n:qe(X,e+n);Ve([r]).then(e=>{if(!e[0]?.exists){O([r]);return}let t=j?.entries.find(e=>u(e.fullPath)===u(r));kt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>O([r]));return}let e=r?[...N]:[...N].slice(0,1);e.length>0?O(e):fn!==null&&$!==m(X)?O([fn]):cn&&X&&Se([X])},mn=(0,x.useCallback)(e=>{P(new Set(e));let t=e.length===1&&(l(e[0])!==X||j?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(d&&t)?H(m(e[0])):d||H(e.length===0&&!b?m(X):``)},[X,b,j,d]),hn=e=>{e.length!==0&&(d?H(m(e[0])):O(e))},gn=e=>{j?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):ae(e)},_n=e=>{j?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):d?H(m(e)):b&&O([e])},vn=e=>H(e),yn=async e=>{let t=Rt;if(zt(null),!t||!X)return;let n=e===null?await Be(X):await He(X,e);n.ok&&n.path!==null&&(K(e=>({...e,open:!1,query:``})),e!==null&&ft(`all`),Mt(e=>e+1),window.setTimeout(()=>{Vt(n.path),Ut(e=>e+1)},120))},bn=()=>{K(e=>({...e,open:!0})),Pt(e=>e+1)},xn=!d&&r&&N.size>1,Sn=e=>{q(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Cn=e=>(0,S.jsxs)(it,{children:[(0,S.jsxs)(at,{children:[(0,S.jsx)(ot,{children:y(b||d?`file_name`:`folder_3`)}),(0,S.jsx)(ct,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),pn())},placeholder:xn?y(`count_items_selected`,{count:N.size}):void 0,spellCheck:!1,value:Ot}),xn&&(0,S.jsx)(st,{children:y(`count_items_selected`,{count:N.size})}),b&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(ot,{children:y(`files_of_type`)}),(0,S.jsx)(ze,{onChange:e=>vt(e===`all`||e===`supported`?e:Number(e)),options:T.length>0?[...T.map((e,t)=>({value:String(t),label:gt(e)})),{value:`all`,label:`${y(`all_files`)} (*.*)`}]:[...C.length>0?[{value:`supported`,label:`${y(`supported_files`)} (${C.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${y(`all_files`)} (*.*)`}],value:String(E)})]})]}),(0,S.jsxs)(lt,{children:[(0,S.jsx)(ut,{onClick:v,type:`button`,children:y(`cancel`)}),(0,S.jsxs)(ut,{$primary:!0,disabled:yt||xt!==null||(d?$.length===0:N.size===0&&$.length===0&&!cn),onClick:pn,type:`button`,children:[(0,S.jsx)(be,{size:12}),d?y(`save_as`):xn?y(`select_count_files`,{count:N.size}):y(dn?`select_this_folder`:`select_this_file`)]})]}),U!==null&&(0,S.jsx)(Oe,{conflicts:[{source:U.path,destination:U.path,name:m(U.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:U.size,targetModified:U.modified,targetCreated:U.created,samePath:!1,suggestedName:Ye(U.path)}],defaultAction:J?.conflictDefaultAction??s().conflictDefaultAction,move:!1,onResolve:e=>{let t=U.path;kt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=qe(X,e);Ve([t]).then(e=>{if(!e[0]?.exists){O([t]);return}let n=j?.entries.find(e=>u(e.fullPath)===u(t));kt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>O([t]))}else O([t])}},remember:J?.conflictRememberChoice??s().conflictRememberChoice,subtitle:y(`an_entry_with_that_name_already_exists`),title:y(`overwrite`)}),B&&(0,S.jsx)(Re,{items:B.direction===`back`?[...I].reverse().map((e,t)=>({label:ke(e),icon:(0,S.jsx)(_e,{location:e}),tooltip:e,onSelect:()=>{V(null),Yt(`back`,I.length-1-t)}})):R.map((e,t)=>({label:ke(e),icon:(0,S.jsx)(_e,{location:e}),tooltip:e,onSelect:()=>{V(null),Yt(`forward`,t)}})),onClose:()=>V(null),x:B.x,y:B.y})]}),wn=(0,S.jsxs)(Ze,{$inline:a,role:`dialog`,"aria-modal":!a,children:[!a&&(0,S.jsxs)(Qe,{children:[(0,S.jsxs)($e,{children:[(0,S.jsx)(ve,{size:16}),y(d?`save_as`:b?`choose_a_file`:`choose_a_folder`)]}),(0,S.jsx)(et,{onClick:v,title:y(`cancel`),type:`button`,children:(0,S.jsx)(xe,{size:12})})]}),(0,S.jsxs)(tt,{children:[(0,S.jsx)(Ee,{activeKind:W===`overview`?`home`:W===`gallery`?`gallery`:`files`,currentPath:X,drives:wt,hiddenPanels:[`share`],hiddenViews:b?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:F.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(P(new Set),H(b?``:m(X)),At(`overview`)):e===`gallery`&&b&&(P(new Set),H(``),At(`gallery`))},places:F,recent:Et,recentLimit:10}),(0,S.jsx)(nt,{children:W===`overview`?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(We,{drives:wt,theme:he,historyVersion:0,homePath:F.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:b?e=>O([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:mn,places:F,readOnly:!0,recent:Et,recentLimit:10,visibilityVersion:0}),Cn(H)]}):W===`gallery`?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Ue,{onPick:e=>O([e]),onSelectionChange:mn,showCheckboxes:J?.showCheckboxes??s().showCheckboxes,view:{...le(),columns:[]}}),Cn(H)]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(rt,{children:[(0,S.jsx)(w,{disabled:I.length===0,onClick:qt,onContextMenu:e=>{if(I.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`back`})},title:y(`back`),type:`button`,children:(0,S.jsx)(ge,{})}),(0,S.jsx)(w,{disabled:R.length===0,onClick:Jt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`forward`})},title:y(`forward`),type:`button`,children:(0,S.jsx)(Ae,{})}),(0,S.jsx)(w,{disabled:!Xt,onClick:()=>Xt&&Y(Xt),title:y(`up_one_level`),type:`button`,children:(0,S.jsx)(_,{})}),(0,S.jsx)(Me,{onNavigate:Y,path:X}),(0,S.jsx)(w,{onClick:e=>zt({x:e.clientX,y:e.clientY}),title:y(`new_folder_or_file`),type:`button`,children:(0,S.jsx)(Ne,{})}),(0,S.jsx)(w,{onClick:bn,title:y(`search`),type:`button`,children:(0,S.jsx)(De,{})}),Pe.available&&(0,S.jsx)(w,{onClick:e=>Pe.open(e.clientX,e.clientY),title:y(`selection_menu`),type:`button`,children:(0,S.jsx)(Fe,{})})]}),G.open&&(0,S.jsx)(Ie,{current:rn,focusToken:Nt,matchCase:G.matchCase,mode:G.mode,onClose:()=>{K(e=>({...e,open:!1,query:``})),q(0)},onMatchCase:()=>K(e=>({...e,matchCase:!e.matchCase})),onMode:()=>K(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Sn(1),onPrevious:()=>Sn(-1),onQuery:e=>K(t=>({...t,query:e})),onRegex:()=>K(e=>({...e,regex:!e.regex})),query:G.query,regex:G.regex,total:Z.length,onSelectMatches:()=>Lt(e=>e+1)}),(0,S.jsx)(g,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??s().confirmDelete,enableShortcuts:!0,error:xt,find:an,selectMatchesToken:It,imageStripHeight:Gt,loading:yt,listing:tn,onImageStripHeight:Kt,onOpen:_n,onOpenExternally:gn,onOpenFile:_n,onSelectEntry:hn,onRefresh:()=>Mt(e=>e+1),onSelectionChange:mn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??s().openOnSingleClick,refreshToken:jt,pendingRename:Bt,pendingRenameToken:Ht,showCheckboxes:J?.showCheckboxes??s().showCheckboxes,showDetails:!1,showImages:sn,singleSelect:!r,view:on}),Cn(vn)]})})]}),Rt&&(0,S.jsx)(Te,{creationOnly:!0,directory:X,menu:{x:Rt.x,y:Rt.y,paths:[],background:!0},onClose:()=>zt(null),onCreateFile:b?e=>void yn(e):void 0,onCreateFolder:()=>void yn(null),shortcuts:ye()})]});return a?wn:(0,Ge.createPortal)((0,S.jsx)(Xe,{onPointerDown:e=>{e.target===e.currentTarget&&v()},children:wn}),document.body)}function qe(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Je(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Ye(e){let t=m(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Xe=e.div`
    position: fixed;
    inset: 0;
    z-index: 3100;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    ${de}
`,Ze=e.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:Se}
    ${({$inline:e})=>e?``:fe}
`,Qe=e.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,$e=e.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,et=e.button`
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
`,tt=e.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,nt=e.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,rt=e.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,w=e.button`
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
`,it=e.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,at=e.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ot=e.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,st=e.span`
    grid-column: 1 / -1;
    color: var(--text-muted);
    font-size: 11px;
`,ct=e.input`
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
`,lt=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 7px;
`,ut=e.button`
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
`;function T(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function dt({mode:e,save:t=!1,multiple:r,extensions:ne,types:re,typeIndex:ie=0,initial:ae,initialName:se=``,defaultExtension:le=``,lastExtension:ue=``}){let de=ee(),fe=a(),[s,pe]=(0,x.useState)(null),c=i(d(s?.themeMode)),[l,u]=(0,x.useState)({}),[me,m]=(0,x.useState)(null),[ge,_e]=(0,x.useState)(null),[h,g]=(0,x.useState)(null),ve=(0,x.useRef)(0);(0,x.useEffect)(()=>{n.send({type:`app.ready`})},[]),(0,x.useEffect)(()=>(o(e=>new Promise(t=>{g({id:++ve.current,prompt:e,resolve:t})})),()=>o(null)),[]),(0,x.useEffect)(()=>{oe().then(pe,()=>void 0)},[]),(0,x.useEffect)(()=>{p(s?.accentColor,s?.secondaryColor,c)},[s?.accentColor,s?.secondaryColor,c]),(0,x.useEffect)(()=>{f(s?.timeFormat,s?.timeFormatPattern),he(s?.relativeTime,s?.relativeTimeWindowMinutes)},[s?.timeFormat,s?.timeFormatPattern,s?.relativeTime,s?.relativeTimeWindowMinutes]);let _=s?.defaultView??ce(),ye={mode:l.mode??_.mode,iconSize:l.iconSize??_.iconSize,gridSize:l.gridSize??_.gridSize,sort:`name`,sortDescending:!1,columns:me??_.columns??[`type`,`size`,`modified`]},be=e=>u(t=>({...t,...e}));return(0,S.jsxs)(E,{children:[(0,S.jsxs)(ft,{children:[(0,S.jsx)(pt,{children:(0,S.jsx)(v,{size:17})}),(0,S.jsx)(D,{...fe,children:de(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,S.jsx)(b,{onChange:be,onColumns:m,onShowImages:_e,showImages:ge??_.showImages,view:ye}),(0,S.jsx)(mt,{children:(0,S.jsx)(O,{onClick:()=>n.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:de(`cancel`),type:`button`,children:(0,S.jsx)(xe,{size:12})})})]}),(0,S.jsx)(ht,{children:(0,S.jsx)(C,{extensions:ne,types:T(re),typeIndex:ie,initial:ae,initialName:se,defaultExtension:le,lastExtension:ue,inline:!0,mode:e,multiple:r,onCancel:()=>n.send({type:`pick.cancel`}),onSelect:(e,t,r)=>n.send({type:`pick.submit`,payload:{paths:e,type:t,extension:r}}),save:t,showImages:ge??_.showImages,fileView:ye,theme:c})}),h&&(0,S.jsx)(ke,{action:h.prompt.action,delaySeconds:h.prompt.delaySeconds,hits:h.prompt.hits,onCancel:()=>{h.resolve(!1),g(null)},onConfirm:()=>{h.resolve(!0),g(null)},permanent:h.prompt.permanent},h.id),(0,S.jsx)(Pe,{}),(0,S.jsx)(y,{}),(0,S.jsx)(te,{})]})}var E=e.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,ft=e.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,pt=e.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,D=e.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mt=e.div`
    display: flex;
    flex-shrink: 0;
`,O=e.button`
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
`,ht=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{dt as PickerWindow};