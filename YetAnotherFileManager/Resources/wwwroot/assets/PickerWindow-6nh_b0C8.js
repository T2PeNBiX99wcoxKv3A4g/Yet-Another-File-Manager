import{D as e,F as t,J as n,Qt as r,St as i,Tt as ee,_ as te,_n as a,b as ne,bn as re,cn as ie,en as ae,fn as o,gn as s,ln as c,r as l,rn as oe,u,ut as se,x as d,y as ce}from"./panel-BdA7hLwv.js";import{R as f,U as le,_t as p,b as ue,et as de,h as fe,i as pe,p as me,r as he,w as ge,x as _e}from"./files-aw3-tA8Y.js";import{R as ve,_ as m,c as ye,f as h,h as be,k as xe,l as g,m as _,o as Se,p as Ce,s as we,u as Te,w as Ee}from"./main-BwvdMkyv.js";import{Dt as De,G as Oe,Q as ke,St as v,Vt as Ae,Zt as y,et as je,gt as b,i as Me,q as Ne,tt as x,vt as S,wt as C,xt as w,zt as T}from"./scrollbars-JKhAsM6z.js";import{V as Pe}from"./share-WM6RlZIq.js";import{b as Fe,i as Ie,m as Le,y as Re}from"./dialogs-yusAbUL1.js";import{a as ze,s as Be}from"./grouping-D4BK_zYi.js";import{l as Ve,s as He}from"./storage-BjM9bpSD.js";import{r as Ue,t as We}from"./dialog-CM1KjM5B.js";import{t as Ge}from"./GalleryView-CKAoOVeX.js";import{t as Ke}from"./OverviewView-C2SKiVVJ.js";var E=re(a(),1),qe=y();function Je(e,t){let n=new Map(t.map(e=>[T(e.path),e]));return t.every(t=>e.some(e=>T(e.fullPath)===T(t.path)))?e.map(e=>{let t=n.get(T(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var D=c();function O({initial:r=``,mode:te=`folder`,multiple:a=!1,extensions:re,types:ae,typeIndex:s=0,inline:c=!1,places:l,fileView:oe,showImages:u,save:p=!1,initialName:h=``,defaultExtension:xe=``,lastExtension:g=``,theme:Ce,platform:v,onCancel:y,onSelect:je}){let b=ie(),Me=be(),Ne=ze(`picker`),x=te===`file`,S=re??[],w=ae??[],We=xe.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[O,dt]=(0,E.useState)(()=>{if(w.length===0)return S.length===0?`all`:`supported`;let e=e=>e.length===0?-1:w.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(s>=2&&s<=w.length)return s-1;let t=e(We);if(t>=0)return t;let n=h.lastIndexOf(`.`),r=n>0?e([h.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(g.length>0?[g.startsWith(`.`)?g.toLowerCase():`.${g}`.toLowerCase()]:[]);return i>=0?i:s>=1&&s<=w.length?s-1:0}),ft=typeof O==`number`?w[O]??null:null,A=typeof O==`number`?ft?.extensions??[]:O===`supported`?S:[],pt=typeof O==`number`?O+1:0,j=(e,t=pt)=>je(e,t,A[0]??``),mt=e=>w.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ht=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},gt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:mt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},_t=e=>{dt(e),W(t=>gt(t,typeof e==`number`?w[e]??null:null))},[M,N]=(0,E.useState)(r),[P,vt]=(0,E.useState)(null),[yt,bt]=(0,E.useState)(!0),[xt,St]=(0,E.useState)(null),[F,I]=(0,E.useState)(()=>new Set),[L,Ct]=(0,E.useState)(l??[]),[wt,Tt]=(0,E.useState)([]),[Et,Dt]=(0,E.useState)([]),[R,z]=(0,E.useState)([]),[B,V]=(0,E.useState)([]),[H,U]=(0,E.useState)(null),[Ot,W]=(0,E.useState)(()=>{let e=A[0]??``,t=h.lastIndexOf(`.`);return e.length===0||t<=0?h:mt(h.slice(t).toLowerCase())?h.slice(0,t)+e:h}),[G,kt]=(0,E.useState)(null),[At,jt]=(0,E.useState)(`files`),[Mt,Nt]=(0,E.useState)(0),[K,q]=(0,E.useState)(He),[Pt,Ft]=(0,E.useState)(0),[It,Lt]=(0,E.useState)(0),[Rt,zt]=(0,E.useState)(0),[Bt,Vt]=(0,E.useState)(null),[Ht,Ut]=(0,E.useState)(null),[Wt,Gt]=(0,E.useState)(0),[J,Kt]=(0,E.useState)(null),[qt,Jt]=(0,E.useState)(()=>pe().imageStripHeight);(0,E.useEffect)(()=>{le().then(Kt,()=>Kt(null))},[]),(0,E.useEffect)(()=>{l?Ct(l):ue().then(Ct,()=>Ct([]))},[l]),(0,E.useEffect)(()=>{fe().then(Tt,()=>Tt([])),_e().then(Dt,()=>Dt([]))},[]),(0,E.useEffect)(()=>{let e=!0;return bt(!0),St(null),I(new Set),p||W(x?``:C(M)),me(M||void 0,!0).then(t=>{e&&(vt(t),N(t.path),p||W(x?``:C(t.path)),bt(!1))},t=>{e&&(St(De(t)),bt(!1))}),()=>{e=!1}},[M,Mt,x]),(0,E.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Ft(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Lt(0)):y();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Ft(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,E.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&T(t)!==T(M)&&(z(e=>[...e,M]),V([]),jt(`files`),N(t))},Yt=()=>{let e=R.at(-1);e!==void 0&&(z(e=>e.slice(0,-1)),V(e=>[M,...e]),N(e))},Xt=()=>{let e=B[0];e!==void 0&&(V(e=>e.slice(1)),z(e=>[...e,M]),N(e))},Zt=(e,t)=>{if(e===`back`){let e=R[t];if(e===void 0)return;z(R.slice(0,t)),V([...R.slice(t+1),M,...B]),N(e);return}let n=B[t];n!==void 0&&(z([...R,M,...B.slice(0,t)]),V(B.slice(t+1)),N(n))};(0,E.useEffect)(()=>{if(o.available)return ve(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let X=P?.path??M,Qt=P?.parent??(M?Ae(M):null),$t=(0,E.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,E.useEffect)(()=>{o.available&&X&&o.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,E.useEffect)(()=>{if(o.available)return()=>o.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,E.useEffect)(()=>{if(!o.available||!X)return;let e=X;return ve(`fs.measure`,t=>{typeof t?.path==`string`&&T(t.path)===T(e)&&de(e).then(({sizes:t,counts:n})=>{vt(r=>r&&T(r.path)===T(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,E.useRef)(P);en.current=P;let tn=e=>{let t=en.current?.entries;return!t||!Je(t,e)?!1:(vt(t=>{let n=t?Je(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,E.useEffect)(()=>{if(o.available&&X)return ve(`fs.changed`,e=>{typeof e?.path==`string`&&T(e.path)===T(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||me(X,!0,!1,0,void 0,void 0,!0).then(e=>{vt(e);let t=new Set(e.entries.map(e=>e.fullPath));I(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(P?.entries??[]).filter(e=>e.isDirectory||x&&(A.length===0||A.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=P?{...P,entries:nn}:null,an=K.open&&K.query.length>0,Z=(0,E.useMemo)(()=>an?nn.filter(e=>Ve(e.name,K)).map(e=>e.fullPath):[],[an,nn,K]);(0,E.useEffect)(()=>{Lt(0)},[K.query,K.matchCase,K.regex,P?.path]);let on=Z.length===0?-1:Math.min(It,Z.length-1),sn=(0,E.useMemo)(()=>({...K,currentPath:on>=0?Z[on]:null}),[K,on,Z]),Q=J?.defaultView??pe(),cn=oe??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(u??Q.showImages)&&cn.mode===`list`,un=!x||A.length===0,dn=F.size===1?[...F][0]:null,fn=dn!==null&&(P?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!p&&un&&(fn||F.size===0&&Ot.trim().length===0),$=Ot.trim(),mn=$.length>0?Xe($)?$:Ye(X,$):null,hn=()=>{if(yt||xt)return;if(p){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Ie(b(`the_file_name_is_not_valid`));return}let t=A[0]??We[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Xe(e)?e+n:Ye(X,e+n);Le([r]).then(e=>{if(!e[0]?.exists){j([r]);return}let t=P?.entries.find(e=>T(e.fullPath)===T(r));kt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>j([r]));return}let e=a?[...F]:[...F].slice(0,1);e.length>0?j(e):mn!==null&&$!==C(X)?j([mn]):un&&X&&je([X])},gn=(0,E.useCallback)(e=>{I(new Set(e));let t=e.length===1&&(Ae(e[0])!==X||P?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!p&&a&&e.length>1?W(e.map(e=>`"${C(e)}"`).join(`, `)):e.length===1&&!(p&&t)?W(C(e[0])):p||W(e.length===0&&!x?C(X):``)},[X,x,P,a,p]),_n=e=>{e.length!==0&&(p?W(C(e[0])):j(e))},vn=e=>{P?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):ge(e)},yn=e=>{P?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):p?W(C(e)):x&&j([e])},bn=e=>W(e),xn=async(e,t=!1)=>{let n=Bt;if(Vt(null),!n||!X)return;let r=e===null?await Fe(X,t):await Re(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&dt(`all`),Nt(e=>e+1),window.setTimeout(()=>{Ut(r.path),Gt(e=>e+1)},120))},Sn=()=>{q(e=>({...e,open:!0})),Ft(e=>e+1)},Cn=!p&&a&&F.size>1,wn=e=>{Lt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=t=>(0,D.jsxs)(it,{children:[(0,D.jsxs)(at,{children:[(0,D.jsx)(ot,{children:b(x||p?`file_name`:`folder_3`)}),(0,D.jsx)(st,{onChange:e=>t(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?b(`count_items_selected`,{count:F.size}):void 0,readOnly:Cn,spellCheck:!1,value:Ot}),x&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(ot,{children:b(`files_of_type`)}),(0,D.jsx)(Oe,{onChange:e=>_t(e===`all`||e===`supported`?e:Number(e)),options:w.length>0?[...w.map((e,t)=>({value:String(t),label:ht(e)})),{value:`all`,label:`${b(`all_files`)} (*.*)`}]:[...S.length>0?[{value:`supported`,label:`${b(`supported_files`)} (${S.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${b(`all_files`)} (*.*)`}],value:String(O)})]})]}),(0,D.jsxs)(ct,{children:[(0,D.jsx)(lt,{onClick:y,type:`button`,children:b(`cancel`)}),(0,D.jsxs)(ut,{disabled:yt||xt!==null||(p?$.length===0:F.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,D.jsx)(e,{size:12}),p?b(`save_as`):Cn?b(`select_count_files`,{count:F.size}):b(pn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,D.jsx)(Te,{conflicts:[{source:G.path,destination:G.path,name:C(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:Ze(G.path)}],defaultAction:J?.conflictDefaultAction??f().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;kt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ye(X,e);Le([t]).then(e=>{if(!e[0]?.exists){j([t]);return}let n=P?.entries.find(e=>T(e.fullPath)===T(t));kt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>j([t]))}else j([t])}},remember:J?.conflictRememberChoice??f().conflictRememberChoice,subtitle:b(`an_entry_with_that_name_already_exists`),title:b(`overwrite`)}),H&&(0,D.jsx)(Be,{items:H.direction===`back`?[...R].reverse().map((e,t)=>({label:Me(e),icon:(0,D.jsx)(_,{location:e}),tooltip:e,onSelect:()=>{U(null),Zt(`back`,R.length-1-t)}})):B.map((e,t)=>({label:Me(e),icon:(0,D.jsx)(_,{location:e}),tooltip:e,onSelect:()=>{U(null),Zt(`forward`,t)}})),onClose:()=>U(null),x:H.x,y:H.y})]}),En=(0,D.jsxs)(Qe,{$inline:c,role:`dialog`,"aria-modal":!c,children:[!c&&(0,D.jsxs)($e,{children:[(0,D.jsxs)(et,{children:[(0,D.jsx)(n,{size:16}),b(p?`save_as`:x?`choose_a_file`:`choose_a_folder`)]}),(0,D.jsx)(ke,{onClick:y,title:b(`cancel`),type:`button`,children:(0,D.jsx)(t,{size:12})})]}),(0,D.jsxs)(tt,{children:[(0,D.jsx)(Se,{activeKind:At===`overview`?`home`:At===`gallery`?`gallery`:`files`,currentPath:X,drives:wt,hiddenPanels:[`share`],hiddenViews:x?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:L.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(I(new Set),W(x?``:C(X)),jt(`overview`)):e===`gallery`&&x&&(I(new Set),W(``),jt(`gallery`))},places:L,recent:Et,recentLimit:10}),(0,D.jsx)(nt,{children:At===`overview`?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Ke,{drives:wt,theme:Ce,historyVersion:0,homePath:L.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:x?e=>j([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:L,platform:v,readOnly:!0,recent:Et,recentLimit:10,visibilityVersion:0}),Tn(W)]}):At===`gallery`?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Ge,{onPick:e=>j([e]),onSelectionChange:gn,platform:v,showCheckboxes:J?.showCheckboxes??f().showCheckboxes,view:{...he(),columns:[]}}),Tn(W)]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(rt,{children:[(0,D.jsx)(k,{disabled:R.length===0,onClick:Yt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:b(`back`),type:`button`,children:(0,D.jsx)(ce,{})}),(0,D.jsx)(k,{disabled:B.length===0,onClick:Xt,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:b(`forward`),type:`button`,children:(0,D.jsx)(ne,{})}),(0,D.jsx)(k,{disabled:!Qt,onClick:()=>Qt&&Y(Qt),title:b(`up_one_level`),type:`button`,children:(0,D.jsx)(d,{})}),(0,D.jsx)(we,{onNavigate:Y,path:X}),(0,D.jsx)(k,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:b(`new_folder_or_file`),type:`button`,children:(0,D.jsx)(i,{})}),(0,D.jsx)(k,{onClick:Sn,title:b(`search`),type:`button`,children:(0,D.jsx)(ee,{})}),Ne.available&&(0,D.jsx)(k,{onClick:e=>Ne.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,D.jsx)(se,{})})]}),K.open&&(0,D.jsx)(ye,{current:on,focusToken:Pt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Lt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>zt(e=>e+1)}),(0,D.jsx)(m,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??f().confirmDelete,enableShortcuts:!0,error:xt,find:sn,selectMatchesToken:Rt,imageStripHeight:qt,loading:yt,listing:rn,onImageStripHeight:Jt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Nt(e=>e+1),onSelectionChange:gn,platform:v,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??f().openOnSingleClick,refreshToken:Mt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:J?.showCheckboxes??f().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!a,view:cn}),Tn(bn)]})})]}),Bt&&(0,D.jsx)(Ee,{creationOnly:!0,directory:X,menu:{x:Bt.x,y:Bt.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:x?e=>void xn(e):void 0,onCreateFolder:e=>void xn(null,e),platform:v,shortcuts:Pe()})]});return c?En:(0,qe.createPortal)((0,D.jsx)(Ue,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&y()},children:En}),document.body)}function Ye(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Xe(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Ze(e){let t=C(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Qe=s.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:l}
    ${({$inline:e})=>e?``:u}
`,$e=s.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,et=s.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,tt=s.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,nt=s.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,rt=s.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,k=s.button`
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
`,it=s.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,at=s.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ot=s.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,st=s(Ne)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ct=s(We)`
    gap: 7px;
`,lt=s(je)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,ut=s(x)`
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
`;function dt(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function ft({mode:e,save:n=!1,multiple:i,extensions:ee,types:a,typeIndex:ne=0,initial:re,initialName:s=``,defaultExtension:c=``,lastExtension:l=``}){let u=ie(),se=oe(),[d,ce]=(0,E.useState)(null),[f,ue]=(0,E.useState)(void 0),de=r(S(d?.themeMode)),[fe,me]=(0,E.useState)({}),[he,ge]=(0,E.useState)(null),[_e,ve]=(0,E.useState)(null),[m,ye]=(0,E.useState)(null),be=(0,E.useRef)(0);(0,E.useEffect)(()=>{o.send({type:`app.ready`})},[]),(0,E.useEffect)(()=>(p(e=>new Promise(t=>{ye({id:++be.current,prompt:e,resolve:t})})),()=>p(null)),[]),(0,E.useEffect)(()=>{le().then(ce,()=>void 0),xe().then(e=>ue(e.platform),()=>void 0)},[]),(0,E.useEffect)(()=>{b(d?.accentColor,d?.secondaryColor,de)},[d?.accentColor,d?.secondaryColor,de]),(0,E.useEffect)(()=>{v(d?.timeFormat,d?.timeFormatPattern),w(d?.relativeTime,d?.relativeTimeWindowMinutes)},[d?.timeFormat,d?.timeFormatPattern,d?.relativeTime,d?.relativeTimeWindowMinutes]);let _=d?.defaultView??pe(),Se={mode:fe.mode??_.mode,iconSize:fe.iconSize??_.iconSize,gridSize:fe.gridSize??_.gridSize,sort:`name`,sortDescending:!1,columns:he??_.columns??[`type`,`size`,`modified`]},we=e=>me(t=>({...t,...e}));return(0,D.jsxs)(A,{children:[(0,D.jsxs)(pt,{children:[(0,D.jsx)(j,{children:(0,D.jsx)(te,{size:17})}),(0,D.jsx)(mt,{...se,children:u(n?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,D.jsx)(Me,{defaults:pe(),onChange:we,onColumns:ge,onShowImages:ve,showImages:_e??_.showImages,view:Se}),(0,D.jsx)(ht,{children:(0,D.jsx)(gt,{onClick:()=>o.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:u(`cancel`),type:`button`,children:(0,D.jsx)(t,{size:12})})})]}),(0,D.jsx)(_t,{children:(0,D.jsx)(O,{extensions:ee,types:dt(a),typeIndex:ne,initial:re,initialName:s,defaultExtension:c,lastExtension:l,inline:!0,mode:e,multiple:i,platform:f,onCancel:()=>o.send({type:`pick.cancel`}),onSelect:(e,t,n)=>o.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:n,showImages:_e??_.showImages,fileView:Se,theme:de})}),m&&(0,D.jsx)(Ce,{action:m.prompt.action,delaySeconds:m.prompt.delaySeconds,hits:m.prompt.hits,onCancel:()=>{m.resolve(!1),ye(null)},onConfirm:()=>{m.resolve(!0),ye(null)},permanent:m.prompt.permanent},m.id),(0,D.jsx)(h,{}),(0,D.jsx)(g,{}),(0,D.jsx)(ae,{})]})}var A=s.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,pt=s.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,j=s.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,mt=s.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ht=s.div`
    display: flex;
    flex-shrink: 0;
`,gt=s.button`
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
`,_t=s.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{ft as PickerWindow};