import{C as e,W as t,Yt as n,Zt as r,_ as ee,_n as i,an as te,en as ne,g as re,h as ie,j as ae,ln as a,mn as oe,on as o,ot as se,p as s,pn as c,r as l,u as ce,vt as u,xt as le}from"./panel-CBwC6A6q.js";import{B as ue,F as d,Z as f,f as de,i as p,m as fe,pt as m,r as pe,v as me,x as he,y as h}from"./files-C-YTZMKl.js";import{H as ge,It as g,Jt as _,Q as _e,Rt as ve,W as v,Y as ye,Z as be,ht as y,n as xe,pt as b,vt as Se,wt as Ce,xt as x,yt as we}from"./scrollbars-D-H5wWkW.js";import{R as Te,T as Ee,_ as De,c as Oe,f as S,h as ke,l as C,m as Ae,o as je,p as w,s as Me,u as Ne,w as Pe}from"./main-DOpZvkoz.js";import{V as Fe}from"./share-B69MlHqz.js";import{h as Ie,l as Le,m as Re}from"./operations-TIQOCFMq.js";import{a as ze,s as Be}from"./grouping-BUoF31dU.js";import{l as Ve,s as He}from"./storage-rO_BvJNO.js";import{r as Ue,t as We}from"./dialog-BQ7qZRF_.js";import{t as Ge}from"./GalleryView-DvmgkroG.js";import{t as Ke}from"./OverviewView-NEZ2tLSP.js";var T=i(oe(),1),qe=_();function Je(e,t){let n=new Map(t.map(e=>[g(e.path),e]));return t.every(t=>e.some(e=>g(e.fullPath)===g(t.path)))?e.map(e=>{let t=n.get(g(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var E=o();function D({initial:n=``,mode:r=`folder`,multiple:i=!1,extensions:ne,types:oe,typeIndex:o=0,inline:s=!1,places:c,fileView:l,showImages:ce,save:m=!1,initialName:_=``,defaultExtension:_e=``,lastExtension:v=``,theme:be,onCancel:y,onSelect:xe}){let b=te(),Se=ke(),we=ze(`picker`),S=r===`file`,C=ne??[],w=oe??[],We=_e.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,ft]=(0,T.useState)(()=>{if(w.length===0)return C.length===0?`all`:`supported`;let e=e=>e.length===0?-1:w.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(o>=2&&o<=w.length)return o-1;let t=e(We);if(t>=0)return t;let n=_.lastIndexOf(`.`),r=n>0?e([_.slice(n).toLowerCase()]):-1;if(r>=0)return r;let ee=e(v.length>0?[v.startsWith(`.`)?v.toLowerCase():`.${v}`.toLowerCase()]:[]);return ee>=0?ee:o>=1&&o<=w.length?o-1:0}),pt=typeof D==`number`?w[D]??null:null,k=typeof D==`number`?pt?.extensions??[]:D===`supported`?C:[],mt=typeof D==`number`?D+1:0,A=(e,t=mt)=>xe(e,t,k[0]??``),ht=e=>w.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),gt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},_t=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ht(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},vt=e=>{ft(e),W(t=>_t(t,typeof e==`number`?w[e]??null:null))},[j,M]=(0,T.useState)(n),[N,P]=(0,T.useState)(null),[yt,bt]=(0,T.useState)(!0),[xt,St]=(0,T.useState)(null),[F,I]=(0,T.useState)(()=>new Set),[L,Ct]=(0,T.useState)(c??[]),[wt,Tt]=(0,T.useState)([]),[Et,Dt]=(0,T.useState)([]),[R,z]=(0,T.useState)([]),[B,V]=(0,T.useState)([]),[H,U]=(0,T.useState)(null),[Ot,W]=(0,T.useState)(()=>{let e=k[0]??``,t=_.lastIndexOf(`.`);return e.length===0||t<=0?_:ht(_.slice(t).toLowerCase())?_.slice(0,t)+e:_}),[G,kt]=(0,T.useState)(null),[At,jt]=(0,T.useState)(`files`),[Mt,Nt]=(0,T.useState)(0),[K,q]=(0,T.useState)(He),[Pt,Ft]=(0,T.useState)(0),[It,Lt]=(0,T.useState)(0),[Rt,zt]=(0,T.useState)(0),[Bt,Vt]=(0,T.useState)(null),[Ht,Ut]=(0,T.useState)(null),[Wt,Gt]=(0,T.useState)(0),[J,Kt]=(0,T.useState)(null),[qt,Jt]=(0,T.useState)(()=>p().imageStripHeight);(0,T.useEffect)(()=>{ue().then(Kt,()=>Kt(null))},[]),(0,T.useEffect)(()=>{c?Ct(c):me().then(Ct,()=>Ct([]))},[c]),(0,T.useEffect)(()=>{fe().then(Tt,()=>Tt([])),h().then(Dt,()=>Dt([]))},[]),(0,T.useEffect)(()=>{let e=!0;return bt(!0),St(null),I(new Set),m||W(S?``:x(j)),de(j||void 0,!0).then(t=>{e&&(P(t),M(t.path),m||W(S?``:x(t.path)),bt(!1))},t=>{e&&(St(Ce(t)),bt(!1))}),()=>{e=!1}},[j,Mt,S]),(0,T.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Ft(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Lt(0)):y();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Ft(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,T.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&g(t)!==g(j)&&(z(e=>[...e,j]),V([]),jt(`files`),M(t))},Yt=()=>{let e=R.at(-1);e!==void 0&&(z(e=>e.slice(0,-1)),V(e=>[j,...e]),M(e))},Xt=()=>{let e=B[0];e!==void 0&&(V(e=>e.slice(1)),z(e=>[...e,j]),M(e))},Zt=(e,t)=>{if(e===`back`){let e=R[t];if(e===void 0)return;z(R.slice(0,t)),V([...R.slice(t+1),j,...B]),M(e);return}let n=B[t];n!==void 0&&(z([...R,j,...B.slice(0,t)]),V(B.slice(t+1)),M(n))};(0,T.useEffect)(()=>{if(a.available)return Te(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let X=N?.path??j,Qt=N?.parent??(j?ve(j):null),$t=(0,T.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,T.useEffect)(()=>{a.available&&X&&a.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,T.useEffect)(()=>{if(a.available)return()=>a.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,T.useEffect)(()=>{if(!a.available||!X)return;let e=X;return Te(`fs.measure`,t=>{typeof t?.path==`string`&&g(t.path)===g(e)&&f(e).then(({sizes:t,counts:n})=>{P(r=>r&&g(r.path)===g(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,T.useRef)(N);en.current=N;let tn=e=>{let t=en.current?.entries;return!t||!Je(t,e)?!1:(P(t=>{let n=t?Je(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,T.useEffect)(()=>{if(a.available&&X)return Te(`fs.changed`,e=>{typeof e?.path==`string`&&g(e.path)===g(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||de(X,!0,!1,0,void 0,void 0,!0).then(e=>{P(e);let t=new Set(e.entries.map(e=>e.fullPath));I(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(N?.entries??[]).filter(e=>e.isDirectory||S&&(k.length===0||k.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=N?{...N,entries:nn}:null,an=K.open&&K.query.length>0,Z=(0,T.useMemo)(()=>an?nn.filter(e=>Ve(e.name,K)).map(e=>e.fullPath):[],[an,nn,K]);(0,T.useEffect)(()=>{Lt(0)},[K.query,K.matchCase,K.regex,N?.path]);let on=Z.length===0?-1:Math.min(It,Z.length-1),sn=(0,T.useMemo)(()=>({...K,currentPath:on>=0?Z[on]:null}),[K,on,Z]),Q=J?.defaultView??p(),cn=l??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(ce??Q.showImages)&&cn.mode===`list`,un=!S||k.length===0,dn=F.size===1?[...F][0]:null,fn=dn!==null&&(N?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!m&&un&&(fn||F.size===0&&Ot.trim().length===0),$=Ot.trim(),mn=$.length>0?Xe($)?$:Ye(X,$):null,hn=()=>{if(yt||xt)return;if(m){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Ee(b(`the_file_name_is_not_valid`));return}let t=k[0]??We[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Xe(e)?e+n:Ye(X,e+n);Le([r]).then(e=>{if(!e[0]?.exists){A([r]);return}let t=N?.entries.find(e=>g(e.fullPath)===g(r));kt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>A([r]));return}let e=i?[...F]:[...F].slice(0,1);e.length>0?A(e):mn!==null&&$!==x(X)?A([mn]):un&&X&&xe([X])},gn=(0,T.useCallback)(e=>{I(new Set(e));let t=e.length===1&&(ve(e[0])!==X||N?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(m&&t)?W(x(e[0])):m||W(e.length===0&&!S?x(X):``)},[X,S,N,m]),_n=e=>{e.length!==0&&(m?W(x(e[0])):A(e))},vn=e=>{N?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):he(e)},yn=e=>{N?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):m?W(x(e)):S&&A([e])},bn=e=>W(e),xn=async e=>{let t=Bt;if(Vt(null),!t||!X)return;let n=e===null?await Ie(X):await Re(X,e);n.ok&&n.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&ft(`all`),Nt(e=>e+1),window.setTimeout(()=>{Ut(n.path),Gt(e=>e+1)},120))},Sn=()=>{q(e=>({...e,open:!0})),Ft(e=>e+1)},Cn=!m&&i&&F.size>1,wn=e=>{Lt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=t=>(0,E.jsxs)(it,{children:[(0,E.jsxs)(at,{children:[(0,E.jsx)(ot,{children:b(S||m?`file_name`:`folder_3`)}),(0,E.jsx)(ct,{onChange:e=>t(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?b(`count_items_selected`,{count:F.size}):void 0,spellCheck:!1,value:Ot}),Cn&&(0,E.jsx)(st,{children:b(`count_items_selected`,{count:F.size})}),S&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(ot,{children:b(`files_of_type`)}),(0,E.jsx)(ge,{onChange:e=>vt(e===`all`||e===`supported`?e:Number(e)),options:w.length>0?[...w.map((e,t)=>({value:String(t),label:gt(e)})),{value:`all`,label:`${b(`all_files`)} (*.*)`}]:[...C.length>0?[{value:`supported`,label:`${b(`supported_files`)} (${C.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${b(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,E.jsxs)(lt,{children:[(0,E.jsx)(ut,{onClick:y,type:`button`,children:b(`cancel`)}),(0,E.jsxs)(dt,{disabled:yt||xt!==null||(m?$.length===0:F.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,E.jsx)(e,{size:12}),m?b(`save_as`):Cn?b(`select_count_files`,{count:F.size}):b(pn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,E.jsx)(Ne,{conflicts:[{source:G.path,destination:G.path,name:x(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:Ze(G.path)}],defaultAction:J?.conflictDefaultAction??d().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;kt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ye(X,e);Le([t]).then(e=>{if(!e[0]?.exists){A([t]);return}let n=N?.entries.find(e=>g(e.fullPath)===g(t));kt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>A([t]))}else A([t])}},remember:J?.conflictRememberChoice??d().conflictRememberChoice,subtitle:b(`an_entry_with_that_name_already_exists`),title:b(`overwrite`)}),H&&(0,E.jsx)(Be,{items:H.direction===`back`?[...R].reverse().map((e,t)=>({label:Se(e),icon:(0,E.jsx)(Ae,{location:e}),tooltip:e,onSelect:()=>{U(null),Zt(`back`,R.length-1-t)}})):B.map((e,t)=>({label:Se(e),icon:(0,E.jsx)(Ae,{location:e}),tooltip:e,onSelect:()=>{U(null),Zt(`forward`,t)}})),onClose:()=>U(null),x:H.x,y:H.y})]}),En=(0,E.jsxs)(Qe,{$inline:s,role:`dialog`,"aria-modal":!s,children:[!s&&(0,E.jsxs)($e,{children:[(0,E.jsxs)(et,{children:[(0,E.jsx)(t,{size:16}),b(m?`save_as`:S?`choose_a_file`:`choose_a_folder`)]}),(0,E.jsx)(ye,{onClick:y,title:b(`cancel`),type:`button`,children:(0,E.jsx)(ae,{size:12})})]}),(0,E.jsxs)(tt,{children:[(0,E.jsx)(je,{activeKind:At===`overview`?`home`:At===`gallery`?`gallery`:`files`,currentPath:X,drives:wt,hiddenPanels:[`share`],hiddenViews:S?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:L.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(I(new Set),W(S?``:x(X)),jt(`overview`)):e===`gallery`&&S&&(I(new Set),W(``),jt(`gallery`))},places:L,recent:Et,recentLimit:10}),(0,E.jsx)(nt,{children:At===`overview`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Ke,{drives:wt,theme:be,historyVersion:0,homePath:L.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:S?e=>A([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:L,readOnly:!0,recent:Et,recentLimit:10,visibilityVersion:0}),Tn(W)]}):At===`gallery`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Ge,{onPick:e=>A([e]),onSelectionChange:gn,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,view:{...pe(),columns:[]}}),Tn(W)]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(rt,{children:[(0,E.jsx)(O,{disabled:R.length===0,onClick:Yt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:b(`back`),type:`button`,children:(0,E.jsx)(ie,{})}),(0,E.jsx)(O,{disabled:B.length===0,onClick:Xt,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:b(`forward`),type:`button`,children:(0,E.jsx)(re,{})}),(0,E.jsx)(O,{disabled:!Qt,onClick:()=>Qt&&Y(Qt),title:b(`up_one_level`),type:`button`,children:(0,E.jsx)(ee,{})}),(0,E.jsx)(Me,{onNavigate:Y,path:X}),(0,E.jsx)(O,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:b(`new_folder_or_file`),type:`button`,children:(0,E.jsx)(u,{})}),(0,E.jsx)(O,{onClick:Sn,title:b(`search`),type:`button`,children:(0,E.jsx)(le,{})}),we.available&&(0,E.jsx)(O,{onClick:e=>we.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,E.jsx)(se,{})})]}),K.open&&(0,E.jsx)(Oe,{current:on,focusToken:Pt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Lt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>zt(e=>e+1)}),(0,E.jsx)(De,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??d().confirmDelete,enableShortcuts:!0,error:xt,find:sn,selectMatchesToken:Rt,imageStripHeight:qt,loading:yt,listing:rn,onImageStripHeight:Jt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Nt(e=>e+1),onSelectionChange:gn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??d().openOnSingleClick,refreshToken:Mt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!i,view:cn}),Tn(bn)]})})]}),Bt&&(0,E.jsx)(Pe,{creationOnly:!0,directory:X,menu:{x:Bt.x,y:Bt.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:S?e=>void xn(e):void 0,onCreateFolder:()=>void xn(null),shortcuts:Fe()})]});return s?En:(0,qe.createPortal)((0,E.jsx)(Ue,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&y()},children:En}),document.body)}function Ye(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Xe(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Ze(e){let t=x(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Qe=c.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:l}
    ${({$inline:e})=>e?``:ce}
`,$e=c.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,et=c.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,tt=c.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,nt=c.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,rt=c.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,O=c.button`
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
`,it=c.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,at=c.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ot=c.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,st=c.span`
    grid-column: 1 / -1;
    color: var(--text-muted);
    font-size: 11px;
`,ct=c(v)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,lt=c(We)`
    gap: 7px;
`,ut=c(be)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,dt=c(_e)`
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
`;function ft(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function pt({mode:e,save:t=!1,multiple:ee,extensions:i,types:re,typeIndex:ie=0,initial:oe,initialName:o=``,defaultExtension:se=``,lastExtension:c=``}){let l=te(),ce=ne(),[u,le]=(0,T.useState)(null),d=n(y(u?.themeMode)),[f,de]=(0,T.useState)({}),[fe,pe]=(0,T.useState)(null),[me,he]=(0,T.useState)(null),[h,ge]=(0,T.useState)(null),g=(0,T.useRef)(0);(0,T.useEffect)(()=>{a.send({type:`app.ready`})},[]),(0,T.useEffect)(()=>(m(e=>new Promise(t=>{ge({id:++g.current,prompt:e,resolve:t})})),()=>m(null)),[]),(0,T.useEffect)(()=>{ue().then(le,()=>void 0)},[]),(0,T.useEffect)(()=>{b(u?.accentColor,u?.secondaryColor,d)},[u?.accentColor,u?.secondaryColor,d]),(0,T.useEffect)(()=>{we(u?.timeFormat,u?.timeFormatPattern),Se(u?.relativeTime,u?.relativeTimeWindowMinutes)},[u?.timeFormat,u?.timeFormatPattern,u?.relativeTime,u?.relativeTimeWindowMinutes]);let _=u?.defaultView??p(),_e={mode:f.mode??_.mode,iconSize:f.iconSize??_.iconSize,gridSize:f.gridSize??_.gridSize,sort:`name`,sortDescending:!1,columns:fe??_.columns??[`type`,`size`,`modified`]},ve=e=>de(t=>({...t,...e}));return(0,E.jsxs)(k,{children:[(0,E.jsxs)(mt,{children:[(0,E.jsx)(A,{children:(0,E.jsx)(s,{size:17})}),(0,E.jsx)(ht,{...ce,children:l(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,E.jsx)(xe,{defaults:p(),onChange:ve,onColumns:pe,onShowImages:he,showImages:me??_.showImages,view:_e}),(0,E.jsx)(gt,{children:(0,E.jsx)(_t,{onClick:()=>a.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:l(`cancel`),type:`button`,children:(0,E.jsx)(ae,{size:12})})})]}),(0,E.jsx)(vt,{children:(0,E.jsx)(D,{extensions:i,types:ft(re),typeIndex:ie,initial:oe,initialName:o,defaultExtension:se,lastExtension:c,inline:!0,mode:e,multiple:ee,onCancel:()=>a.send({type:`pick.cancel`}),onSelect:(e,t,n)=>a.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:me??_.showImages,fileView:_e,theme:d})}),h&&(0,E.jsx)(w,{action:h.prompt.action,delaySeconds:h.prompt.delaySeconds,hits:h.prompt.hits,onCancel:()=>{h.resolve(!1),ge(null)},onConfirm:()=>{h.resolve(!0),ge(null)},permanent:h.prompt.permanent},h.id),(0,E.jsx)(S,{}),(0,E.jsx)(C,{}),(0,E.jsx)(r,{})]})}var k=c.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,mt=c.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,A=c.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,ht=c.span`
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
    display: flex;
    flex: 1;
    min-height: 0;
`;export{pt as PickerWindow};