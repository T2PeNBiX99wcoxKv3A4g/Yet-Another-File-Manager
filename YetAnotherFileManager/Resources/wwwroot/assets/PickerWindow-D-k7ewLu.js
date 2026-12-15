import{Ct as e,D as t,Et as n,F as r,J as ee,Sn as te,_ as ne,an as i,b as re,dn as ie,en as ae,mn as a,nn as o,r as s,u as c,un as oe,ut as se,vn as l,x as ce,y as u,yn as le}from"./panel-CuJdu0_t.js";import{R as d,U as ue,_t as f,b as p,et as de,h as fe,i as pe,p as me,r as he,w as ge,x as m}from"./files-B4ZeBLnS.js";import{$ as h,Bt as _e,Ct as g,Et as ve,K as ye,Rt as _,W as be,Xt as v,Z as xe,_t as Se,bt as y,et as Ce,ht as b,r as we,xt as Te}from"./scrollbars-64j_7wAh.js";import{R as Ee,T as De,_ as Oe,c as ke,f as x,h as Ae,l as S,m as je,o as Me,p as C,s as Ne,u as Pe,w as Fe}from"./main-C5QPC8o2.js";import{V as Ie}from"./share-D6CuDBNv.js";import{g as Le,h as Re,u as ze}from"./operations-7dPnDt8p.js";import{a as Be,s as Ve}from"./grouping-B7MWTERS.js";import{l as He,s as Ue}from"./storage-Bw09vLxq.js";import{r as We,t as Ge}from"./dialog-DNs5fECs.js";import{t as Ke}from"./GalleryView-Bmkn2Dic.js";import{t as qe}from"./OverviewView-YdUMV9EF.js";var w=te(le(),1),Je=v();function Ye(e,t){let n=new Map(t.map(e=>[_(e.path),e]));return t.every(t=>e.some(e=>_(e.fullPath)===_(t.path)))?e.map(e=>{let t=n.get(_(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var T=ie();function E({initial:te=``,mode:ne=`folder`,multiple:i=!1,extensions:ie,types:ae,typeIndex:o=0,inline:s=!1,places:c,fileView:l,showImages:le,save:f=!1,initialName:h=``,defaultExtension:ye=``,lastExtension:v=``,theme:Se,onCancel:y,onSelect:Ce}){let b=oe(),we=Ae(),Te=Be(`picker`),x=ne===`file`,S=ie??[],C=ae??[],Ge=ye.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[E,ft]=(0,w.useState)(()=>{if(C.length===0)return S.length===0?`all`:`supported`;let e=e=>e.length===0?-1:C.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(o>=2&&o<=C.length)return o-1;let t=e(Ge);if(t>=0)return t;let n=h.lastIndexOf(`.`),r=n>0?e([h.slice(n).toLowerCase()]):-1;if(r>=0)return r;let ee=e(v.length>0?[v.startsWith(`.`)?v.toLowerCase():`.${v}`.toLowerCase()]:[]);return ee>=0?ee:o>=1&&o<=C.length?o-1:0}),pt=typeof E==`number`?C[E]??null:null,O=typeof E==`number`?pt?.extensions??[]:E===`supported`?S:[],mt=typeof E==`number`?E+1:0,k=(e,t=mt)=>Ce(e,t,O[0]??``),ht=e=>C.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),gt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},_t=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ht(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},vt=e=>{ft(e),H(t=>_t(t,typeof e==`number`?C[e]??null:null))},[A,j]=(0,w.useState)(te),[M,yt]=(0,w.useState)(null),[bt,xt]=(0,w.useState)(!0),[St,Ct]=(0,w.useState)(null),[N,P]=(0,w.useState)(()=>new Set),[F,wt]=(0,w.useState)(c??[]),[Tt,Et]=(0,w.useState)([]),[Dt,Ot]=(0,w.useState)([]),[I,L]=(0,w.useState)([]),[R,z]=(0,w.useState)([]),[B,V]=(0,w.useState)(null),[kt,H]=(0,w.useState)(()=>{let e=O[0]??``,t=h.lastIndexOf(`.`);return e.length===0||t<=0?h:ht(h.slice(t).toLowerCase())?h.slice(0,t)+e:h}),[U,At]=(0,w.useState)(null),[W,jt]=(0,w.useState)(`files`),[Mt,Nt]=(0,w.useState)(0),[G,K]=(0,w.useState)(Ue),[Pt,Ft]=(0,w.useState)(0),[It,q]=(0,w.useState)(0),[Lt,Rt]=(0,w.useState)(0),[zt,Bt]=(0,w.useState)(null),[Vt,Ht]=(0,w.useState)(null),[Ut,Wt]=(0,w.useState)(0),[J,Gt]=(0,w.useState)(null),[Kt,qt]=(0,w.useState)(()=>pe().imageStripHeight);(0,w.useEffect)(()=>{ue().then(Gt,()=>Gt(null))},[]),(0,w.useEffect)(()=>{c?wt(c):p().then(wt,()=>wt([]))},[c]),(0,w.useEffect)(()=>{fe().then(Et,()=>Et([])),m().then(Ot,()=>Ot([]))},[]),(0,w.useEffect)(()=>{let e=!0;return xt(!0),Ct(null),P(new Set),f||H(x?``:g(A)),me(A||void 0,!0).then(t=>{e&&(yt(t),j(t.path),f||H(x?``:g(t.path)),xt(!1))},t=>{e&&(Ct(ve(t)),xt(!1))}),()=>{e=!1}},[A,Mt,x]),(0,w.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),K(e=>({...e,open:!0})),Ft(e=>e+1);return}if(e.key===`Escape`){G.open?(K(e=>({...e,open:!1,query:``})),q(0)):y();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Jt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Yt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),K(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Ft(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||mn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,w.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Jt()):(e.button===4||e.button===9)&&(e.preventDefault(),Yt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&_(t)!==_(A)&&(L(e=>[...e,A]),z([]),jt(`files`),j(t))},Jt=()=>{let e=I.at(-1);e!==void 0&&(L(e=>e.slice(0,-1)),z(e=>[A,...e]),j(e))},Yt=()=>{let e=R[0];e!==void 0&&(z(e=>e.slice(1)),L(e=>[...e,A]),j(e))},Xt=(e,t)=>{if(e===`back`){let e=I[t];if(e===void 0)return;L(I.slice(0,t)),z([...I.slice(t+1),A,...R]),j(e);return}let n=R[t];n!==void 0&&(L([...I,A,...R.slice(0,t)]),z(R.slice(t+1)),j(n))};(0,w.useEffect)(()=>{if(a.available)return Ee(`picker.navigation`,e=>{switch(e?.direction){case`back`:Jt();break;case`forward`:Yt()}})});let X=M?.path??A,Zt=M?.parent??(A?_e(A):null),Qt=(0,w.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,w.useEffect)(()=>{a.available&&X&&a.send({type:`fs.watch`,payload:{paths:[X],owner:Qt}})},[X,Qt]),(0,w.useEffect)(()=>{if(a.available)return()=>a.send({type:`fs.watch`,payload:{paths:[],owner:Qt}})},[Qt]),(0,w.useEffect)(()=>{if(!a.available||!X)return;let e=X;return Ee(`fs.measure`,t=>{typeof t?.path==`string`&&_(t.path)===_(e)&&de(e).then(({sizes:t,counts:n})=>{yt(r=>r&&_(r.path)===_(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let $t=(0,w.useRef)(M);$t.current=M;let en=e=>{let t=$t.current?.entries;return!t||!Ye(t,e)?!1:(yt(t=>{let n=t?Ye(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,w.useEffect)(()=>{if(a.available&&X)return Ee(`fs.changed`,e=>{typeof e?.path==`string`&&_(e.path)===_(X)&&(e.entries&&e.entries.length>0&&en(e.entries)||me(X,!0,!1,0,void 0,void 0,!0).then(e=>{yt(e);let t=new Set(e.entries.map(e=>e.fullPath));P(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let tn=(M?.entries??[]).filter(e=>e.isDirectory||x&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),nn=M?{...M,entries:tn}:null,rn=G.open&&G.query.length>0,Z=(0,w.useMemo)(()=>rn?tn.filter(e=>He(e.name,G)).map(e=>e.fullPath):[],[rn,tn,G]);(0,w.useEffect)(()=>{q(0)},[G.query,G.matchCase,G.regex,M?.path]);let an=Z.length===0?-1:Math.min(It,Z.length-1),on=(0,w.useMemo)(()=>({...G,currentPath:an>=0?Z[an]:null}),[G,an,Z]),Q=J?.defaultView??pe(),sn=l??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},cn=(le??Q.showImages)&&sn.mode===`list`,ln=!x||O.length===0,un=N.size===1?[...N][0]:null,dn=un!==null&&(M?.entries.find(e=>e.fullPath===un)?.isDirectory??!1),fn=!f&&ln&&(dn||N.size===0&&kt.trim().length===0),$=kt.trim(),pn=$.length>0?Ze($)?$:Xe(X,$):null,mn=()=>{if(bt||St)return;if(f){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){De(b(`the_file_name_is_not_valid`));return}let t=O[0]??Ge[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Ze(e)?e+n:Xe(X,e+n);ze([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=M?.entries.find(e=>_(e.fullPath)===_(r));At({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=i?[...N]:[...N].slice(0,1);e.length>0?k(e):pn!==null&&$!==g(X)?k([pn]):ln&&X&&Ce([X])},hn=(0,w.useCallback)(e=>{P(new Set(e));let t=e.length===1&&(_e(e[0])!==X||M?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!f&&i&&e.length>1?H(e.map(e=>`"${g(e)}"`).join(`, `)):e.length===1&&!(f&&t)?H(g(e[0])):f||H(e.length===0&&!x?g(X):``)},[X,x,M,i,f]),gn=e=>{e.length!==0&&(f?H(g(e[0])):k(e))},_n=e=>{M?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):ge(e)},vn=e=>{M?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):f?H(g(e)):x&&k([e])},yn=e=>H(e),bn=async e=>{let t=zt;if(Bt(null),!t||!X)return;let n=e===null?await Le(X):await Re(X,e);n.ok&&n.path!==null&&(K(e=>({...e,open:!1,query:``})),e!==null&&ft(`all`),Nt(e=>e+1),window.setTimeout(()=>{Ht(n.path),Wt(e=>e+1)},120))},xn=()=>{K(e=>({...e,open:!0})),Ft(e=>e+1)},Sn=!f&&i&&N.size>1,Cn=e=>{q(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},wn=e=>(0,T.jsxs)(at,{children:[(0,T.jsxs)(ot,{children:[(0,T.jsx)(st,{children:b(x||f?`file_name`:`folder_3`)}),(0,T.jsx)(ct,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),mn())},placeholder:Sn?b(`count_items_selected`,{count:N.size}):void 0,readOnly:Sn,spellCheck:!1,value:kt}),x&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(st,{children:b(`files_of_type`)}),(0,T.jsx)(be,{onChange:e=>vt(e===`all`||e===`supported`?e:Number(e)),options:C.length>0?[...C.map((e,t)=>({value:String(t),label:gt(e)})),{value:`all`,label:`${b(`all_files`)} (*.*)`}]:[...S.length>0?[{value:`supported`,label:`${b(`supported_files`)} (${S.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${b(`all_files`)} (*.*)`}],value:String(E)})]})]}),(0,T.jsxs)(lt,{children:[(0,T.jsx)(ut,{onClick:y,type:`button`,children:b(`cancel`)}),(0,T.jsxs)(dt,{disabled:bt||St!==null||(f?$.length===0:N.size===0&&$.length===0&&!ln),onClick:mn,type:`button`,children:[(0,T.jsx)(t,{size:12}),f?b(`save_as`):Sn?b(`select_count_files`,{count:N.size}):b(fn?`select_this_folder`:`select_this_file`)]})]}),U!==null&&(0,T.jsx)(Pe,{conflicts:[{source:U.path,destination:U.path,name:g(U.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:U.size,targetModified:U.modified,targetCreated:U.created,samePath:!1,suggestedName:Qe(U.path)}],defaultAction:J?.conflictDefaultAction??d().conflictDefaultAction,move:!1,onResolve:e=>{let t=U.path;At(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Xe(X,e);ze([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=M?.entries.find(e=>_(e.fullPath)===_(t));At({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:J?.conflictRememberChoice??d().conflictRememberChoice,subtitle:b(`an_entry_with_that_name_already_exists`),title:b(`overwrite`)}),B&&(0,T.jsx)(Ve,{items:B.direction===`back`?[...I].reverse().map((e,t)=>({label:we(e),icon:(0,T.jsx)(je,{location:e}),tooltip:e,onSelect:()=>{V(null),Xt(`back`,I.length-1-t)}})):R.map((e,t)=>({label:we(e),icon:(0,T.jsx)(je,{location:e}),tooltip:e,onSelect:()=>{V(null),Xt(`forward`,t)}})),onClose:()=>V(null),x:B.x,y:B.y})]}),Tn=(0,T.jsxs)($e,{$inline:s,role:`dialog`,"aria-modal":!s,children:[!s&&(0,T.jsxs)(et,{children:[(0,T.jsxs)(tt,{children:[(0,T.jsx)(ee,{size:16}),b(f?`save_as`:x?`choose_a_file`:`choose_a_folder`)]}),(0,T.jsx)(xe,{onClick:y,title:b(`cancel`),type:`button`,children:(0,T.jsx)(r,{size:12})})]}),(0,T.jsxs)(nt,{children:[(0,T.jsx)(Me,{activeKind:W===`overview`?`home`:W===`gallery`?`gallery`:`files`,currentPath:X,drives:Tt,hiddenPanels:[`share`],hiddenViews:x?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:F.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(P(new Set),H(x?``:g(X)),jt(`overview`)):e===`gallery`&&x&&(P(new Set),H(``),jt(`gallery`))},places:F,recent:Dt,recentLimit:10}),(0,T.jsx)(rt,{children:W===`overview`?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(qe,{drives:Tt,theme:Se,historyVersion:0,homePath:F.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:x?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:hn,places:F,readOnly:!0,recent:Dt,recentLimit:10,visibilityVersion:0}),wn(H)]}):W===`gallery`?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Ke,{onPick:e=>k([e]),onSelectionChange:hn,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,view:{...he(),columns:[]}}),wn(H)]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(it,{children:[(0,T.jsx)(D,{disabled:I.length===0,onClick:Jt,onContextMenu:e=>{if(I.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`back`})},title:b(`back`),type:`button`,children:(0,T.jsx)(u,{})}),(0,T.jsx)(D,{disabled:R.length===0,onClick:Yt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`forward`})},title:b(`forward`),type:`button`,children:(0,T.jsx)(re,{})}),(0,T.jsx)(D,{disabled:!Zt,onClick:()=>Zt&&Y(Zt),title:b(`up_one_level`),type:`button`,children:(0,T.jsx)(ce,{})}),(0,T.jsx)(Ne,{onNavigate:Y,path:X}),(0,T.jsx)(D,{onClick:e=>Bt({x:e.clientX,y:e.clientY}),title:b(`new_folder_or_file`),type:`button`,children:(0,T.jsx)(e,{})}),(0,T.jsx)(D,{onClick:xn,title:b(`search`),type:`button`,children:(0,T.jsx)(n,{})}),Te.available&&(0,T.jsx)(D,{onClick:e=>Te.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,T.jsx)(se,{})})]}),G.open&&(0,T.jsx)(ke,{current:an,focusToken:Pt,matchCase:G.matchCase,mode:G.mode,onClose:()=>{K(e=>({...e,open:!1,query:``})),q(0)},onMatchCase:()=>K(e=>({...e,matchCase:!e.matchCase})),onMode:()=>K(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Cn(1),onPrevious:()=>Cn(-1),onQuery:e=>K(t=>({...t,query:e})),onRegex:()=>K(e=>({...e,regex:!e.regex})),query:G.query,regex:G.regex,total:Z.length,onSelectMatches:()=>Rt(e=>e+1)}),(0,T.jsx)(Oe,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??d().confirmDelete,enableShortcuts:!0,error:St,find:on,selectMatchesToken:Lt,imageStripHeight:Kt,loading:bt,listing:nn,onImageStripHeight:qt,onOpen:vn,onOpenExternally:_n,onOpenFile:vn,onSelectEntry:gn,onRefresh:()=>Nt(e=>e+1),onSelectionChange:hn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??d().openOnSingleClick,refreshToken:Mt,pendingRename:Vt,pendingRenameToken:Ut,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,showDetails:!1,showImages:cn,singleSelect:!i,view:sn}),wn(yn)]})})]}),zt&&(0,T.jsx)(Fe,{creationOnly:!0,directory:X,menu:{x:zt.x,y:zt.y,paths:[],background:!0},onClose:()=>Bt(null),onCreateFile:x?e=>void bn(e):void 0,onCreateFolder:()=>void bn(null),shortcuts:Ie()})]});return s?Tn:(0,Je.createPortal)((0,T.jsx)(We,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&y()},children:Tn}),document.body)}function Xe(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Ze(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Qe(e){let t=g(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var $e=l.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:s}
    ${({$inline:e})=>e?``:c}
`,et=l.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,tt=l.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,nt=l.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,rt=l.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,it=l.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,D=l.button`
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
`,at=l.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,ot=l.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,st=l.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ct=l(ye)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,lt=l(Ge)`
    gap: 7px;
`,ut=l(h)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,dt=l(Ce)`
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
`;function ft(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function pt({mode:e,save:t=!1,multiple:n,extensions:ee,types:te,typeIndex:re=0,initial:ie,initialName:s=``,defaultExtension:c=``,lastExtension:se=``}){let l=oe(),ce=i(),[u,le]=(0,w.useState)(null),d=ae(Se(u?.themeMode)),[p,de]=(0,w.useState)({}),[fe,me]=(0,w.useState)(null),[he,ge]=(0,w.useState)(null),[m,h]=(0,w.useState)(null),_e=(0,w.useRef)(0);(0,w.useEffect)(()=>{a.send({type:`app.ready`})},[]),(0,w.useEffect)(()=>(f(e=>new Promise(t=>{h({id:++_e.current,prompt:e,resolve:t})})),()=>f(null)),[]),(0,w.useEffect)(()=>{ue().then(le,()=>void 0)},[]),(0,w.useEffect)(()=>{b(u?.accentColor,u?.secondaryColor,d)},[u?.accentColor,u?.secondaryColor,d]),(0,w.useEffect)(()=>{Te(u?.timeFormat,u?.timeFormatPattern),y(u?.relativeTime,u?.relativeTimeWindowMinutes)},[u?.timeFormat,u?.timeFormatPattern,u?.relativeTime,u?.relativeTimeWindowMinutes]);let g=u?.defaultView??pe(),ve={mode:p.mode??g.mode,iconSize:p.iconSize??g.iconSize,gridSize:p.gridSize??g.gridSize,sort:`name`,sortDescending:!1,columns:fe??g.columns??[`type`,`size`,`modified`]},ye=e=>de(t=>({...t,...e}));return(0,T.jsxs)(O,{children:[(0,T.jsxs)(mt,{children:[(0,T.jsx)(k,{children:(0,T.jsx)(ne,{size:17})}),(0,T.jsx)(ht,{...ce,children:l(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,T.jsx)(we,{defaults:pe(),onChange:ye,onColumns:me,onShowImages:ge,showImages:he??g.showImages,view:ve}),(0,T.jsx)(gt,{children:(0,T.jsx)(_t,{onClick:()=>a.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:l(`cancel`),type:`button`,children:(0,T.jsx)(r,{size:12})})})]}),(0,T.jsx)(vt,{children:(0,T.jsx)(E,{extensions:ee,types:ft(te),typeIndex:re,initial:ie,initialName:s,defaultExtension:c,lastExtension:se,inline:!0,mode:e,multiple:n,onCancel:()=>a.send({type:`pick.cancel`}),onSelect:(e,t,n)=>a.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:he??g.showImages,fileView:ve,theme:d})}),m&&(0,T.jsx)(C,{action:m.prompt.action,delaySeconds:m.prompt.delaySeconds,hits:m.prompt.hits,onCancel:()=>{m.resolve(!1),h(null)},onConfirm:()=>{m.resolve(!0),h(null)},permanent:m.prompt.permanent},m.id),(0,T.jsx)(x,{}),(0,T.jsx)(S,{}),(0,T.jsx)(o,{})]})}var O=l.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,mt=l.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,k=l.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,ht=l.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gt=l.div`
    display: flex;
    flex-shrink: 0;
`,_t=l.button`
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
`,vt=l.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{pt as PickerWindow};