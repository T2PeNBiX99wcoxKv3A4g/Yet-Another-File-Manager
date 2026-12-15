import{D as e,F as t,J as n,Qt as r,St as i,Tt as ee,_ as te,_n as a,b as ne,bn as re,cn as ie,en as ae,fn as o,gn as s,ln as c,r as l,rn as oe,u as se,ut as ce,x as u,y as le}from"./panel-BdA7hLwv.js";import{R as d,U as ue,_t as f,b as de,et as fe,h as pe,i as me,p as he,r as ge,w as _e,x as p}from"./files-VJ5wyr_b.js";import{Dt as ve,G as ye,Q as m,St as h,Vt as g,Zt as be,et as _,gt as xe,i as v,q as Se,tt as y,vt as Ce,wt as b,xt as we,zt as x}from"./scrollbars-Xjvn2h10.js";import{R as Te,T as Ee,_ as De,c as Oe,f as S,h as ke,l as C,m as Ae,o as je,p as w,s as Me,u as Ne,w as Pe}from"./main-icr46b2h.js";import{V as Fe}from"./share-4RAmcWkW.js";import{g as Ie,h as Le,u as Re}from"./operations-52uc2B8q.js";import{a as ze,s as Be}from"./grouping-JTvu2ALL.js";import{l as Ve,s as He}from"./storage-BjM9bpSD.js";import{r as Ue,t as We}from"./dialog-BGutcUP4.js";import{t as Ge}from"./GalleryView-_4CcN3t-.js";import{t as Ke}from"./OverviewView-BVkSjtA_.js";var T=re(a(),1),qe=be();function Je(e,t){let n=new Map(t.map(e=>[x(e.path),e]));return t.every(t=>e.some(e=>x(e.fullPath)===x(t.path)))?e.map(e=>{let t=n.get(x(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var E=c();function D({initial:r=``,mode:te=`folder`,multiple:a=!1,extensions:re,types:ae,typeIndex:s=0,inline:c=!1,places:l,fileView:oe,showImages:se,save:f=!1,initialName:h=``,defaultExtension:be=``,lastExtension:_=``,theme:xe,onCancel:v,onSelect:Se}){let y=ie(),Ce=ke(),we=ze(`picker`),S=te===`file`,C=re??[],w=ae??[],We=be.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,dt]=(0,T.useState)(()=>{if(w.length===0)return C.length===0?`all`:`supported`;let e=e=>e.length===0?-1:w.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(s>=2&&s<=w.length)return s-1;let t=e(We);if(t>=0)return t;let n=h.lastIndexOf(`.`),r=n>0?e([h.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:s>=1&&s<=w.length?s-1:0}),ft=typeof D==`number`?w[D]??null:null,k=typeof D==`number`?ft?.extensions??[]:D===`supported`?C:[],pt=typeof D==`number`?D+1:0,A=(e,t=pt)=>Se(e,t,k[0]??``),mt=e=>w.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ht=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},gt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:mt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},_t=e=>{dt(e),W(t=>gt(t,typeof e==`number`?w[e]??null:null))},[j,M]=(0,T.useState)(r),[N,P]=(0,T.useState)(null),[vt,yt]=(0,T.useState)(!0),[bt,xt]=(0,T.useState)(null),[F,I]=(0,T.useState)(()=>new Set),[L,St]=(0,T.useState)(l??[]),[Ct,wt]=(0,T.useState)([]),[Tt,Et]=(0,T.useState)([]),[R,z]=(0,T.useState)([]),[B,V]=(0,T.useState)([]),[H,U]=(0,T.useState)(null),[Dt,W]=(0,T.useState)(()=>{let e=k[0]??``,t=h.lastIndexOf(`.`);return e.length===0||t<=0?h:mt(h.slice(t).toLowerCase())?h.slice(0,t)+e:h}),[G,Ot]=(0,T.useState)(null),[kt,At]=(0,T.useState)(`files`),[jt,Mt]=(0,T.useState)(0),[K,q]=(0,T.useState)(He),[Nt,Pt]=(0,T.useState)(0),[Ft,It]=(0,T.useState)(0),[Lt,Rt]=(0,T.useState)(0),[zt,Bt]=(0,T.useState)(null),[Vt,Ht]=(0,T.useState)(null),[Ut,Wt]=(0,T.useState)(0),[J,Gt]=(0,T.useState)(null),[Kt,qt]=(0,T.useState)(()=>me().imageStripHeight);(0,T.useEffect)(()=>{ue().then(Gt,()=>Gt(null))},[]),(0,T.useEffect)(()=>{l?St(l):de().then(St,()=>St([]))},[l]),(0,T.useEffect)(()=>{pe().then(wt,()=>wt([])),p().then(Et,()=>Et([]))},[]),(0,T.useEffect)(()=>{let e=!0;return yt(!0),xt(null),I(new Set),f||W(S?``:b(j)),he(j||void 0,!0).then(t=>{e&&(P(t),M(t.path),f||W(S?``:b(t.path)),yt(!1))},t=>{e&&(xt(ve(t)),yt(!1))}),()=>{e=!1}},[j,jt,S]),(0,T.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Pt(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),It(0)):v();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Jt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Yt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Pt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||mn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,T.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Jt()):(e.button===4||e.button===9)&&(e.preventDefault(),Yt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&x(t)!==x(j)&&(z(e=>[...e,j]),V([]),At(`files`),M(t))},Jt=()=>{let e=R.at(-1);e!==void 0&&(z(e=>e.slice(0,-1)),V(e=>[j,...e]),M(e))},Yt=()=>{let e=B[0];e!==void 0&&(V(e=>e.slice(1)),z(e=>[...e,j]),M(e))},Xt=(e,t)=>{if(e===`back`){let e=R[t];if(e===void 0)return;z(R.slice(0,t)),V([...R.slice(t+1),j,...B]),M(e);return}let n=B[t];n!==void 0&&(z([...R,j,...B.slice(0,t)]),V(B.slice(t+1)),M(n))};(0,T.useEffect)(()=>{if(o.available)return Te(`picker.navigation`,e=>{switch(e?.direction){case`back`:Jt();break;case`forward`:Yt()}})});let X=N?.path??j,Zt=N?.parent??(j?g(j):null),Qt=(0,T.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,T.useEffect)(()=>{o.available&&X&&o.send({type:`fs.watch`,payload:{paths:[X],owner:Qt}})},[X,Qt]),(0,T.useEffect)(()=>{if(o.available)return()=>o.send({type:`fs.watch`,payload:{paths:[],owner:Qt}})},[Qt]),(0,T.useEffect)(()=>{if(!o.available||!X)return;let e=X;return Te(`fs.measure`,t=>{typeof t?.path==`string`&&x(t.path)===x(e)&&fe(e).then(({sizes:t,counts:n})=>{P(r=>r&&x(r.path)===x(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let $t=(0,T.useRef)(N);$t.current=N;let en=e=>{let t=$t.current?.entries;return!t||!Je(t,e)?!1:(P(t=>{let n=t?Je(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,T.useEffect)(()=>{if(o.available&&X)return Te(`fs.changed`,e=>{typeof e?.path==`string`&&x(e.path)===x(X)&&(e.entries&&e.entries.length>0&&en(e.entries)||he(X,!0,!1,0,void 0,void 0,!0).then(e=>{P(e);let t=new Set(e.entries.map(e=>e.fullPath));I(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let tn=(N?.entries??[]).filter(e=>e.isDirectory||S&&(k.length===0||k.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),nn=N?{...N,entries:tn}:null,rn=K.open&&K.query.length>0,Z=(0,T.useMemo)(()=>rn?tn.filter(e=>Ve(e.name,K)).map(e=>e.fullPath):[],[rn,tn,K]);(0,T.useEffect)(()=>{It(0)},[K.query,K.matchCase,K.regex,N?.path]);let an=Z.length===0?-1:Math.min(Ft,Z.length-1),on=(0,T.useMemo)(()=>({...K,currentPath:an>=0?Z[an]:null}),[K,an,Z]),Q=J?.defaultView??me(),sn=oe??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},cn=(se??Q.showImages)&&sn.mode===`list`,ln=!S||k.length===0,un=F.size===1?[...F][0]:null,dn=un!==null&&(N?.entries.find(e=>e.fullPath===un)?.isDirectory??!1),fn=!f&&ln&&(dn||F.size===0&&Dt.trim().length===0),$=Dt.trim(),pn=$.length>0?Xe($)?$:Ye(X,$):null,mn=()=>{if(vt||bt)return;if(f){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Ee(y(`the_file_name_is_not_valid`));return}let t=k[0]??We[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Xe(e)?e+n:Ye(X,e+n);Re([r]).then(e=>{if(!e[0]?.exists){A([r]);return}let t=N?.entries.find(e=>x(e.fullPath)===x(r));Ot({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>A([r]));return}let e=a?[...F]:[...F].slice(0,1);e.length>0?A(e):pn!==null&&$!==b(X)?A([pn]):ln&&X&&Se([X])},hn=(0,T.useCallback)(e=>{I(new Set(e));let t=e.length===1&&(g(e[0])!==X||N?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!f&&a&&e.length>1?W(e.map(e=>`"${b(e)}"`).join(`, `)):e.length===1&&!(f&&t)?W(b(e[0])):f||W(e.length===0&&!S?b(X):``)},[X,S,N,a,f]),gn=e=>{e.length!==0&&(f?W(b(e[0])):A(e))},_n=e=>{N?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):_e(e)},vn=e=>{N?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):f?W(b(e)):S&&A([e])},yn=e=>W(e),bn=async e=>{let t=zt;if(Bt(null),!t||!X)return;let n=e===null?await Ie(X):await Le(X,e);n.ok&&n.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&dt(`all`),Mt(e=>e+1),window.setTimeout(()=>{Ht(n.path),Wt(e=>e+1)},120))},xn=()=>{q(e=>({...e,open:!0})),Pt(e=>e+1)},Sn=!f&&a&&F.size>1,Cn=e=>{It(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},wn=t=>(0,E.jsxs)(it,{children:[(0,E.jsxs)(at,{children:[(0,E.jsx)(ot,{children:y(S||f?`file_name`:`folder_3`)}),(0,E.jsx)(st,{onChange:e=>t(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),mn())},placeholder:Sn?y(`count_items_selected`,{count:F.size}):void 0,readOnly:Sn,spellCheck:!1,value:Dt}),S&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(ot,{children:y(`files_of_type`)}),(0,E.jsx)(ye,{onChange:e=>_t(e===`all`||e===`supported`?e:Number(e)),options:w.length>0?[...w.map((e,t)=>({value:String(t),label:ht(e)})),{value:`all`,label:`${y(`all_files`)} (*.*)`}]:[...C.length>0?[{value:`supported`,label:`${y(`supported_files`)} (${C.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${y(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,E.jsxs)(ct,{children:[(0,E.jsx)(lt,{onClick:v,type:`button`,children:y(`cancel`)}),(0,E.jsxs)(ut,{disabled:vt||bt!==null||(f?$.length===0:F.size===0&&$.length===0&&!ln),onClick:mn,type:`button`,children:[(0,E.jsx)(e,{size:12}),f?y(`save_as`):Sn?y(`select_count_files`,{count:F.size}):y(fn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,E.jsx)(Ne,{conflicts:[{source:G.path,destination:G.path,name:b(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:Ze(G.path)}],defaultAction:J?.conflictDefaultAction??d().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;Ot(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ye(X,e);Re([t]).then(e=>{if(!e[0]?.exists){A([t]);return}let n=N?.entries.find(e=>x(e.fullPath)===x(t));Ot({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>A([t]))}else A([t])}},remember:J?.conflictRememberChoice??d().conflictRememberChoice,subtitle:y(`an_entry_with_that_name_already_exists`),title:y(`overwrite`)}),H&&(0,E.jsx)(Be,{items:H.direction===`back`?[...R].reverse().map((e,t)=>({label:Ce(e),icon:(0,E.jsx)(Ae,{location:e}),tooltip:e,onSelect:()=>{U(null),Xt(`back`,R.length-1-t)}})):B.map((e,t)=>({label:Ce(e),icon:(0,E.jsx)(Ae,{location:e}),tooltip:e,onSelect:()=>{U(null),Xt(`forward`,t)}})),onClose:()=>U(null),x:H.x,y:H.y})]}),Tn=(0,E.jsxs)(Qe,{$inline:c,role:`dialog`,"aria-modal":!c,children:[!c&&(0,E.jsxs)($e,{children:[(0,E.jsxs)(et,{children:[(0,E.jsx)(n,{size:16}),y(f?`save_as`:S?`choose_a_file`:`choose_a_folder`)]}),(0,E.jsx)(m,{onClick:v,title:y(`cancel`),type:`button`,children:(0,E.jsx)(t,{size:12})})]}),(0,E.jsxs)(tt,{children:[(0,E.jsx)(je,{activeKind:kt===`overview`?`home`:kt===`gallery`?`gallery`:`files`,currentPath:X,drives:Ct,hiddenPanels:[`share`],hiddenViews:S?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:L.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(I(new Set),W(S?``:b(X)),At(`overview`)):e===`gallery`&&S&&(I(new Set),W(``),At(`gallery`))},places:L,recent:Tt,recentLimit:10}),(0,E.jsx)(nt,{children:kt===`overview`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Ke,{drives:Ct,theme:xe,historyVersion:0,homePath:L.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:S?e=>A([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:hn,places:L,readOnly:!0,recent:Tt,recentLimit:10,visibilityVersion:0}),wn(W)]}):kt===`gallery`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Ge,{onPick:e=>A([e]),onSelectionChange:hn,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,view:{...ge(),columns:[]}}),wn(W)]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(rt,{children:[(0,E.jsx)(O,{disabled:R.length===0,onClick:Jt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:y(`back`),type:`button`,children:(0,E.jsx)(le,{})}),(0,E.jsx)(O,{disabled:B.length===0,onClick:Yt,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:y(`forward`),type:`button`,children:(0,E.jsx)(ne,{})}),(0,E.jsx)(O,{disabled:!Zt,onClick:()=>Zt&&Y(Zt),title:y(`up_one_level`),type:`button`,children:(0,E.jsx)(u,{})}),(0,E.jsx)(Me,{onNavigate:Y,path:X}),(0,E.jsx)(O,{onClick:e=>Bt({x:e.clientX,y:e.clientY}),title:y(`new_folder_or_file`),type:`button`,children:(0,E.jsx)(i,{})}),(0,E.jsx)(O,{onClick:xn,title:y(`search`),type:`button`,children:(0,E.jsx)(ee,{})}),we.available&&(0,E.jsx)(O,{onClick:e=>we.open(e.clientX,e.clientY),title:y(`selection_menu`),type:`button`,children:(0,E.jsx)(ce,{})})]}),K.open&&(0,E.jsx)(Oe,{current:an,focusToken:Nt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),It(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Cn(1),onPrevious:()=>Cn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>Rt(e=>e+1)}),(0,E.jsx)(De,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??d().confirmDelete,enableShortcuts:!0,error:bt,find:on,selectMatchesToken:Lt,imageStripHeight:Kt,loading:vt,listing:nn,onImageStripHeight:qt,onOpen:vn,onOpenExternally:_n,onOpenFile:vn,onSelectEntry:gn,onRefresh:()=>Mt(e=>e+1),onSelectionChange:hn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??d().openOnSingleClick,refreshToken:jt,pendingRename:Vt,pendingRenameToken:Ut,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,showDetails:!1,showImages:cn,singleSelect:!a,view:sn}),wn(yn)]})})]}),zt&&(0,E.jsx)(Pe,{creationOnly:!0,directory:X,menu:{x:zt.x,y:zt.y,paths:[],background:!0},onClose:()=>Bt(null),onCreateFile:S?e=>void bn(e):void 0,onCreateFolder:()=>void bn(null),shortcuts:Fe()})]});return c?Tn:(0,qe.createPortal)((0,E.jsx)(Ue,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&v()},children:Tn}),document.body)}function Ye(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Xe(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Ze(e){let t=b(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Qe=s.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:l}
    ${({$inline:e})=>e?``:se}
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
`,O=s.button`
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
`,st=s(Se)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ct=s(We)`
    gap: 7px;
`,lt=s(_)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,ut=s(y)`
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
`;function dt(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function ft({mode:e,save:n=!1,multiple:i,extensions:ee,types:a,typeIndex:ne=0,initial:re,initialName:s=``,defaultExtension:c=``,lastExtension:l=``}){let se=ie(),ce=oe(),[u,le]=(0,T.useState)(null),d=r(Ce(u?.themeMode)),[de,fe]=(0,T.useState)({}),[pe,he]=(0,T.useState)(null),[ge,_e]=(0,T.useState)(null),[p,ve]=(0,T.useState)(null),ye=(0,T.useRef)(0);(0,T.useEffect)(()=>{o.send({type:`app.ready`})},[]),(0,T.useEffect)(()=>(f(e=>new Promise(t=>{ve({id:++ye.current,prompt:e,resolve:t})})),()=>f(null)),[]),(0,T.useEffect)(()=>{ue().then(le,()=>void 0)},[]),(0,T.useEffect)(()=>{xe(u?.accentColor,u?.secondaryColor,d)},[u?.accentColor,u?.secondaryColor,d]),(0,T.useEffect)(()=>{h(u?.timeFormat,u?.timeFormatPattern),we(u?.relativeTime,u?.relativeTimeWindowMinutes)},[u?.timeFormat,u?.timeFormatPattern,u?.relativeTime,u?.relativeTimeWindowMinutes]);let m=u?.defaultView??me(),g={mode:de.mode??m.mode,iconSize:de.iconSize??m.iconSize,gridSize:de.gridSize??m.gridSize,sort:`name`,sortDescending:!1,columns:pe??m.columns??[`type`,`size`,`modified`]},be=e=>fe(t=>({...t,...e}));return(0,E.jsxs)(k,{children:[(0,E.jsxs)(pt,{children:[(0,E.jsx)(A,{children:(0,E.jsx)(te,{size:17})}),(0,E.jsx)(mt,{...ce,children:se(n?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,E.jsx)(v,{defaults:me(),onChange:be,onColumns:he,onShowImages:_e,showImages:ge??m.showImages,view:g}),(0,E.jsx)(ht,{children:(0,E.jsx)(gt,{onClick:()=>o.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:se(`cancel`),type:`button`,children:(0,E.jsx)(t,{size:12})})})]}),(0,E.jsx)(_t,{children:(0,E.jsx)(D,{extensions:ee,types:dt(a),typeIndex:ne,initial:re,initialName:s,defaultExtension:c,lastExtension:l,inline:!0,mode:e,multiple:i,onCancel:()=>o.send({type:`pick.cancel`}),onSelect:(e,t,n)=>o.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:n,showImages:ge??m.showImages,fileView:g,theme:d})}),p&&(0,E.jsx)(w,{action:p.prompt.action,delaySeconds:p.prompt.delaySeconds,hits:p.prompt.hits,onCancel:()=>{p.resolve(!1),ve(null)},onConfirm:()=>{p.resolve(!0),ve(null)},permanent:p.prompt.permanent},p.id),(0,E.jsx)(S,{}),(0,E.jsx)(C,{}),(0,E.jsx)(ae,{})]})}var k=s.div`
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
`,A=s.span`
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