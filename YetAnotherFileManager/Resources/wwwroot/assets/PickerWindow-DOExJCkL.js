import{$t as e,Ct as t,D as n,Et as r,F as i,J as a,_ as o,a as s,b as ee,cn as te,fn as c,gn as l,ln as ne,r as u,rn as re,tn as d,u as ie,ut as ae,vn as oe,x as se,xn as f,y as p}from"./panel-DHniPmvt.js";import{E as ce,J as le,Mt as m,T as ue,U as h,a as g,b as de,k as fe,o as pe,st as me,v as he}from"./files-xvOp7v2F.js";import{a as ge,n as _}from"./fonts-Ce1pRD9y.js";import{A as _e,F as ve,G as v,I as y,N as b,a as x,g as S,l as C,m as w,p as ye,r as be,u as xe,y as Se}from"./theme-g_Z5L8NQ.js";import{V as Ce}from"./share-BDIwL7Fr.js";import{b as we,i as Te,m as Ee,y as De}from"./dialogs-FabxW6aj.js";import{a as T,c as Oe,f as ke,i as Ae,l as E,n as je,o as Me,r as Ne,s as D,t as Pe,u as Fe}from"./Sidebar-Dp_b55wT.js";import{a as Ie,s as Le}from"./grouping-O5f-BXcH.js";import{l as Re,s as ze}from"./storage-CkBbTi8e.js";import{i as Be,r as Ve,t as He}from"./buttons-xH7fMa9M.js";import{r as Ue,t as O}from"./dialog-Cn8f14U1.js";import{n as We}from"./inputs-BtFQAFmC.js";import{r as Ge}from"./PathIcon-C-BpQkJ3.js";import{t as Ke}from"./FileList-CEPWtsjZ.js";import{t as qe}from"./GalleryView-fVFCzvDx.js";import{t as Je}from"./OverviewView-CjFvLLTs.js";import{s as Ye}from"./viewColumns-BA4lPF6Z.js";import{t as k}from"./ViewMenu-DKxDtuF_.js";var A=f(oe(),1),Xe=v();function Ze(e,t){let n=new Map(t.map(e=>[b(e.path),e]));return t.every(t=>e.some(e=>b(e.fullPath)===b(t.path)))?e.map(e=>{let t=n.get(b(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var j=ne();function Qe({initial:e=``,mode:o=`folder`,multiple:s=!1,extensions:l,types:ne,typeIndex:u=0,inline:re=!1,places:d,fileView:ie,showImages:oe,save:f=!1,initialName:m=``,defaultExtension:ge=``,lastExtension:_=``,theme:v,platform:y,onCancel:x,onSelect:C}){let w=te(),ye=ke(),be=Ie(`picker`),T=o===`file`,Oe=l??[],E=ne??[],Ne=ge.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,Be]=(0,A.useState)(()=>{if(E.length===0)return Oe.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(u>=2&&u<=E.length)return u-1;let t=e(Ne);if(t>=0)return t;let n=m.lastIndexOf(`.`),r=n>0?e([m.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:u>=1&&u<=E.length?u-1:0}),Ve=typeof D==`number`?E[D]??null:null,O=typeof D==`number`?Ve?.extensions??[]:D===`supported`?Oe:[],We=typeof D==`number`?D+1:0,k=(e,t=We)=>C(e,t,O[0]??``),Qe=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ht=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},gt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:Qe(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},_t=e=>{Be(e),W(t=>gt(t,typeof e==`number`?E[e]??null:null))},[N,P]=(0,A.useState)(e),[F,I]=(0,A.useState)(null),[vt,yt]=(0,A.useState)(!0),[bt,xt]=(0,A.useState)(null),[L,R]=(0,A.useState)(()=>new Set),[St,Ct]=(0,A.useState)(d??[]),[wt,Tt]=(0,A.useState)([]),[Et,Dt]=(0,A.useState)([]),[z,B]=(0,A.useState)([]),[V,H]=(0,A.useState)([]),[Ot,U]=(0,A.useState)(null),[kt,W]=(0,A.useState)(()=>{let e=O[0]??``,t=m.lastIndexOf(`.`);return e.length===0||t<=0?m:Qe(m.slice(t).toLowerCase())?m.slice(0,t)+e:m}),[G,At]=(0,A.useState)(null),[jt,Mt]=(0,A.useState)(`files`),[Nt,Pt]=(0,A.useState)(0),[K,q]=(0,A.useState)(ze),[Ft,It]=(0,A.useState)(0),[Lt,Rt]=(0,A.useState)(0),[zt,Bt]=(0,A.useState)(0),[Vt,Ht]=(0,A.useState)(null),[Ut,Wt]=(0,A.useState)(null),[Gt,Kt]=(0,A.useState)(0),[J,qt]=(0,A.useState)(null),[Jt,Yt]=(0,A.useState)(()=>pe().imageStripHeight);(0,A.useEffect)(()=>{le().then(qt,()=>qt(null))},[]),(0,A.useEffect)(()=>{d?Ct(d):ue().then(Ct,()=>Ct([]))},[d]),(0,A.useEffect)(()=>{de().then(Tt,()=>Tt([])),ce().then(Dt,()=>Dt([]))},[]),(0,A.useEffect)(()=>{let e=!0;return yt(!0),xt(null),R(new Set),f||W(T?``:S(N)),he(N||void 0,!0).then(t=>{e&&(I(t),P(t.path),f||W(T?``:S(t.path)),yt(!1))},t=>{e&&(xt(Se(t)),yt(!1))}),()=>{e=!1}},[N,Nt,T]),(0,A.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),It(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Rt(0)):x();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Xt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Zt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),It(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||gn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,A.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Xt()):(e.button===4||e.button===9)&&(e.preventDefault(),Zt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&b(t)!==b(N)&&(B(e=>[...e,N]),H([]),Mt(`files`),P(t))},Xt=()=>{let e=z.at(-1);e!==void 0&&(B(e=>e.slice(0,-1)),H(e=>[N,...e]),P(e))},Zt=()=>{let e=V[0];e!==void 0&&(H(e=>e.slice(1)),B(e=>[...e,N]),P(e))},Qt=(e,t)=>{if(e===`back`){let e=z[t];if(e===void 0)return;B(z.slice(0,t)),H([...z.slice(t+1),N,...V]),P(e);return}let n=V[t];n!==void 0&&(B([...z,N,...V.slice(0,t)]),H(V.slice(t+1)),P(n))};(0,A.useEffect)(()=>{if(c.available)return xe(`picker.navigation`,e=>{switch(e?.direction){case`back`:Xt();break;case`forward`:Zt()}})});let X=F?.path??N,$t=F?.parent??(N?ve(N):null),en=(0,A.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,A.useEffect)(()=>{c.available&&X&&c.send({type:`fs.watch`,payload:{paths:[X],owner:en}})},[X,en]),(0,A.useEffect)(()=>{if(c.available)return()=>c.send({type:`fs.watch`,payload:{paths:[],owner:en}})},[en]),(0,A.useEffect)(()=>{if(!c.available||!X)return;let e=X;return xe(`fs.measure`,t=>{typeof t?.path==`string`&&b(t.path)===b(e)&&me(e).then(({sizes:t,counts:n})=>{I(r=>r&&b(r.path)===b(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let tn=(0,A.useRef)(F);tn.current=F;let nn=e=>{let t=tn.current?.entries;return!t||!Ze(t,e)?!1:(I(t=>{let n=t?Ze(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,A.useEffect)(()=>{if(c.available&&X)return xe(`fs.changed`,e=>{typeof e?.path==`string`&&b(e.path)===b(X)&&(e.entries&&e.entries.length>0&&nn(e.entries)||he(X,!0,!1,0,void 0,void 0,!0).then(e=>{I(e);let t=new Set(e.entries.map(e=>e.fullPath));R(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let rn=(F?.entries??[]).filter(e=>e.isDirectory||T&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),an=F?{...F,entries:rn}:null,on=K.open&&K.query.length>0,Z=(0,A.useMemo)(()=>on?rn.filter(e=>Re(e.name,K)).map(e=>e.fullPath):[],[on,rn,K]);(0,A.useEffect)(()=>{Rt(0)},[K.query,K.matchCase,K.regex,F?.path]);let sn=Z.length===0?-1:Math.min(Lt,Z.length-1),cn=(0,A.useMemo)(()=>({...K,currentPath:sn>=0?Z[sn]:null}),[K,sn,Z]),Q=J?.defaultView??pe(),ln=ie??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},un=(oe??Q.showImages)&&ln.mode===`list`,dn=!T||O.length===0,fn=L.size===1?[...L][0]:null,pn=fn!==null&&(F?.entries.find(e=>e.fullPath===fn)?.isDirectory??!1),mn=!f&&dn&&(pn||L.size===0&&kt.trim().length===0),$=kt.trim(),hn=$.length>0?et($)?$:$e(X,$):null,gn=()=>{if(vt||bt)return;if(f){let e=$;if(e.length===0)return;if(!_e(e,y)){Te(w(`the_file_name_is_not_valid`));return}let t=O[0]??Ne[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=et(e)?e+n:$e(X,e+n);Ee([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=F?.entries.find(e=>b(e.fullPath)===b(r));At({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=s?[...L]:[...L].slice(0,1);e.length>0?k(e):hn!==null&&$!==S(X)?k([hn]):dn&&X&&C([X])},_n=(0,A.useCallback)(e=>{R(new Set(e));let t=e.length===1&&(ve(e[0])!==X||F?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!f&&s&&e.length>1?W(e.map(e=>`"${S(e)}"`).join(`, `)):e.length===1&&!(f&&t)?W(S(e[0])):f||W(e.length===0&&!T?S(X):``)},[X,T,F,s,f]),vn=e=>{e.length!==0&&(f?W(S(e[0])):k(e))},yn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):fe(e)},bn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):f?W(S(e)):T&&k([e])},xn=e=>W(e),Sn=async(e,t=!1)=>{let n=Vt;if(Ht(null),!n||!X)return;let r=e===null?await we(X,t):await De(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&Be(`all`),Pt(e=>e+1),window.setTimeout(()=>{Wt(r.path),Kt(e=>e+1)},120))},Cn=()=>{q(e=>({...e,open:!0})),It(e=>e+1)},wn=!f&&s&&L.size>1,Tn=e=>{Rt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},En=e=>(0,j.jsxs)(ct,{children:[(0,j.jsxs)(lt,{children:[(0,j.jsx)(ut,{children:w(T||f?`file_name`:`folder_3`)}),(0,j.jsx)(dt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),gn())},placeholder:wn?w(`count_items_selected`,{count:L.size}):void 0,readOnly:wn,spellCheck:!1,value:kt}),T&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(ut,{children:w(`files_of_type`)}),(0,j.jsx)(Ye,{onChange:e=>_t(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:ht(e)})),{value:`all`,label:`${w(`all_files`)} (*.*)`}]:[...Oe.length>0?[{value:`supported`,label:`${w(`supported_files`)} (${Oe.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${w(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,j.jsxs)(ft,{children:[(0,j.jsx)(pt,{onClick:x,type:`button`,children:w(`cancel`)}),(0,j.jsxs)(mt,{disabled:vt||bt!==null||(f?$.length===0:L.size===0&&$.length===0&&!dn),onClick:gn,type:`button`,children:[(0,j.jsx)(n,{size:12}),f?w(`save_as`):wn?w(`select_count_files`,{count:L.size}):w(mn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,j.jsx)(Me,{conflicts:[{source:G.path,destination:G.path,name:S(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:tt(G.path)}],defaultAction:J?.conflictDefaultAction??h().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;At(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=$e(X,e);Ee([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=F?.entries.find(e=>b(e.fullPath)===b(t));At({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:J?.conflictRememberChoice??h().conflictRememberChoice,subtitle:w(`an_entry_with_that_name_already_exists`),title:w(`overwrite`)}),Ot&&(0,j.jsx)(Le,{items:Ot.direction===`back`?[...z].reverse().map((e,t)=>({label:ye(e),icon:(0,j.jsx)(Fe,{location:e}),tooltip:e,onSelect:()=>{U(null),Qt(`back`,z.length-1-t)}})):V.map((e,t)=>({label:ye(e),icon:(0,j.jsx)(Fe,{location:e}),tooltip:e,onSelect:()=>{U(null),Qt(`forward`,t)}})),onClose:()=>U(null),x:Ot.x,y:Ot.y})]}),Dn=(0,j.jsxs)(nt,{$inline:re,role:`dialog`,"aria-modal":!re,children:[!re&&(0,j.jsxs)(rt,{children:[(0,j.jsxs)(it,{children:[(0,j.jsx)(a,{size:16}),w(f?`save_as`:T?`choose_a_file`:`choose_a_folder`)]}),(0,j.jsx)(He,{onClick:x,title:w(`cancel`),type:`button`,children:(0,j.jsx)(i,{size:12})})]}),(0,j.jsxs)(at,{children:[(0,j.jsx)(Pe,{activeKind:jt===`overview`?`home`:jt===`gallery`?`gallery`:`files`,currentPath:X,drives:wt,hiddenPanels:[`share`],hiddenViews:T?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:St.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(R(new Set),W(T?``:S(X)),Mt(`overview`)):e===`gallery`&&T&&(R(new Set),W(``),Mt(`gallery`))},places:St,recent:Et,recentLimit:10}),(0,j.jsx)(ot,{children:jt===`overview`?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Je,{drives:wt,theme:v,historyVersion:0,homePath:St.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:T?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:_n,places:St,platform:y,readOnly:!0,recent:Et,recentLimit:10,visibilityVersion:0}),En(W)]}):jt===`gallery`?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(qe,{onPick:e=>k([e]),onSelectionChange:_n,platform:y,showCheckboxes:J?.showCheckboxes??h().showCheckboxes,view:{...g(),columns:[]}}),En(W)]}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(st,{children:[(0,j.jsx)(M,{disabled:z.length===0,onClick:Xt,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:w(`back`),type:`button`,children:(0,j.jsx)(p,{})}),(0,j.jsx)(M,{disabled:V.length===0,onClick:Zt,onContextMenu:e=>{if(V.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:w(`forward`),type:`button`,children:(0,j.jsx)(ee,{})}),(0,j.jsx)(M,{disabled:!$t,onClick:()=>$t&&Y($t),title:w(`up_one_level`),type:`button`,children:(0,j.jsx)(se,{})}),(0,j.jsx)(je,{onNavigate:Y,path:X}),(0,j.jsx)(M,{onClick:e=>Ht({x:e.clientX,y:e.clientY}),title:w(`new_folder_or_file`),type:`button`,children:(0,j.jsx)(t,{})}),(0,j.jsx)(M,{onClick:Cn,title:w(`search`),type:`button`,children:(0,j.jsx)(r,{})}),be.available&&(0,j.jsx)(M,{onClick:e=>be.open(e.clientX,e.clientY),title:w(`selection_menu`),type:`button`,children:(0,j.jsx)(ae,{})})]}),K.open&&(0,j.jsx)(Ae,{current:sn,focusToken:Ft,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Rt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Tn(1),onPrevious:()=>Tn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>Bt(e=>e+1)}),(0,j.jsx)(Ke,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??h().confirmDelete,enableShortcuts:!0,error:bt,find:cn,selectMatchesToken:zt,imageStripHeight:Jt,loading:vt,listing:an,onImageStripHeight:Yt,onOpen:bn,onOpenExternally:yn,onOpenFile:bn,onSelectEntry:vn,onRefresh:()=>Pt(e=>e+1),onSelectionChange:_n,platform:y,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??h().openOnSingleClick,refreshToken:Nt,pendingRename:Ut,pendingRenameToken:Gt,showCheckboxes:J?.showCheckboxes??h().showCheckboxes,showDetails:!1,showImages:un,singleSelect:!s,view:ln}),En(xn)]})})]}),Vt&&(0,j.jsx)(Ge,{creationOnly:!0,directory:X,menu:{x:Vt.x,y:Vt.y,paths:[],background:!0},onClose:()=>Ht(null),onCreateFile:T?e=>void Sn(e):void 0,onCreateFolder:e=>void Sn(null,e),platform:y,shortcuts:Ce()})]});return re?Dn:(0,Xe.createPortal)((0,j.jsx)(Ue,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&x()},children:Dn}),document.body)}function $e(e,t){let n=y(e);return e.endsWith(n)?e+t:e+n+t}function et(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function tt(e){let t=S(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var nt=l.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:u}
    ${({$inline:e})=>e?``:ie}
`,rt=l.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,it=l.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,at=l.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,ot=l.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,st=l.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${s}
`,M=l.button`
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
`,ct=l.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${u}
`,lt=l.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ut=l.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,dt=l(We)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ft=l(O)`
    gap: 7px;
`,pt=l(Ve)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,mt=l(Be)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    border-color: transparent;
    background: var(--accent-gradient);
    color: var(--selection-ink, #fff);
    font-size: 11px;

    &:hover:not(:disabled) {
        border-color: transparent;
        color: var(--selection-ink, #fff);
        filter: brightness(1.08);
    }

    &:disabled {
        opacity: 0.4;
    }
`,ht=30,gt=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function _t(){let[e,t]=(0,A.useState)(null),n=C();return(0,A.useEffect)(()=>{if(!n||!c.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,c.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,te=window.outerHeight-window.innerHeight,c={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-te};t(e=>e&&gt(e,c)?e:c)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<ht||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function N(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function P({mode:t,save:n=!1,multiple:r,extensions:a,types:s,typeIndex:ee=0,initial:l,initialName:ne=``,defaultExtension:u=``,lastExtension:ie=``}){let ae=te(),oe=re(),se=Ne(),f=_t(),[p,ce]=(0,A.useState)(null),[ue,h]=(0,A.useState)(void 0),g=e(x(p?.themeMode)),[de,fe]=(0,A.useState)({}),[me,he]=(0,A.useState)(null),[_e,ve]=(0,A.useState)(null),[v,y]=(0,A.useState)(null),b=(0,A.useRef)(0);(0,A.useEffect)(()=>{c.send({type:`app.ready`})},[]),(0,A.useEffect)(()=>(m(e=>new Promise(t=>{y({id:++b.current,prompt:e,resolve:t})})),()=>m(null)),[]),(0,A.useEffect)(()=>{le().then(ce,()=>void 0),ge().then(e=>h(e.platform),()=>void 0)},[]),(0,A.useEffect)(()=>{be(p?.accentColor,p?.secondaryColor,g)},[p?.accentColor,p?.secondaryColor,g]),(0,A.useEffect)(()=>{_(p?.fonts)},[p?.fonts]),(0,A.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!p?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[p?.backgroundSource]),(0,A.useEffect)(()=>{w(p?.timeFormat,p?.timeFormatPattern),ye(p?.relativeTime,p?.relativeTimeWindowMinutes)},[p?.timeFormat,p?.timeFormatPattern,p?.relativeTime,p?.relativeTimeWindowMinutes]);let S=p?.defaultView??pe(),C={mode:de.mode??S.mode,iconSize:de.iconSize??S.iconSize,gridSize:de.gridSize??S.gridSize,sort:`name`,sortDescending:!1,columns:me??S.columns??[`type`,`size`,`modified`]},xe=e=>fe(t=>({...t,...e}));return(0,j.jsxs)(F,{$rounded:se,children:[(0,j.jsx)(E,{bounds:f,settings:p,theme:g}),(0,j.jsxs)(I,{children:[(0,j.jsx)(vt,{children:(0,j.jsx)(o,{size:17})}),(0,j.jsx)(yt,{...oe,children:ae(n?`save_as`:t===`file`?`choose_a_file`:`choose_a_folder`)}),(0,j.jsx)(k,{defaults:pe(),onChange:xe,onColumns:he,onShowImages:ve,showImages:_e??S.showImages,view:C}),(0,j.jsx)(bt,{children:(0,j.jsx)(xt,{onClick:()=>c.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ae(`cancel`),type:`button`,children:(0,j.jsx)(i,{size:12})})})]}),(0,j.jsx)(L,{children:(0,j.jsx)(Qe,{extensions:a,types:N(s),typeIndex:ee,initial:l,initialName:ne,defaultExtension:u,lastExtension:ie,inline:!0,mode:t,multiple:r,platform:ue,onCancel:()=>c.send({type:`pick.cancel`}),onSelect:(e,t,n)=>c.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:n,showImages:_e??S.showImages,fileView:C,theme:g})}),v&&(0,j.jsx)(Oe,{action:v.prompt.action,delaySeconds:v.prompt.delaySeconds,hits:v.prompt.hits,onCancel:()=>{v.resolve(!1),y(null)},onConfirm:()=>{v.resolve(!0),y(null)},permanent:v.prompt.permanent},v.id),(0,j.jsx)(D,{}),(0,j.jsx)(T,{}),(0,j.jsx)(d,{})]})}var F=l.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,I=l.header`
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    font-family: var(--font-title), var(--font-cjk);
    user-select: none;
    -webkit-user-select: none;

    html.has-wallpaper & {
        background: transparent;
        isolation: isolate;

        &::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -1;
            background: rgba(var(--bg-rgb), 0.5);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            pointer-events: none;
        }
    }
`,vt=l.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,yt=l.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bt=l.div`
    display: flex;
    flex-shrink: 0;
`,xt=l.button`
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
`,L=l.div`
    position: relative;
    z-index: 1;
    display: flex;
    flex: 1;
    min-height: 0;
    background: radial-gradient(1200px 650px at 12% -10%, rgba(var(--accent-secondary-rgb), 0.12), transparent 60%),
    radial-gradient(900px 520px at 110% 18%, rgba(var(--accent-rgb), 0.09), transparent 55%),
    linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-media) 100%);

    html.has-wallpaper & {
        background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.12), rgba(var(--bg-rgb), 0.3));
    }

    html.has-wallpaper[data-theme="light"] & {
        background: transparent;
    }
`;export{P as PickerWindow};