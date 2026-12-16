import{$t as e,D as t,F as n,J as r,St as i,Tt as ee,_ as te,a,b as ne,gn as o,in as re,ln as ie,pn as s,r as c,tn as l,u,un as ae,ut as oe,vn as se,x as d,xn as f,y as ce}from"./panel-C2XFgkgh.js";import{R as p,U as le,_t as m,b as h,et as ue,h as de,i as fe,p as pe,r as me,w as he,x as ge}from"./files-gkefBkDq.js";import{s as _e}from"./main-CmjJqzbz.js";import{A as g,H as _,M as ve,f as ye,h as v,l as y,p as b,s as be,v as xe}from"./scrollbars-TS7cogIQ.js";import{t as Se}from"./notifications-C3px5vD9.js";import{V as Ce}from"./share-DZo7Xza7.js";import{b as we,i as Te,m as Ee,y as De}from"./dialogs-DmUivzav.js";import{a as Oe,c as ke,i as x,n as Ae,o as je,r as Me,s as Ne,t as Pe,u as Fe}from"./Sidebar-CMMju41d.js";import{a as Ie,s as Le}from"./grouping-UXHAbDmk.js";import{l as Re,s as ze}from"./storage-DLJNkAnr.js";import{i as S,r as C,t as Be}from"./buttons-CjnqyUoR.js";import{r as Ve,t as w}from"./dialog-C_FtLOEk.js";import{n as He}from"./inputs-D-E-QWJJ.js";import{r as Ue}from"./PathIcon-COR7iFVF.js";import{t as We}from"./FileList-CURQSN9l.js";import{t as Ge}from"./GalleryView-tzCLigEL.js";import{t as Ke}from"./OverviewView-DDIxlJQB.js";import{r as qe}from"./viewColumns-BrFq8i6A.js";import{t as T}from"./ViewMenu-BGFV9R1_.js";var E=f(se(),1),Je=_();function Ye(e,t){let n=new Map(t.map(e=>[g(e.path),e]));return t.every(t=>e.some(e=>g(e.fullPath)===g(t.path)))?e.map(e=>{let t=n.get(g(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var D=ae();function Xe({initial:e=``,mode:te=`folder`,multiple:a=!1,extensions:o,types:re,typeIndex:c=0,inline:l=!1,places:u,fileView:ae,showImages:se,save:f=!1,initialName:m=``,defaultExtension:_e=``,lastExtension:_=``,theme:ye,platform:y,onCancel:b,onSelect:be}){let x=ie(),je=Fe(),Ne=Ie(`picker`),S=te===`file`,C=o??[],w=re??[],He=_e.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[T,Xe]=(0,E.useState)(()=>{if(w.length===0)return C.length===0?`all`:`supported`;let e=e=>e.length===0?-1:w.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(c>=2&&c<=w.length)return c-1;let t=e(He);if(t>=0)return t;let n=m.lastIndexOf(`.`),r=n>0?e([m.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:c>=1&&c<=w.length?c-1:0}),pt=typeof T==`number`?w[T]??null:null,k=typeof T==`number`?pt?.extensions??[]:T===`supported`?C:[],mt=typeof T==`number`?T+1:0,A=(e,t=mt)=>be(e,t,k[0]??``),ht=e=>w.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),gt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},_t=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ht(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},vt=e=>{Xe(e),W(t=>_t(t,typeof e==`number`?w[e]??null:null))},[j,M]=(0,E.useState)(e),[N,P]=(0,E.useState)(null),[yt,bt]=(0,E.useState)(!0),[xt,St]=(0,E.useState)(null),[F,I]=(0,E.useState)(()=>new Set),[L,Ct]=(0,E.useState)(u??[]),[wt,Tt]=(0,E.useState)([]),[Et,Dt]=(0,E.useState)([]),[R,z]=(0,E.useState)([]),[B,V]=(0,E.useState)([]),[H,U]=(0,E.useState)(null),[Ot,W]=(0,E.useState)(()=>{let e=k[0]??``,t=m.lastIndexOf(`.`);return e.length===0||t<=0?m:ht(m.slice(t).toLowerCase())?m.slice(0,t)+e:m}),[G,kt]=(0,E.useState)(null),[At,jt]=(0,E.useState)(`files`),[Mt,Nt]=(0,E.useState)(0),[K,q]=(0,E.useState)(ze),[Pt,Ft]=(0,E.useState)(0),[It,Lt]=(0,E.useState)(0),[Rt,zt]=(0,E.useState)(0),[Bt,Vt]=(0,E.useState)(null),[Ht,Ut]=(0,E.useState)(null),[Wt,Gt]=(0,E.useState)(0),[J,Kt]=(0,E.useState)(null),[qt,Jt]=(0,E.useState)(()=>fe().imageStripHeight);(0,E.useEffect)(()=>{le().then(Kt,()=>Kt(null))},[]),(0,E.useEffect)(()=>{u?Ct(u):h().then(Ct,()=>Ct([]))},[u]),(0,E.useEffect)(()=>{de().then(Tt,()=>Tt([])),ge().then(Dt,()=>Dt([]))},[]),(0,E.useEffect)(()=>{let e=!0;return bt(!0),St(null),I(new Set),f||W(S?``:v(j)),pe(j||void 0,!0).then(t=>{e&&(P(t),M(t.path),f||W(S?``:v(t.path)),bt(!1))},t=>{e&&(St(xe(t)),bt(!1))}),()=>{e=!1}},[j,Mt,S]),(0,E.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Ft(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Lt(0)):b();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Ft(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,E.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&g(t)!==g(j)&&(z(e=>[...e,j]),V([]),jt(`files`),M(t))},Yt=()=>{let e=R.at(-1);e!==void 0&&(z(e=>e.slice(0,-1)),V(e=>[j,...e]),M(e))},Xt=()=>{let e=B[0];e!==void 0&&(V(e=>e.slice(1)),z(e=>[...e,j]),M(e))},Zt=(e,t)=>{if(e===`back`){let e=R[t];if(e===void 0)return;z(R.slice(0,t)),V([...R.slice(t+1),j,...B]),M(e);return}let n=B[t];n!==void 0&&(z([...R,j,...B.slice(0,t)]),V(B.slice(t+1)),M(n))};(0,E.useEffect)(()=>{if(s.available)return Se(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let X=N?.path??j,Qt=N?.parent??(j?ve(j):null),$t=(0,E.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,E.useEffect)(()=>{s.available&&X&&s.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,E.useEffect)(()=>{if(s.available)return()=>s.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,E.useEffect)(()=>{if(!s.available||!X)return;let e=X;return Se(`fs.measure`,t=>{typeof t?.path==`string`&&g(t.path)===g(e)&&ue(e).then(({sizes:t,counts:n})=>{P(r=>r&&g(r.path)===g(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,E.useRef)(N);en.current=N;let tn=e=>{let t=en.current?.entries;return!t||!Ye(t,e)?!1:(P(t=>{let n=t?Ye(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,E.useEffect)(()=>{if(s.available&&X)return Se(`fs.changed`,e=>{typeof e?.path==`string`&&g(e.path)===g(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||pe(X,!0,!1,0,void 0,void 0,!0).then(e=>{P(e);let t=new Set(e.entries.map(e=>e.fullPath));I(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(N?.entries??[]).filter(e=>e.isDirectory||S&&(k.length===0||k.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=N?{...N,entries:nn}:null,an=K.open&&K.query.length>0,Z=(0,E.useMemo)(()=>an?nn.filter(e=>Re(e.name,K)).map(e=>e.fullPath):[],[an,nn,K]);(0,E.useEffect)(()=>{Lt(0)},[K.query,K.matchCase,K.regex,N?.path]);let on=Z.length===0?-1:Math.min(It,Z.length-1),sn=(0,E.useMemo)(()=>({...K,currentPath:on>=0?Z[on]:null}),[K,on,Z]),Q=J?.defaultView??fe(),cn=ae??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(se??Q.showImages)&&cn.mode===`list`,un=!S||k.length===0,dn=F.size===1?[...F][0]:null,fn=dn!==null&&(N?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!f&&un&&(fn||F.size===0&&Ot.trim().length===0),$=Ot.trim(),mn=$.length>0?Qe($)?$:Ze(X,$):null,hn=()=>{if(yt||xt)return;if(f){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Te(x(`the_file_name_is_not_valid`));return}let t=k[0]??He[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Qe(e)?e+n:Ze(X,e+n);Ee([r]).then(e=>{if(!e[0]?.exists){A([r]);return}let t=N?.entries.find(e=>g(e.fullPath)===g(r));kt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>A([r]));return}let e=a?[...F]:[...F].slice(0,1);e.length>0?A(e):mn!==null&&$!==v(X)?A([mn]):un&&X&&be([X])},gn=(0,E.useCallback)(e=>{I(new Set(e));let t=e.length===1&&(ve(e[0])!==X||N?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!f&&a&&e.length>1?W(e.map(e=>`"${v(e)}"`).join(`, `)):e.length===1&&!(f&&t)?W(v(e[0])):f||W(e.length===0&&!S?v(X):``)},[X,S,N,a,f]),_n=e=>{e.length!==0&&(f?W(v(e[0])):A(e))},vn=e=>{N?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):he(e)},yn=e=>{N?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):f?W(v(e)):S&&A([e])},bn=e=>W(e),xn=async(e,t=!1)=>{let n=Bt;if(Vt(null),!n||!X)return;let r=e===null?await we(X,t):await De(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&Xe(`all`),Nt(e=>e+1),window.setTimeout(()=>{Ut(r.path),Gt(e=>e+1)},120))},Sn=()=>{q(e=>({...e,open:!0})),Ft(e=>e+1)},Cn=!f&&a&&F.size>1,wn=e=>{Lt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=e=>(0,D.jsxs)(ot,{children:[(0,D.jsxs)(st,{children:[(0,D.jsx)(ct,{children:x(S||f?`file_name`:`folder_3`)}),(0,D.jsx)(lt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?x(`count_items_selected`,{count:F.size}):void 0,readOnly:Cn,spellCheck:!1,value:Ot}),S&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(ct,{children:x(`files_of_type`)}),(0,D.jsx)(qe,{onChange:e=>vt(e===`all`||e===`supported`?e:Number(e)),options:w.length>0?[...w.map((e,t)=>({value:String(t),label:gt(e)})),{value:`all`,label:`${x(`all_files`)} (*.*)`}]:[...C.length>0?[{value:`supported`,label:`${x(`supported_files`)} (${C.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${x(`all_files`)} (*.*)`}],value:String(T)})]})]}),(0,D.jsxs)(ut,{children:[(0,D.jsx)(dt,{onClick:b,type:`button`,children:x(`cancel`)}),(0,D.jsxs)(ft,{disabled:yt||xt!==null||(f?$.length===0:F.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,D.jsx)(t,{size:12}),f?x(`save_as`):Cn?x(`select_count_files`,{count:F.size}):x(pn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,D.jsx)(Oe,{conflicts:[{source:G.path,destination:G.path,name:v(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:$e(G.path)}],defaultAction:J?.conflictDefaultAction??p().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;kt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ze(X,e);Ee([t]).then(e=>{if(!e[0]?.exists){A([t]);return}let n=N?.entries.find(e=>g(e.fullPath)===g(t));kt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>A([t]))}else A([t])}},remember:J?.conflictRememberChoice??p().conflictRememberChoice,subtitle:x(`an_entry_with_that_name_already_exists`),title:x(`overwrite`)}),H&&(0,D.jsx)(Le,{items:H.direction===`back`?[...R].reverse().map((e,t)=>({label:je(e),icon:(0,D.jsx)(ke,{location:e}),tooltip:e,onSelect:()=>{U(null),Zt(`back`,R.length-1-t)}})):B.map((e,t)=>({label:je(e),icon:(0,D.jsx)(ke,{location:e}),tooltip:e,onSelect:()=>{U(null),Zt(`forward`,t)}})),onClose:()=>U(null),x:H.x,y:H.y})]}),En=(0,D.jsxs)(et,{$inline:l,role:`dialog`,"aria-modal":!l,children:[!l&&(0,D.jsxs)(tt,{children:[(0,D.jsxs)(nt,{children:[(0,D.jsx)(r,{size:16}),x(f?`save_as`:S?`choose_a_file`:`choose_a_folder`)]}),(0,D.jsx)(Be,{onClick:b,title:x(`cancel`),type:`button`,children:(0,D.jsx)(n,{size:12})})]}),(0,D.jsxs)(rt,{children:[(0,D.jsx)(Pe,{activeKind:At===`overview`?`home`:At===`gallery`?`gallery`:`files`,currentPath:X,drives:wt,hiddenPanels:[`share`],hiddenViews:S?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:L.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(I(new Set),W(S?``:v(X)),jt(`overview`)):e===`gallery`&&S&&(I(new Set),W(``),jt(`gallery`))},places:L,recent:Et,recentLimit:10}),(0,D.jsx)(it,{children:At===`overview`?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Ke,{drives:wt,theme:ye,historyVersion:0,homePath:L.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:S?e=>A([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:L,platform:y,readOnly:!0,recent:Et,recentLimit:10,visibilityVersion:0}),Tn(W)]}):At===`gallery`?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Ge,{onPick:e=>A([e]),onSelectionChange:gn,platform:y,showCheckboxes:J?.showCheckboxes??p().showCheckboxes,view:{...me(),columns:[]}}),Tn(W)]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(at,{children:[(0,D.jsx)(O,{disabled:R.length===0,onClick:Yt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:x(`back`),type:`button`,children:(0,D.jsx)(ce,{})}),(0,D.jsx)(O,{disabled:B.length===0,onClick:Xt,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:x(`forward`),type:`button`,children:(0,D.jsx)(ne,{})}),(0,D.jsx)(O,{disabled:!Qt,onClick:()=>Qt&&Y(Qt),title:x(`up_one_level`),type:`button`,children:(0,D.jsx)(d,{})}),(0,D.jsx)(Ae,{onNavigate:Y,path:X}),(0,D.jsx)(O,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:x(`new_folder_or_file`),type:`button`,children:(0,D.jsx)(i,{})}),(0,D.jsx)(O,{onClick:Sn,title:x(`search`),type:`button`,children:(0,D.jsx)(ee,{})}),Ne.available&&(0,D.jsx)(O,{onClick:e=>Ne.open(e.clientX,e.clientY),title:x(`selection_menu`),type:`button`,children:(0,D.jsx)(oe,{})})]}),K.open&&(0,D.jsx)(Me,{current:on,focusToken:Pt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Lt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>zt(e=>e+1)}),(0,D.jsx)(We,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??p().confirmDelete,enableShortcuts:!0,error:xt,find:sn,selectMatchesToken:Rt,imageStripHeight:qt,loading:yt,listing:rn,onImageStripHeight:Jt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Nt(e=>e+1),onSelectionChange:gn,platform:y,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??p().openOnSingleClick,refreshToken:Mt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:J?.showCheckboxes??p().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!a,view:cn}),Tn(bn)]})})]}),Bt&&(0,D.jsx)(Ue,{creationOnly:!0,directory:X,menu:{x:Bt.x,y:Bt.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:S?e=>void xn(e):void 0,onCreateFolder:e=>void xn(null,e),platform:y,shortcuts:Ce()})]});return l?En:(0,Je.createPortal)((0,D.jsx)(Ve,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&b()},children:En}),document.body)}function Ze(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Qe(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function $e(e){let t=v(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var et=o.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:c}
    ${({$inline:e})=>e?``:u}
`,tt=o.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,nt=o.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,rt=o.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,it=o.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,at=o.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${a}
`,O=o.button`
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
`,ot=o.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${c}
`,st=o.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ct=o.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,lt=o(He)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ut=o(w)`
    gap: 7px;
`,dt=o(C)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,ft=o(S)`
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
`;function pt(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function k({mode:t,save:r=!1,multiple:i,extensions:ee,types:a,typeIndex:ne=0,initial:o,initialName:c=``,defaultExtension:u=``,lastExtension:ae=``}){let oe=ie(),se=re(),[d,f]=(0,E.useState)(null),[ce,p]=(0,E.useState)(void 0),h=e(y(d?.themeMode)),[ue,de]=(0,E.useState)({}),[pe,me]=(0,E.useState)(null),[he,ge]=(0,E.useState)(null),[g,_]=(0,E.useState)(null),ve=(0,E.useRef)(0);(0,E.useEffect)(()=>{s.send({type:`app.ready`})},[]),(0,E.useEffect)(()=>(m(e=>new Promise(t=>{_({id:++ve.current,prompt:e,resolve:t})})),()=>m(null)),[]),(0,E.useEffect)(()=>{le().then(f,()=>void 0),_e().then(e=>p(e.platform),()=>void 0)},[]),(0,E.useEffect)(()=>{be(d?.accentColor,d?.secondaryColor,h)},[d?.accentColor,d?.secondaryColor,h]),(0,E.useEffect)(()=>{b(d?.timeFormat,d?.timeFormatPattern),ye(d?.relativeTime,d?.relativeTimeWindowMinutes)},[d?.timeFormat,d?.timeFormatPattern,d?.relativeTime,d?.relativeTimeWindowMinutes]);let v=d?.defaultView??fe(),xe={mode:ue.mode??v.mode,iconSize:ue.iconSize??v.iconSize,gridSize:ue.gridSize??v.gridSize,sort:`name`,sortDescending:!1,columns:pe??v.columns??[`type`,`size`,`modified`]},Se=e=>de(t=>({...t,...e}));return(0,D.jsxs)(mt,{children:[(0,D.jsxs)(A,{children:[(0,D.jsx)(ht,{children:(0,D.jsx)(te,{size:17})}),(0,D.jsx)(gt,{...se,children:oe(r?`save_as`:t===`file`?`choose_a_file`:`choose_a_folder`)}),(0,D.jsx)(T,{defaults:fe(),onChange:Se,onColumns:me,onShowImages:ge,showImages:he??v.showImages,view:xe}),(0,D.jsx)(_t,{children:(0,D.jsx)(vt,{onClick:()=>s.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:oe(`cancel`),type:`button`,children:(0,D.jsx)(n,{size:12})})})]}),(0,D.jsx)(j,{children:(0,D.jsx)(Xe,{extensions:ee,types:pt(a),typeIndex:ne,initial:o,initialName:c,defaultExtension:u,lastExtension:ae,inline:!0,mode:t,multiple:i,platform:ce,onCancel:()=>s.send({type:`pick.cancel`}),onSelect:(e,t,n)=>s.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:r,showImages:he??v.showImages,fileView:xe,theme:h})}),g&&(0,D.jsx)(Ne,{action:g.prompt.action,delaySeconds:g.prompt.delaySeconds,hits:g.prompt.hits,onCancel:()=>{g.resolve(!1),_(null)},onConfirm:()=>{g.resolve(!0),_(null)},permanent:g.prompt.permanent},g.id),(0,D.jsx)(je,{}),(0,D.jsx)(x,{}),(0,D.jsx)(l,{})]})}var mt=o.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,A=o.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,ht=o.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,gt=o.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_t=o.div`
    display: flex;
    flex-shrink: 0;
`,vt=o.button`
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
`,j=o.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{k as PickerWindow};