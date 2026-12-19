import{$t as e,D as t,E as n,En as r,F as i,O as a,Pt as o,U as s,Zt as c,_ as ee,_n as l,bn as u,f as d,gn as te,i as f,jt as ne,kn as p,nt as re,r as ie,t as m,tn as ae,u as h,vt as oe,w as g,wn as _}from"./buttons-Dfz650f-.js";import{B as se,D as ce,E as le,G as v,Pt as y,S as ue,X as de,b,c as fe,j as pe,lt as me,s as he,v as ge}from"./ConfirmDialog-Btn60Pnf.js";import{S as x,_ as _e,d as ve,f as ye,g as S,h as be,l as xe,m as Se,p as Ce,s as C,u as w,v as T,y as we}from"./main-42ywQiMa.js";import{H as E,I as Te,S as D,T as Ee,V as De,b as O,d as Oe,g as ke,h as k,l as Ae,rt as je,y as A,z as j}from"./scrollbars-C8Mm-Bs4.js";import{L as Me}from"./share-BwOHLDNs.js";import{b as Ne,i as Pe,m as Fe,y as Ie}from"./dialogs-Br6CQXax.js";import{a as Le,s as Re}from"./grouping-Bl9rekKp.js";import{l as ze,s as Be}from"./storage-Dw2S0k7E.js";import{r as Ve,t as He}from"./dialog-DbCYEBfP.js";import{n as M}from"./inputs-CT2x_gAu.js";import{u as Ue}from"./ssh-DV_S1tWn.js";import{t as We}from"./FileList-umBaQahS.js";import{t as Ge}from"./GalleryView-B3Otnfbz.js";import{t as Ke}from"./OverviewView-HDvpqyUH.js";import{t as qe}from"./SelectMenu-Cp3865hu.js";import{n as Je}from"./GridSortControls-C6003MPW.js";import{t as Ye}from"./ViewMenu-CTPtKYI1.js";var N=p(r(),1),Xe=je();function Ze(e,t){let n=new Map(t.map(e=>[j(e.path),e]));return t.every(t=>e.some(e=>j(e.fullPath)===j(t.path)))?e.map(e=>{let t=n.get(j(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var P=l();function Qe({initial:e=``,mode:r=`folder`,multiple:c=!1,extensions:ee,types:l,typeIndex:d=0,inline:f=!1,places:p,fileView:ie,showImages:ae,visibilityVersion:h=0,save:g=!1,initialName:_=``,defaultExtension:se=``,lastExtension:y=``,theme:ge,platform:x,onCancel:_e,onSelect:ve}){let S=te(),be=we(),Ce=Le(`picker`),C=r===`file`,E=ee??[],O=l??[],Oe=se.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[k,Ae]=(0,N.useState)(()=>{if(O.length===0)return E.length===0?`all`:`supported`;let e=e=>e.length===0?-1:O.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(d>=2&&d<=O.length)return d-1;let t=e(Oe);if(t>=0)return t;let n=_.lastIndexOf(`.`),r=n>0?e([_.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(y.length>0?[y.startsWith(`.`)?y.toLowerCase():`.${y}`.toLowerCase()]:[]);return i>=0?i:d>=1&&d<=O.length?d-1:0}),je=typeof k==`number`?O[k]??null:null,A=typeof k==`number`?je?.extensions??[]:k===`supported`?E:[],He=typeof k==`number`?k+1:0,M=(e,t=He)=>ve(e,t,A[0]??``),Ye=e=>O.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),Qe=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},ht=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:Ye(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},gt=e=>{Ae(e),W(t=>ht(t,typeof e==`number`?O[e]??null:null))},[I,L]=(0,N.useState)(e),[R,z]=(0,N.useState)(null),[_t,vt]=(0,N.useState)(!0),[yt,bt]=(0,N.useState)(null),[B,V]=(0,N.useState)(()=>new Set),[xt,St]=(0,N.useState)(p??[]),[Ct,wt]=(0,N.useState)([]),[Tt,Et]=(0,N.useState)([]),[H,Dt]=(0,N.useState)([]),[U,Ot]=(0,N.useState)([]),[kt,At]=(0,N.useState)(null),[jt,W]=(0,N.useState)(()=>{let e=A[0]??``,t=_.lastIndexOf(`.`);return e.length===0||t<=0?_:Ye(_.slice(t).toLowerCase())?_.slice(0,t)+e:_}),[G,Mt]=(0,N.useState)(null),[Nt,Pt]=(0,N.useState)(`files`),[Ft,It]=(0,N.useState)(0),[K,q]=(0,N.useState)(Be),[Lt,Rt]=(0,N.useState)(0),[zt,Bt]=(0,N.useState)(0),[Vt,Ht]=(0,N.useState)(0),[Ut,Wt]=(0,N.useState)(null),[Gt,Kt]=(0,N.useState)(null),[qt,Jt]=(0,N.useState)(0),[J,Yt]=(0,N.useState)(null),[Xt,Zt]=(0,N.useState)(()=>fe().imageStripHeight);(0,N.useEffect)(()=>{de().then(Yt,()=>Yt(null))},[]),(0,N.useEffect)(()=>{p?St(p):le().then(St,()=>St([]))},[p]),(0,N.useEffect)(()=>{ue().then(wt,()=>wt([])),ce().then(Et,()=>Et([]))},[]),(0,N.useEffect)(()=>{let e=!0;return vt(!0),bt(null),V(new Set),g||W(C?``:D(I)),b(I||void 0,!0).then(t=>{e&&(z(t),L(t.path),g||W(C?``:D(t.path)),vt(!1))},t=>{e&&(bt(Ee(t)),vt(!1))}),()=>{e=!1}},[I,Ft,C,h]),(0,N.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Rt(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Bt(0)):_e();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Qt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),$t();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Rt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||vn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,N.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Qt()):(e.button===4||e.button===9)&&(e.preventDefault(),$t())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&j(t)!==j(I)&&(Dt(e=>[...e,I]),Ot([]),Pt(`files`),L(t))},Qt=()=>{let e=H.at(-1);e!==void 0&&(Dt(e=>e.slice(0,-1)),Ot(e=>[I,...e]),L(e))},$t=()=>{let e=U[0];e!==void 0&&(Ot(e=>e.slice(1)),Dt(e=>[...e,I]),L(e))},en=(e,t)=>{if(e===`back`){let e=H[t];if(e===void 0)return;Dt(H.slice(0,t)),Ot([...H.slice(t+1),I,...U]),L(e);return}let n=U[t];n!==void 0&&(Dt([...H,I,...U.slice(0,t)]),Ot(U.slice(t+1)),L(n))};(0,N.useEffect)(()=>{if(u.available)return ke(`picker.navigation`,e=>{switch(e?.direction){case`back`:Qt();break;case`forward`:$t()}})});let X=R?.path??I,tn=R?.parent??(I?De(I):null),nn=(0,N.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,N.useEffect)(()=>{u.available&&X&&u.send({type:`fs.watch`,payload:{paths:[X],owner:nn}})},[X,nn]),(0,N.useEffect)(()=>{if(u.available)return()=>u.send({type:`fs.watch`,payload:{paths:[],owner:nn}})},[nn]),(0,N.useEffect)(()=>{if(!u.available||!X)return;let e=X;return ke(`fs.measure`,t=>{typeof t?.path==`string`&&j(t.path)===j(e)&&me(e).then(({sizes:t,counts:n})=>{z(r=>r&&j(r.path)===j(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let rn=(0,N.useRef)(R);rn.current=R;let an=e=>{let t=rn.current?.entries;return!t||!Ze(t,e)?!1:(z(t=>{let n=t?Ze(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,N.useEffect)(()=>{if(u.available&&X)return ke(`fs.changed`,e=>{typeof e?.path==`string`&&j(e.path)===j(X)&&(e.entries&&e.entries.length>0&&an(e.entries)||b(X,!0,!1,0,void 0,void 0,!0).then(e=>{z(e);let t=new Set(e.entries.map(e=>e.fullPath));V(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let on=(R?.entries??[]).filter(e=>e.isDirectory||C&&(A.length===0||A.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),sn=R?{...R,entries:on}:null,cn=K.open&&K.query.length>0,Z=(0,N.useMemo)(()=>cn?on.filter(e=>ze(e.name,K)).map(e=>e.fullPath):[],[cn,on,K]);(0,N.useEffect)(()=>{Bt(0)},[K.query,K.matchCase,K.regex,R?.path]);let ln=Z.length===0?-1:Math.min(zt,Z.length-1),un=(0,N.useMemo)(()=>({...K,currentPath:ln>=0?Z[ln]:null}),[K,ln,Z]),Q=J?.defaultView??fe(),dn=ie??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`],showListCategories:Q.showListCategories??!1,showGridCategories:Q.showGridCategories??!0},fn=(ae??Q.showImages)&&Je(dn.mode,R?.entries)===`list`,pn=!C||A.length===0,mn=B.size===1?[...B][0]:null,hn=mn!==null&&(R?.entries.find(e=>e.fullPath===mn)?.isDirectory??!1),gn=!g&&pn&&(hn||B.size===0&&jt.trim().length===0),$=jt.trim(),_n=$.length>0?et($)?$:$e(X,$):null,vn=()=>{if(_t||yt)return;if(g){let e=$;if(e.length===0)return;if(!Te(e,x)){Pe(S(`the_file_name_is_not_valid`));return}let t=A[0]??Oe[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=et(e)?e+n:$e(X,e+n);Fe([r]).then(e=>{if(!e[0]?.exists){M([r]);return}let t=R?.entries.find(e=>j(e.fullPath)===j(r));Mt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>M([r]));return}let e=c?[...B]:[...B].slice(0,1);e.length>0?M(e):_n!==null&&$!==D(X)?M([_n]):pn&&X&&ve([X])},yn=(0,N.useCallback)(e=>{V(new Set(e));let t=e.length===1&&(De(e[0])!==X||R?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!g&&c&&e.length>1?W(e.map(e=>`"${D(e)}"`).join(`, `)):e.length===1&&!(g&&t)?W(D(e[0])):g||W(e.length===0&&!C?D(X):``)},[X,C,R,c,g]),bn=e=>{e.length!==0&&(g?W(D(e[0])):M(e))},xn=e=>{R?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):pe(e)},Sn=e=>{R?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):g?W(D(e)):C&&M([e])},Cn=e=>W(e),wn=async(e,t=!1)=>{let n=Ut;if(Wt(null),!n||!X)return;let r=e===null?await Ne(X,t):await Ie(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&Ae(`all`),It(e=>e+1),window.setTimeout(()=>{Kt(r.path),Jt(e=>e+1)},120))},Tn=()=>{q(e=>({...e,open:!0})),Rt(e=>e+1)},En=!g&&c&&B.size>1,Dn=e=>{Bt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},On=e=>(0,P.jsxs)(ct,{children:[(0,P.jsxs)(lt,{children:[(0,P.jsx)(ut,{children:S(C||g?`file_name`:`folder_3`)}),(0,P.jsx)(dt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),vn())},placeholder:En?S(`count_items_selected`,{count:B.size}):void 0,readOnly:En,spellCheck:!1,value:jt}),C&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(ut,{children:S(`files_of_type`)}),(0,P.jsx)(qe,{onChange:e=>gt(e===`all`||e===`supported`?e:Number(e)),options:O.length>0?[...O.map((e,t)=>({value:String(t),label:Qe(e)})),{value:`all`,label:`${S(`all_files`)} (*.*)`}]:[...E.length>0?[{value:`supported`,label:`${S(`supported_files`)} (${E.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${S(`all_files`)} (*.*)`}],value:String(k)})]})]}),(0,P.jsxs)(ft,{children:[(0,P.jsx)(pt,{onClick:_e,type:`button`,children:S(`cancel`)}),(0,P.jsxs)(mt,{disabled:_t||yt!==null||(g?$.length===0:B.size===0&&$.length===0&&!pn),onClick:vn,type:`button`,children:[(0,P.jsx)(i,{size:12}),g?S(`save_as`):En?S(`select_count_files`,{count:B.size}):S(gn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,P.jsx)(Se,{conflicts:[{source:G.path,destination:G.path,name:D(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:tt(G.path)}],defaultAction:J?.conflictDefaultAction??v().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;Mt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=$e(X,e);Fe([t]).then(e=>{if(!e[0]?.exists){M([t]);return}let n=R?.entries.find(e=>j(e.fullPath)===j(t));Mt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>M([t]))}else M([t])}},remember:J?.conflictRememberChoice??v().conflictRememberChoice,subtitle:S(`an_entry_with_that_name_already_exists`),title:S(`overwrite`)}),kt&&(0,P.jsx)(Re,{items:kt.direction===`back`?[...H].reverse().map((e,t)=>({label:be(e),icon:(0,P.jsx)(T,{location:e}),tooltip:e,onSelect:()=>{At(null),en(`back`,H.length-1-t)}})):U.map((e,t)=>({label:be(e),icon:(0,P.jsx)(T,{location:e}),tooltip:e,onSelect:()=>{At(null),en(`forward`,t)}})),onClose:()=>At(null),x:kt.x,y:kt.y})]}),kn=(0,P.jsxs)(nt,{$inline:f,role:`dialog`,"aria-modal":!f,children:[!f&&(0,P.jsxs)(rt,{children:[(0,P.jsxs)(it,{children:[(0,P.jsx)(re,{size:16}),S(g?`save_as`:C?`choose_a_file`:`choose_a_folder`)]}),(0,P.jsx)(m,{onClick:_e,title:S(`cancel`),type:`button`,children:(0,P.jsx)(s,{size:12})})]}),(0,P.jsxs)(at,{children:[(0,P.jsx)(xe,{activeKind:Nt===`overview`?`home`:Nt===`gallery`?`gallery`:`files`,currentPath:X,drives:Ct,hiddenPanels:[`share`,`ssh`],hiddenViews:C?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:xt.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(V(new Set),W(C?``:D(X)),Pt(`overview`)):e===`gallery`&&C&&(V(new Set),W(``),Pt(`gallery`))},places:xt,recent:Tt,recentLimit:10}),(0,P.jsx)(ot,{children:Nt===`overview`?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Ke,{drives:Ct,theme:ge,historyVersion:0,homePath:xt.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:C?e=>M([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:yn,places:xt,platform:x,readOnly:!0,recent:Tt,recentLimit:10,visibilityVersion:h}),On(W)]}):Nt===`gallery`?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Ge,{onPick:e=>M([e]),onSelectionChange:yn,platform:x,showCheckboxes:J?.showCheckboxes??v().showCheckboxes,visibilityVersion:h,view:{...he(),columns:[]}}),On(W)]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(st,{children:[(0,P.jsx)(F,{disabled:H.length===0,onClick:Qt,onContextMenu:e=>{if(H.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();At({x:t.left,y:t.bottom+4,direction:`back`})},title:S(`back`),type:`button`,children:(0,P.jsx)(n,{})}),(0,P.jsx)(F,{disabled:U.length===0,onClick:$t,onContextMenu:e=>{if(U.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();At({x:t.left,y:t.bottom+4,direction:`forward`})},title:S(`forward`),type:`button`,children:(0,P.jsx)(t,{})}),(0,P.jsx)(F,{disabled:!tn,onClick:()=>tn&&Y(tn),title:S(`up_one_level`),type:`button`,children:(0,P.jsx)(a,{})}),(0,P.jsx)(w,{onNavigate:Y,path:X}),(0,P.jsx)(F,{onClick:e=>Wt({x:e.clientX,y:e.clientY}),title:S(`new_folder_or_file`),type:`button`,children:(0,P.jsx)(ne,{})}),(0,P.jsx)(F,{onClick:Tn,title:S(`search`),type:`button`,children:(0,P.jsx)(o,{})}),Ce.available&&(0,P.jsx)(F,{onClick:e=>Ce.open(e.clientX,e.clientY),title:S(`selection_menu`),type:`button`,children:(0,P.jsx)(oe,{})})]}),K.open&&(0,P.jsx)(ye,{current:ln,focusToken:Lt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Bt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Dn(1),onPrevious:()=>Dn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>Ht(e=>e+1)}),(0,P.jsx)(We,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??v().confirmDelete,enableShortcuts:!0,error:yt,find:un,selectMatchesToken:Vt,imageStripHeight:Xt,loading:_t,listing:sn,onImageStripHeight:Zt,onOpen:Sn,onOpenExternally:xn,onOpenFile:Sn,onSelectEntry:bn,onRefresh:()=>It(e=>e+1),onSelectionChange:yn,platform:x,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??v().openOnSingleClick,refreshToken:Ft,pendingRename:Gt,pendingRenameToken:qt,showCheckboxes:J?.showCheckboxes??v().showCheckboxes,showDetails:!1,showImages:fn,singleSelect:!c,view:dn}),On(Cn)]})})]}),Ut&&(0,P.jsx)(Ue,{creationOnly:!0,directory:X,menu:{x:Ut.x,y:Ut.y,paths:[],background:!0},onClose:()=>Wt(null),onCreateFile:C?e=>void wn(e):void 0,onCreateFolder:e=>void wn(null,e),platform:x,shortcuts:Me()})]});return f?kn:(0,Xe.createPortal)((0,P.jsx)(Ve,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&_e()},children:kn}),document.body)}function $e(e,t){let n=E(e);return e.endsWith(n)?e+t:e+n+t}function et(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function tt(e){let t=D(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var nt=_.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:h}
    ${({$inline:e})=>e?``:ee}
`,rt=_.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,it=_.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,at=_.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,ot=_.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,st=_.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${d}
`,F=_.button`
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
`,ct=_.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${h}
`,lt=_.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ut=_.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,dt=_(M)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ft=_(He)`
    gap: 7px;
`,pt=_(ie)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,mt=_(f)`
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
`,ht=30,gt=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function I(){let[e,t]=(0,N.useState)(null),n=k();return(0,N.useEffect)(()=>{if(!n||!u.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,u.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,c=window.outerWidth-window.innerWidth,ee=window.outerHeight-window.innerHeight,l={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-c,height:e.main.height*s-ee};t(e=>e&&gt(e,l)?e:l)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<ht||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function L(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function R({mode:t,save:n=!1,multiple:r,extensions:i,types:a,typeIndex:o=0,initial:ee,initialName:l=``,defaultExtension:d=``,lastExtension:f=``}){let ne=te(),p=ae(),re=ve(),ie=I(),[m,h]=(0,N.useState)(null),[oe,_]=(0,N.useState)(void 0),[ce,le]=(0,N.useState)(null),[v,ue]=(0,N.useState)(0),b=c(Oe(m?.themeMode)),[pe,me]=(0,N.useState)({}),[he,ye]=(0,N.useState)(null),[xe,Se]=(0,N.useState)(null),[w,T]=(0,N.useState)(null),we=(0,N.useRef)(0);(0,N.useEffect)(()=>{u.send({type:`app.ready`})},[]),(0,N.useEffect)(()=>(y(e=>new Promise(t=>{T({id:++we.current,prompt:e,resolve:t})})),()=>y(null)),[]),(0,N.useEffect)(()=>{de().then(h,()=>void 0),x().then(e=>_(e.platform),()=>void 0),ge().then(le,()=>le(null))},[]),(0,N.useEffect)(()=>{Ae(m?.accentColor,m?.secondaryColor,b)},[m?.accentColor,m?.secondaryColor,b]),(0,N.useEffect)(()=>{C(m?.fonts)},[m?.fonts]),(0,N.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!m?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[m?.backgroundSource]),(0,N.useEffect)(()=>{O(m?.timeFormat,m?.timeFormatPattern),A(m?.relativeTime,m?.relativeTimeWindowMinutes)},[m?.timeFormat,m?.timeFormatPattern,m?.relativeTime,m?.relativeTimeWindowMinutes]);let E=m?.defaultView??fe(),Te={mode:pe.mode??E.mode,iconSize:pe.iconSize??E.iconSize,gridSize:pe.gridSize??E.gridSize,sort:`name`,sortDescending:!1,columns:he??E.columns??[`type`,`size`,`modified`],showListCategories:E.showListCategories??!1,showGridCategories:E.showGridCategories??!0},D=e=>me(t=>({...t,...e})),Ee=ce?.showHidden??m?.showHidden??!1,De=e=>{se(e).then(e=>{le(e),h(t=>t&&{...t,showHidden:e.showHidden}),ue(e=>e+1)},()=>void 0)};return(0,P.jsxs)(z,{$rounded:re,children:[(0,P.jsx)(_e,{bounds:ie,settings:m,theme:b}),(0,P.jsxs)(_t,{children:[(0,P.jsx)(vt,{children:(0,P.jsx)(g,{size:20})}),(0,P.jsx)(yt,{...p,children:ne(n?`save_as`:t===`file`?`choose_a_file`:`choose_a_folder`)}),(0,P.jsx)(Ye,{autoMode:!0,defaults:fe(),onChange:D,onColumns:ye,onShowImages:Se,showImages:xe??E.showImages,toggles:[{id:`hidden`,label:ne(`show_hidden_files`),checked:Ee,onChange:De}],togglesTitle:`display`,view:Te}),(0,P.jsx)(bt,{children:(0,P.jsx)(B,{onClick:()=>u.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ne(`cancel`),type:`button`,children:(0,P.jsx)(s,{size:12})})})]}),(0,P.jsx)(V,{children:(0,P.jsx)(Qe,{extensions:i,types:L(a),typeIndex:o,initial:ee,initialName:l,defaultExtension:d,lastExtension:f,inline:!0,mode:t,multiple:r,platform:oe,onCancel:()=>u.send({type:`pick.cancel`}),onSelect:(e,t,n)=>u.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:n,showImages:xe??E.showImages,fileView:Te,visibilityVersion:v,theme:b})}),w&&(0,P.jsx)(S,{action:w.prompt.action,delaySeconds:w.prompt.delaySeconds,hits:w.prompt.hits,onCancel:()=>{w.resolve(!1),T(null)},onConfirm:()=>{w.resolve(!0),T(null)},permanent:w.prompt.permanent},w.id),(0,P.jsx)(be,{}),(0,P.jsx)(Ce,{}),(0,P.jsx)(e,{})]})}var z=_.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,_t=_.header`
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
`,vt=_.span`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
`,yt=_.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bt=_.div`
    display: flex;
    flex-shrink: 0;
`,B=_.button`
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
`,V=_.div`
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
`;export{R as PickerWindow};