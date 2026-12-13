import{A as e,C as t,E as n,P as r,S as i,g as ee,j as te,m as a,y as o}from"./dist-CYaT4qoF.js";import{B as s,C as ne,E as re,G as ie,_ as ae,a as oe,c as se,et as ce,gt as c,l as le,w as ue,y as l}from"./ConfirmDialog-DPGhk1eR.js";import{C as de,S as u,a as fe,c as pe,k as d,r as f,s as me,u as p}from"./theme-DZeTjFF1.js";import{$t as m,C as he,E as ge,Lt as _e,Mt as h,Pt as ve,bt as ye,c as g,d as _,f as be,h as xe,k as Se,l as Ce,m as v,o as we,u as Te,w as Ee,xt as De,yt as Oe}from"./main-Cwohy3vv.js";import{h as ke,l as Ae,m as je}from"./operations-D0i31aCZ.js";import{C as Me,W as Ne,_ as Pe,g as Fe,h as Ie,j as Le,o as y,ot as Re,p as ze,r as Be,u as b,vt as Ve,xt as He}from"./panel-B7GEJYAG.js";import{t as Ue}from"./GalleryView-CZN8ky5g.js";import{t as We}from"./OverviewView-bcoyBk2y.js";var x=r(te(),1),Ge=d();function Ke(e,t){let n=new Map(t.map(e=>[u(e.path),e]));return t.every(t=>e.some(e=>u(e.fullPath)===u(t.path)))?e.map(e=>{let t=n.get(u(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var S=t();function C({initial:e=``,mode:t=`folder`,multiple:r=!1,extensions:ee,types:te,typeIndex:a=0,inline:o=!1,places:c,fileView:fe,showImages:pe,save:d=!1,initialName:f=``,defaultExtension:me=``,lastExtension:_=``,theme:xe,onCancel:v,onSelect:we}){let y=i(),ze=Ee(),Be=Se(`picker`),b=t===`file`,C=ee??[],T=te??[],dt=me.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[E,ft]=(0,x.useState)(()=>{if(T.length===0)return C.length===0?`all`:`supported`;let e=e=>e.length===0?-1:T.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(a>=2&&a<=T.length)return a-1;let t=e(dt);if(t>=0)return t;let n=f.lastIndexOf(`.`),r=n>0?e([f.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:a>=1&&a<=T.length?a-1:0}),pt=typeof E==`number`?T[E]??null:null,D=typeof E==`number`?pt?.extensions??[]:E===`supported`?C:[],mt=typeof E==`number`?E+1:0,O=(e,t=mt)=>we(e,t,D[0]??``),ht=e=>T.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),gt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},_t=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ht(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},vt=e=>{ft(e),V(t=>_t(t,typeof e==`number`?T[e]??null:null))},[k,A]=(0,x.useState)(e),[j,M]=(0,x.useState)(null),[yt,bt]=(0,x.useState)(!0),[xt,St]=(0,x.useState)(null),[N,P]=(0,x.useState)(()=>new Set),[Ct,wt]=(0,x.useState)(c??[]),[Tt,Et]=(0,x.useState)([]),[Dt,Ot]=(0,x.useState)([]),[F,I]=(0,x.useState)([]),[L,R]=(0,x.useState)([]),[z,B]=(0,x.useState)(null),[kt,V]=(0,x.useState)(()=>{let e=D[0]??``,t=f.lastIndexOf(`.`);return e.length===0||t<=0?f:ht(f.slice(t).toLowerCase())?f.slice(0,t)+e:f}),[H,At]=(0,x.useState)(null),[U,jt]=(0,x.useState)(`files`),[Mt,Nt]=(0,x.useState)(0),[W,G]=(0,x.useState)(h),[Pt,Ft]=(0,x.useState)(0),[It,K]=(0,x.useState)(0),[Lt,Rt]=(0,x.useState)(0),[q,zt]=(0,x.useState)(null),[Bt,Vt]=(0,x.useState)(null),[Ht,Ut]=(0,x.useState)(0),[J,Wt]=(0,x.useState)(null),[Gt,Kt]=(0,x.useState)(()=>le().imageStripHeight);(0,x.useEffect)(()=>{ie().then(Wt,()=>Wt(null))},[]),(0,x.useEffect)(()=>{c?wt(c):ne().then(wt,()=>wt([]))},[c]),(0,x.useEffect)(()=>{l().then(Et,()=>Et([])),ue().then(Ot,()=>Ot([]))},[]),(0,x.useEffect)(()=>{let e=!0;return bt(!0),St(null),P(new Set),d||V(b?``:p(k)),ae(k||void 0,!0).then(t=>{e&&(M(t),A(t.path),d||V(b?``:p(t.path)),bt(!1))},t=>{e&&(St(t instanceof Error?t.message:String(t)),bt(!1))}),()=>{e=!1}},[k,Mt,b]),(0,x.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),G(e=>({...e,open:!0})),Ft(e=>e+1);return}if(e.key===`Escape`){W.open?(G(e=>({...e,open:!1,query:``})),K(0)):v();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),qt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Jt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),G(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Ft(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||pn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,x.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),qt()):(e.button===4||e.button===9)&&(e.preventDefault(),Jt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&u(t)!==u(k)&&(I(e=>[...e,k]),R([]),jt(`files`),A(t))},qt=()=>{let e=F.at(-1);e!==void 0&&(I(e=>e.slice(0,-1)),R(e=>[k,...e]),A(e))},Jt=()=>{let e=L[0];e!==void 0&&(R(e=>e.slice(1)),I(e=>[...e,k]),A(e))},Yt=(e,t)=>{if(e===`back`){let e=F[t];if(e===void 0)return;I(F.slice(0,t)),R([...F.slice(t+1),k,...L]),A(e);return}let n=L[t];n!==void 0&&(I([...F,k,...L.slice(0,t)]),R(L.slice(t+1)),A(n))};(0,x.useEffect)(()=>{if(n.available)return m(`picker.navigation`,e=>{switch(e?.direction){case`back`:qt();break;case`forward`:Jt()}})});let X=j?.path??k,Xt=j?.parent??(k?de(k):null),Zt=(0,x.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,x.useEffect)(()=>{n.available&&X&&n.send({type:`fs.watch`,payload:{paths:[X],owner:Zt}})},[X,Zt]),(0,x.useEffect)(()=>{if(n.available)return()=>n.send({type:`fs.watch`,payload:{paths:[],owner:Zt}})},[Zt]),(0,x.useEffect)(()=>{if(!n.available||!X)return;let e=X;return m(`fs.measure`,t=>{typeof t?.path==`string`&&u(t.path)===u(e)&&ce(e).then(({sizes:t,counts:n})=>{M(r=>r&&u(r.path)===u(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let Qt=(0,x.useRef)(j);Qt.current=j;let $t=e=>{let t=Qt.current?.entries;return!t||!Ke(t,e)?!1:(M(t=>{let n=t?Ke(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,x.useEffect)(()=>{if(n.available&&X)return m(`fs.changed`,e=>{typeof e?.path==`string`&&u(e.path)===u(X)&&(e.entries&&e.entries.length>0&&$t(e.entries)||ae(X,!0,!1,0,void 0,void 0,!0).then(e=>{M(e);let t=new Set(e.entries.map(e=>e.fullPath));P(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let en=(j?.entries??[]).filter(e=>e.isDirectory||b&&(D.length===0||D.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),tn=j?{...j,entries:en}:null,nn=W.open&&W.query.length>0,Z=(0,x.useMemo)(()=>nn?en.filter(e=>ve(e.name,W)).map(e=>e.fullPath):[],[nn,en,W]);(0,x.useEffect)(()=>{K(0)},[W.query,W.matchCase,W.regex,j?.path]);let rn=Z.length===0?-1:Math.min(It,Z.length-1),an=(0,x.useMemo)(()=>({...W,currentPath:rn>=0?Z[rn]:null}),[W,rn,Z]),Q=J?.defaultView??le(),on=fe??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},sn=(pe??Q.showImages)&&on.mode===`list`,cn=!b||D.length===0,ln=N.size===1?[...N][0]:null,un=ln!==null&&(j?.entries.find(e=>e.fullPath===ln)?.isDirectory??!1),dn=!d&&cn&&(un||N.size===0&&kt.trim().length===0),$=kt.trim(),fn=$.length>0?Je($)?$:qe(X,$):null,pn=()=>{if(yt||xt)return;if(d){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){oe(y(`the_file_name_is_not_valid`));return}let t=D[0]??dt[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Je(e)?e+n:qe(X,e+n);Ae([r]).then(e=>{if(!e[0]?.exists){O([r]);return}let t=j?.entries.find(e=>u(e.fullPath)===u(r));At({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>O([r]));return}let e=r?[...N]:[...N].slice(0,1);e.length>0?O(e):fn!==null&&$!==p(X)?O([fn]):cn&&X&&we([X])},mn=(0,x.useCallback)(e=>{P(new Set(e));let t=e.length===1&&(de(e[0])!==X||j?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(d&&t)?V(p(e[0])):d||V(e.length===0&&!b?p(X):``)},[X,b,j,d]),hn=e=>{e.length!==0&&(d?V(p(e[0])):O(e))},gn=e=>{j?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):re(e)},_n=e=>{j?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):d?V(p(e)):b&&O([e])},vn=e=>V(e),yn=async e=>{let t=q;if(zt(null),!t||!X)return;let n=e===null?await ke(X):await je(X,e);n.ok&&n.path!==null&&(G(e=>({...e,open:!1,query:``})),e!==null&&ft(`all`),Nt(e=>e+1),window.setTimeout(()=>{Vt(n.path),Ut(e=>e+1)},120))},bn=()=>{G(e=>({...e,open:!0})),Ft(e=>e+1)},xn=!d&&r&&N.size>1,Sn=e=>{K(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Cn=e=>(0,S.jsxs)(it,{children:[(0,S.jsxs)(at,{children:[(0,S.jsx)(ot,{children:y(b||d?`file_name`:`folder_3`)}),(0,S.jsx)(ct,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),pn())},placeholder:xn?y(`count_items_selected`,{count:N.size}):void 0,spellCheck:!1,value:kt}),xn&&(0,S.jsx)(st,{children:y(`count_items_selected`,{count:N.size})}),b&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(ot,{children:y(`files_of_type`)}),(0,S.jsx)(Oe,{onChange:e=>vt(e===`all`||e===`supported`?e:Number(e)),options:T.length>0?[...T.map((e,t)=>({value:String(t),label:gt(e)})),{value:`all`,label:`${y(`all_files`)} (*.*)`}]:[...C.length>0?[{value:`supported`,label:`${y(`supported_files`)} (${C.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${y(`all_files`)} (*.*)`}],value:String(E)})]})]}),(0,S.jsxs)(lt,{children:[(0,S.jsx)(ut,{onClick:v,type:`button`,children:y(`cancel`)}),(0,S.jsxs)(ut,{$primary:!0,disabled:yt||xt!==null||(d?$.length===0:N.size===0&&$.length===0&&!cn),onClick:pn,type:`button`,children:[(0,S.jsx)(Me,{size:12}),d?y(`save_as`):xn?y(`select_count_files`,{count:N.size}):y(dn?`select_this_folder`:`select_this_file`)]})]}),H!==null&&(0,S.jsx)(be,{conflicts:[{source:H.path,destination:H.path,name:p(H.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:H.size,targetModified:H.modified,targetCreated:H.created,samePath:!1,suggestedName:Ye(H.path)}],defaultAction:J?.conflictDefaultAction??s().conflictDefaultAction,move:!1,onResolve:e=>{let t=H.path;At(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=qe(X,e);Ae([t]).then(e=>{if(!e[0]?.exists){O([t]);return}let n=j?.entries.find(e=>u(e.fullPath)===u(t));At({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>O([t]))}else O([t])}},remember:J?.conflictRememberChoice??s().conflictRememberChoice,subtitle:y(`an_entry_with_that_name_already_exists`),title:y(`overwrite`)}),z&&(0,S.jsx)(De,{items:z.direction===`back`?[...F].reverse().map((e,t)=>({label:ze(e),icon:(0,S.jsx)(he,{location:e}),tooltip:e,onSelect:()=>{B(null),Yt(`back`,F.length-1-t)}})):L.map((e,t)=>({label:ze(e),icon:(0,S.jsx)(he,{location:e}),tooltip:e,onSelect:()=>{B(null),Yt(`forward`,t)}})),onClose:()=>B(null),x:z.x,y:z.y})]}),wn=(0,S.jsxs)(Ze,{$inline:o,role:`dialog`,"aria-modal":!o,children:[!o&&(0,S.jsxs)(Qe,{children:[(0,S.jsxs)($e,{children:[(0,S.jsx)(Ne,{size:16}),y(d?`save_as`:b?`choose_a_file`:`choose_a_folder`)]}),(0,S.jsx)(et,{onClick:v,title:y(`cancel`),type:`button`,children:(0,S.jsx)(Le,{size:12})})]}),(0,S.jsxs)(tt,{children:[(0,S.jsx)(g,{activeKind:U===`overview`?`home`:U===`gallery`?`gallery`:`files`,currentPath:X,drives:Tt,hiddenPanels:[`share`],hiddenViews:b?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:Ct.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(P(new Set),V(b?``:p(X)),jt(`overview`)):e===`gallery`&&b&&(P(new Set),V(``),jt(`gallery`))},places:Ct,recent:Dt,recentLimit:10}),(0,S.jsx)(nt,{children:U===`overview`?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(We,{drives:Tt,theme:xe,historyVersion:0,homePath:Ct.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:b?e=>O([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:mn,places:Ct,readOnly:!0,recent:Dt,recentLimit:10,visibilityVersion:0}),Cn(V)]}):U===`gallery`?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Ue,{onPick:e=>O([e]),onSelectionChange:mn,showCheckboxes:J?.showCheckboxes??s().showCheckboxes,view:{...se(),columns:[]}}),Cn(V)]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(rt,{children:[(0,S.jsx)(w,{disabled:F.length===0,onClick:qt,onContextMenu:e=>{if(F.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();B({x:t.left,y:t.bottom+4,direction:`back`})},title:y(`back`),type:`button`,children:(0,S.jsx)(Ie,{})}),(0,S.jsx)(w,{disabled:L.length===0,onClick:Jt,onContextMenu:e=>{if(L.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();B({x:t.left,y:t.bottom+4,direction:`forward`})},title:y(`forward`),type:`button`,children:(0,S.jsx)(Fe,{})}),(0,S.jsx)(w,{disabled:!Xt,onClick:()=>Xt&&Y(Xt),title:y(`up_one_level`),type:`button`,children:(0,S.jsx)(Pe,{})}),(0,S.jsx)(Ce,{onNavigate:Y,path:X}),(0,S.jsx)(w,{onClick:e=>zt({x:e.clientX,y:e.clientY}),title:y(`new_folder_or_file`),type:`button`,children:(0,S.jsx)(Ve,{})}),(0,S.jsx)(w,{onClick:bn,title:y(`search`),type:`button`,children:(0,S.jsx)(He,{})}),Be.available&&(0,S.jsx)(w,{onClick:e=>Be.open(e.clientX,e.clientY),title:y(`selection_menu`),type:`button`,children:(0,S.jsx)(Re,{})})]}),W.open&&(0,S.jsx)(Te,{current:rn,focusToken:Pt,matchCase:W.matchCase,mode:W.mode,onClose:()=>{G(e=>({...e,open:!1,query:``})),K(0)},onMatchCase:()=>G(e=>({...e,matchCase:!e.matchCase})),onMode:()=>G(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Sn(1),onPrevious:()=>Sn(-1),onQuery:e=>G(t=>({...t,query:e})),onRegex:()=>G(e=>({...e,regex:!e.regex})),query:W.query,regex:W.regex,total:Z.length,onSelectMatches:()=>Rt(e=>e+1)}),(0,S.jsx)(ge,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??s().confirmDelete,enableShortcuts:!0,error:xt,find:an,selectMatchesToken:Lt,imageStripHeight:Gt,loading:yt,listing:tn,onImageStripHeight:Kt,onOpen:_n,onOpenExternally:gn,onOpenFile:_n,onSelectEntry:hn,onRefresh:()=>Nt(e=>e+1),onSelectionChange:mn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??s().openOnSingleClick,refreshToken:Mt,pendingRename:Bt,pendingRenameToken:Ht,showCheckboxes:J?.showCheckboxes??s().showCheckboxes,showDetails:!1,showImages:sn,singleSelect:!r,view:on}),Cn(vn)]})})]}),q&&(0,S.jsx)(ye,{creationOnly:!0,directory:X,menu:{x:q.x,y:q.y,paths:[],background:!0},onClose:()=>zt(null),onCreateFile:b?e=>void yn(e):void 0,onCreateFolder:()=>void yn(null),shortcuts:_e()})]});return o?wn:(0,Ge.createPortal)((0,S.jsx)(Xe,{onPointerDown:e=>{e.target===e.currentTarget&&v()},children:wn}),document.body)}function qe(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Je(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Ye(e){let t=p(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Xe=e.div`
    position: fixed;
    inset: 0;
    z-index: 3100;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    ${y}
`,Ze=e.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:Be}
    ${({$inline:e})=>e?``:b}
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
`;function T(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function dt({mode:e,save:t=!1,multiple:r,extensions:te,types:s,typeIndex:ne=0,initial:re,initialName:ae=``,defaultExtension:oe=``,lastExtension:se=``}){let ce=i(),ue=o(),[l,de]=(0,x.useState)(null),u=a(fe(l?.themeMode)),[d,p]=(0,x.useState)({}),[m,he]=(0,x.useState)(null),[ge,_e]=(0,x.useState)(null),[h,ve]=(0,x.useState)(null),ye=(0,x.useRef)(0);(0,x.useEffect)(()=>{n.send({type:`app.ready`})},[]),(0,x.useEffect)(()=>(c(e=>new Promise(t=>{ve({id:++ye.current,prompt:e,resolve:t})})),()=>c(null)),[]),(0,x.useEffect)(()=>{ie().then(de,()=>void 0)},[]),(0,x.useEffect)(()=>{f(l?.accentColor,l?.secondaryColor,u)},[l?.accentColor,l?.secondaryColor,u]),(0,x.useEffect)(()=>{pe(l?.timeFormat,l?.timeFormatPattern),me(l?.relativeTime,l?.relativeTimeWindowMinutes)},[l?.timeFormat,l?.timeFormatPattern,l?.relativeTime,l?.relativeTimeWindowMinutes]);let g=l?.defaultView??le(),be={mode:d.mode??g.mode,iconSize:d.iconSize??g.iconSize,gridSize:d.gridSize??g.gridSize,sort:`name`,sortDescending:!1,columns:m??g.columns??[`type`,`size`,`modified`]},Se=e=>p(t=>({...t,...e}));return(0,S.jsxs)(E,{children:[(0,S.jsxs)(ft,{children:[(0,S.jsx)(pt,{children:(0,S.jsx)(ze,{size:17})}),(0,S.jsx)(D,{...ue,children:ce(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,S.jsx)(we,{onChange:Se,onColumns:he,onShowImages:_e,showImages:ge??g.showImages,view:be}),(0,S.jsx)(mt,{children:(0,S.jsx)(O,{onClick:()=>n.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ce(`cancel`),type:`button`,children:(0,S.jsx)(Le,{size:12})})})]}),(0,S.jsx)(ht,{children:(0,S.jsx)(C,{extensions:te,types:T(s),typeIndex:ne,initial:re,initialName:ae,defaultExtension:oe,lastExtension:se,inline:!0,mode:e,multiple:r,onCancel:()=>n.send({type:`pick.cancel`}),onSelect:(e,t,r)=>n.send({type:`pick.submit`,payload:{paths:e,type:t,extension:r}}),save:t,showImages:ge??g.showImages,fileView:be,theme:u})}),h&&(0,S.jsx)(xe,{action:h.prompt.action,delaySeconds:h.prompt.delaySeconds,hits:h.prompt.hits,onCancel:()=>{h.resolve(!1),ve(null)},onConfirm:()=>{h.resolve(!0),ve(null)},permanent:h.prompt.permanent},h.id),(0,S.jsx)(v,{}),(0,S.jsx)(_,{}),(0,S.jsx)(ee,{})]})}var E=e.div`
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