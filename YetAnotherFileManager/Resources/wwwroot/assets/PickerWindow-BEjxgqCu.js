import{C as e,W as t,Yt as n,Zt as r,_ as ee,_n as i,an as te,en as ne,g as re,h as ie,j as ae,ln as a,mn as oe,on as o,ot as se,p as s,pn as c,r as l,u as ce,vt as u,xt as le}from"./panel-CBwC6A6q.js";import{B as ue,F as d,Z as f,f as de,i as p,m as fe,pt as m,r as pe,v as me,x as he,y as h}from"./files-B7Tj-cMt.js";import{Ct as ge,Ft as g,H as _,Lt as _e,Q as v,W as ve,Y as ye,Z as y,_t as be,bt as b,ft as x,mt as xe,n as S,qt as Se,vt as Ce}from"./scrollbars-BVA_lirt.js";import{R as we,T as Te,_ as Ee,c as De,f as C,h as Oe,l as w,m as ke,o as Ae,p as T,s as je,u as Me,w as Ne}from"./main-CO9XCeFG.js";import{V as Pe}from"./share-S92u1CKq.js";import{h as Fe,l as Ie,m as Le}from"./operations-Ck-4kSgj.js";import{a as Re,s as ze}from"./grouping-CRHHY_eX.js";import{l as Be,s as Ve}from"./storage-rO_BvJNO.js";import{r as He,t as Ue}from"./dialog-CKLJFROV.js";import{t as We}from"./GalleryView-DYkQiwjo.js";import{t as Ge}from"./OverviewView-NWNidrZJ.js";var E=i(oe(),1),Ke=Se();function qe(e,t){let n=new Map(t.map(e=>[g(e.path),e]));return t.every(t=>e.some(e=>g(e.fullPath)===g(t.path)))?e.map(e=>{let t=n.get(g(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var D=o();function O({initial:n=``,mode:r=`folder`,multiple:i=!1,extensions:ne,types:oe,typeIndex:o=0,inline:s=!1,places:c,fileView:l,showImages:ce,save:m=!1,initialName:v=``,defaultExtension:ve=``,lastExtension:y=``,theme:be,onCancel:x,onSelect:xe}){let S=te(),Se=Oe(),Ce=Re(`picker`),C=r===`file`,w=ne??[],T=oe??[],Ue=ve.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[O,dt]=(0,E.useState)(()=>{if(T.length===0)return w.length===0?`all`:`supported`;let e=e=>e.length===0?-1:T.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(o>=2&&o<=T.length)return o-1;let t=e(Ue);if(t>=0)return t;let n=v.lastIndexOf(`.`),r=n>0?e([v.slice(n).toLowerCase()]):-1;if(r>=0)return r;let ee=e(y.length>0?[y.startsWith(`.`)?y.toLowerCase():`.${y}`.toLowerCase()]:[]);return ee>=0?ee:o>=1&&o<=T.length?o-1:0}),ft=typeof O==`number`?T[O]??null:null,A=typeof O==`number`?ft?.extensions??[]:O===`supported`?w:[],pt=typeof O==`number`?O+1:0,j=(e,t=pt)=>xe(e,t,A[0]??``),mt=e=>T.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ht=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},gt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:mt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},_t=e=>{dt(e),W(t=>gt(t,typeof e==`number`?T[e]??null:null))},[M,N]=(0,E.useState)(n),[P,vt]=(0,E.useState)(null),[yt,bt]=(0,E.useState)(!0),[xt,St]=(0,E.useState)(null),[F,I]=(0,E.useState)(()=>new Set),[L,Ct]=(0,E.useState)(c??[]),[wt,Tt]=(0,E.useState)([]),[Et,Dt]=(0,E.useState)([]),[R,z]=(0,E.useState)([]),[B,V]=(0,E.useState)([]),[H,U]=(0,E.useState)(null),[Ot,W]=(0,E.useState)(()=>{let e=A[0]??``,t=v.lastIndexOf(`.`);return e.length===0||t<=0?v:mt(v.slice(t).toLowerCase())?v.slice(0,t)+e:v}),[G,kt]=(0,E.useState)(null),[At,jt]=(0,E.useState)(`files`),[Mt,Nt]=(0,E.useState)(0),[K,q]=(0,E.useState)(Ve),[Pt,Ft]=(0,E.useState)(0),[It,Lt]=(0,E.useState)(0),[Rt,zt]=(0,E.useState)(0),[Bt,Vt]=(0,E.useState)(null),[Ht,Ut]=(0,E.useState)(null),[Wt,Gt]=(0,E.useState)(0),[J,Kt]=(0,E.useState)(null),[qt,Jt]=(0,E.useState)(()=>p().imageStripHeight);(0,E.useEffect)(()=>{ue().then(Kt,()=>Kt(null))},[]),(0,E.useEffect)(()=>{c?Ct(c):me().then(Ct,()=>Ct([]))},[c]),(0,E.useEffect)(()=>{fe().then(Tt,()=>Tt([])),h().then(Dt,()=>Dt([]))},[]),(0,E.useEffect)(()=>{let e=!0;return bt(!0),St(null),I(new Set),m||W(C?``:b(M)),de(M||void 0,!0).then(t=>{e&&(vt(t),N(t.path),m||W(C?``:b(t.path)),bt(!1))},t=>{e&&(St(ge(t)),bt(!1))}),()=>{e=!1}},[M,Mt,C]),(0,E.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Ft(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Lt(0)):x();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Ft(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,E.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&g(t)!==g(M)&&(z(e=>[...e,M]),V([]),jt(`files`),N(t))},Yt=()=>{let e=R.at(-1);e!==void 0&&(z(e=>e.slice(0,-1)),V(e=>[M,...e]),N(e))},Xt=()=>{let e=B[0];e!==void 0&&(V(e=>e.slice(1)),z(e=>[...e,M]),N(e))},Zt=(e,t)=>{if(e===`back`){let e=R[t];if(e===void 0)return;z(R.slice(0,t)),V([...R.slice(t+1),M,...B]),N(e);return}let n=B[t];n!==void 0&&(z([...R,M,...B.slice(0,t)]),V(B.slice(t+1)),N(n))};(0,E.useEffect)(()=>{if(a.available)return we(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let X=P?.path??M,Qt=P?.parent??(M?_e(M):null),$t=(0,E.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,E.useEffect)(()=>{a.available&&X&&a.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,E.useEffect)(()=>{if(a.available)return()=>a.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,E.useEffect)(()=>{if(!a.available||!X)return;let e=X;return we(`fs.measure`,t=>{typeof t?.path==`string`&&g(t.path)===g(e)&&f(e).then(({sizes:t,counts:n})=>{vt(r=>r&&g(r.path)===g(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,E.useRef)(P);en.current=P;let tn=e=>{let t=en.current?.entries;return!t||!qe(t,e)?!1:(vt(t=>{let n=t?qe(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,E.useEffect)(()=>{if(a.available&&X)return we(`fs.changed`,e=>{typeof e?.path==`string`&&g(e.path)===g(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||de(X,!0,!1,0,void 0,void 0,!0).then(e=>{vt(e);let t=new Set(e.entries.map(e=>e.fullPath));I(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(P?.entries??[]).filter(e=>e.isDirectory||C&&(A.length===0||A.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=P?{...P,entries:nn}:null,an=K.open&&K.query.length>0,Z=(0,E.useMemo)(()=>an?nn.filter(e=>Be(e.name,K)).map(e=>e.fullPath):[],[an,nn,K]);(0,E.useEffect)(()=>{Lt(0)},[K.query,K.matchCase,K.regex,P?.path]);let on=Z.length===0?-1:Math.min(It,Z.length-1),sn=(0,E.useMemo)(()=>({...K,currentPath:on>=0?Z[on]:null}),[K,on,Z]),Q=J?.defaultView??p(),cn=l??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(ce??Q.showImages)&&cn.mode===`list`,un=!C||A.length===0,dn=F.size===1?[...F][0]:null,fn=dn!==null&&(P?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!m&&un&&(fn||F.size===0&&Ot.trim().length===0),$=Ot.trim(),mn=$.length>0?Ye($)?$:Je(X,$):null,hn=()=>{if(yt||xt)return;if(m){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Te(S(`the_file_name_is_not_valid`));return}let t=A[0]??Ue[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Ye(e)?e+n:Je(X,e+n);Ie([r]).then(e=>{if(!e[0]?.exists){j([r]);return}let t=P?.entries.find(e=>g(e.fullPath)===g(r));kt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>j([r]));return}let e=i?[...F]:[...F].slice(0,1);e.length>0?j(e):mn!==null&&$!==b(X)?j([mn]):un&&X&&xe([X])},gn=(0,E.useCallback)(e=>{I(new Set(e));let t=e.length===1&&(_e(e[0])!==X||P?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(m&&t)?W(b(e[0])):m||W(e.length===0&&!C?b(X):``)},[X,C,P,m]),_n=e=>{e.length!==0&&(m?W(b(e[0])):j(e))},vn=e=>{P?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):he(e)},yn=e=>{P?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):m?W(b(e)):C&&j([e])},bn=e=>W(e),xn=async e=>{let t=Bt;if(Vt(null),!t||!X)return;let n=e===null?await Fe(X):await Le(X,e);n.ok&&n.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&dt(`all`),Nt(e=>e+1),window.setTimeout(()=>{Ut(n.path),Gt(e=>e+1)},120))},Sn=()=>{q(e=>({...e,open:!0})),Ft(e=>e+1)},Cn=!m&&i&&F.size>1,wn=e=>{Lt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=t=>(0,D.jsxs)(rt,{children:[(0,D.jsxs)(it,{children:[(0,D.jsx)(at,{children:S(C||m?`file_name`:`folder_3`)}),(0,D.jsx)(st,{onChange:e=>t(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?S(`count_items_selected`,{count:F.size}):void 0,spellCheck:!1,value:Ot}),Cn&&(0,D.jsx)(ot,{children:S(`count_items_selected`,{count:F.size})}),C&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(at,{children:S(`files_of_type`)}),(0,D.jsx)(_,{onChange:e=>_t(e===`all`||e===`supported`?e:Number(e)),options:T.length>0?[...T.map((e,t)=>({value:String(t),label:ht(e)})),{value:`all`,label:`${S(`all_files`)} (*.*)`}]:[...w.length>0?[{value:`supported`,label:`${S(`supported_files`)} (${w.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${S(`all_files`)} (*.*)`}],value:String(O)})]})]}),(0,D.jsxs)(ct,{children:[(0,D.jsx)(lt,{onClick:x,type:`button`,children:S(`cancel`)}),(0,D.jsxs)(ut,{disabled:yt||xt!==null||(m?$.length===0:F.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,D.jsx)(e,{size:12}),m?S(`save_as`):Cn?S(`select_count_files`,{count:F.size}):S(pn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,D.jsx)(Me,{conflicts:[{source:G.path,destination:G.path,name:b(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:Xe(G.path)}],defaultAction:J?.conflictDefaultAction??d().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;kt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Je(X,e);Ie([t]).then(e=>{if(!e[0]?.exists){j([t]);return}let n=P?.entries.find(e=>g(e.fullPath)===g(t));kt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>j([t]))}else j([t])}},remember:J?.conflictRememberChoice??d().conflictRememberChoice,subtitle:S(`an_entry_with_that_name_already_exists`),title:S(`overwrite`)}),H&&(0,D.jsx)(ze,{items:H.direction===`back`?[...R].reverse().map((e,t)=>({label:Se(e),icon:(0,D.jsx)(ke,{location:e}),tooltip:e,onSelect:()=>{U(null),Zt(`back`,R.length-1-t)}})):B.map((e,t)=>({label:Se(e),icon:(0,D.jsx)(ke,{location:e}),tooltip:e,onSelect:()=>{U(null),Zt(`forward`,t)}})),onClose:()=>U(null),x:H.x,y:H.y})]}),En=(0,D.jsxs)(Ze,{$inline:s,role:`dialog`,"aria-modal":!s,children:[!s&&(0,D.jsxs)(Qe,{children:[(0,D.jsxs)($e,{children:[(0,D.jsx)(t,{size:16}),S(m?`save_as`:C?`choose_a_file`:`choose_a_folder`)]}),(0,D.jsx)(ye,{onClick:x,title:S(`cancel`),type:`button`,children:(0,D.jsx)(ae,{size:12})})]}),(0,D.jsxs)(et,{children:[(0,D.jsx)(Ae,{activeKind:At===`overview`?`home`:At===`gallery`?`gallery`:`files`,currentPath:X,drives:wt,hiddenPanels:[`share`],hiddenViews:C?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:L.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(I(new Set),W(C?``:b(X)),jt(`overview`)):e===`gallery`&&C&&(I(new Set),W(``),jt(`gallery`))},places:L,recent:Et,recentLimit:10}),(0,D.jsx)(tt,{children:At===`overview`?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Ge,{drives:wt,theme:be,historyVersion:0,homePath:L.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:C?e=>j([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:L,readOnly:!0,recent:Et,recentLimit:10,visibilityVersion:0}),Tn(W)]}):At===`gallery`?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(We,{onPick:e=>j([e]),onSelectionChange:gn,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,view:{...pe(),columns:[]}}),Tn(W)]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(nt,{children:[(0,D.jsx)(k,{disabled:R.length===0,onClick:Yt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:S(`back`),type:`button`,children:(0,D.jsx)(ie,{})}),(0,D.jsx)(k,{disabled:B.length===0,onClick:Xt,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:S(`forward`),type:`button`,children:(0,D.jsx)(re,{})}),(0,D.jsx)(k,{disabled:!Qt,onClick:()=>Qt&&Y(Qt),title:S(`up_one_level`),type:`button`,children:(0,D.jsx)(ee,{})}),(0,D.jsx)(je,{onNavigate:Y,path:X}),(0,D.jsx)(k,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:S(`new_folder_or_file`),type:`button`,children:(0,D.jsx)(u,{})}),(0,D.jsx)(k,{onClick:Sn,title:S(`search`),type:`button`,children:(0,D.jsx)(le,{})}),Ce.available&&(0,D.jsx)(k,{onClick:e=>Ce.open(e.clientX,e.clientY),title:S(`selection_menu`),type:`button`,children:(0,D.jsx)(se,{})})]}),K.open&&(0,D.jsx)(De,{current:on,focusToken:Pt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Lt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>zt(e=>e+1)}),(0,D.jsx)(Ee,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??d().confirmDelete,enableShortcuts:!0,error:xt,find:sn,selectMatchesToken:Rt,imageStripHeight:qt,loading:yt,listing:rn,onImageStripHeight:Jt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Nt(e=>e+1),onSelectionChange:gn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??d().openOnSingleClick,refreshToken:Mt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!i,view:cn}),Tn(bn)]})})]}),Bt&&(0,D.jsx)(Ne,{creationOnly:!0,directory:X,menu:{x:Bt.x,y:Bt.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:C?e=>void xn(e):void 0,onCreateFolder:()=>void xn(null),shortcuts:Pe()})]});return s?En:(0,Ke.createPortal)((0,D.jsx)(He,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&x()},children:En}),document.body)}function Je(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Ye(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Xe(e){let t=b(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Ze=c.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:l}
    ${({$inline:e})=>e?``:ce}
`,Qe=c.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,$e=c.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,et=c.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,tt=c.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,nt=c.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,k=c.button`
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
`,rt=c.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,it=c.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,at=c.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ot=c.span`
    grid-column: 1 / -1;
    color: var(--text-muted);
    font-size: 11px;
`,st=c(ve)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ct=c(Ue)`
    gap: 7px;
`,lt=c(y)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,ut=c(v)`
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
`;function dt(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function ft({mode:e,save:t=!1,multiple:ee,extensions:i,types:re,typeIndex:ie=0,initial:oe,initialName:o=``,defaultExtension:se=``,lastExtension:c=``}){let l=te(),ce=ne(),[u,le]=(0,E.useState)(null),d=n(xe(u?.themeMode)),[f,de]=(0,E.useState)({}),[fe,pe]=(0,E.useState)(null),[me,he]=(0,E.useState)(null),[h,ge]=(0,E.useState)(null),g=(0,E.useRef)(0);(0,E.useEffect)(()=>{a.send({type:`app.ready`})},[]),(0,E.useEffect)(()=>(m(e=>new Promise(t=>{ge({id:++g.current,prompt:e,resolve:t})})),()=>m(null)),[]),(0,E.useEffect)(()=>{ue().then(le,()=>void 0)},[]),(0,E.useEffect)(()=>{x(u?.accentColor,u?.secondaryColor,d)},[u?.accentColor,u?.secondaryColor,d]),(0,E.useEffect)(()=>{Ce(u?.timeFormat,u?.timeFormatPattern),be(u?.relativeTime,u?.relativeTimeWindowMinutes)},[u?.timeFormat,u?.timeFormatPattern,u?.relativeTime,u?.relativeTimeWindowMinutes]);let _=u?.defaultView??p(),_e={mode:f.mode??_.mode,iconSize:f.iconSize??_.iconSize,gridSize:f.gridSize??_.gridSize,sort:`name`,sortDescending:!1,columns:fe??_.columns??[`type`,`size`,`modified`]},v=e=>de(t=>({...t,...e}));return(0,D.jsxs)(A,{children:[(0,D.jsxs)(pt,{children:[(0,D.jsx)(j,{children:(0,D.jsx)(s,{size:17})}),(0,D.jsx)(mt,{...ce,children:l(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,D.jsx)(S,{defaults:p(),onChange:v,onColumns:pe,onShowImages:he,showImages:me??_.showImages,view:_e}),(0,D.jsx)(ht,{children:(0,D.jsx)(gt,{onClick:()=>a.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:l(`cancel`),type:`button`,children:(0,D.jsx)(ae,{size:12})})})]}),(0,D.jsx)(_t,{children:(0,D.jsx)(O,{extensions:i,types:dt(re),typeIndex:ie,initial:oe,initialName:o,defaultExtension:se,lastExtension:c,inline:!0,mode:e,multiple:ee,onCancel:()=>a.send({type:`pick.cancel`}),onSelect:(e,t,n)=>a.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:me??_.showImages,fileView:_e,theme:d})}),h&&(0,D.jsx)(T,{action:h.prompt.action,delaySeconds:h.prompt.delaySeconds,hits:h.prompt.hits,onCancel:()=>{h.resolve(!1),ge(null)},onConfirm:()=>{h.resolve(!0),ge(null)},permanent:h.prompt.permanent},h.id),(0,D.jsx)(C,{}),(0,D.jsx)(w,{}),(0,D.jsx)(r,{})]})}var A=c.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,pt=c.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,j=c.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,mt=c.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ht=c.div`
    display: flex;
    flex-shrink: 0;
`,gt=c.button`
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
`,_t=c.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{ft as PickerWindow};