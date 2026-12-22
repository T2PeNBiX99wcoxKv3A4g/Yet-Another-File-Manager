import{Dt as e,I as t,Jt as n,Kt as r,O as i,Sn as a,Wt as o,Y as s,_ as ee,_n as c,a as l,b as te,dt as ne,ln as re,pn as u,r as d,u as ie,un as ae,wt as oe,x as se,y as ce,yn as f}from"./panel-Co6G2Po3.js";import{A as le,E as ue,T as de,Ut as p,W as m,Y as fe,a as pe,ct as me,g as h,o as he,x as ge,y as g,z as _e}from"./files-BzmKqaMC.js";import{n as ve}from"./system-Biy9xQw_.js";import{B as _,H as ye,L as be,S as v,T as xe,U as Se,b as y,d as Ce,g as b,h as x,it as S,l as we,y as Te}from"./scrollbars-CataHMk5.js";import{s as C}from"./main-B2I5BV6E.js";import{F as w}from"./share-B9WS5C_4.js";import{b as Ee,i as De,m as Oe,y as ke}from"./dialogs-Crg06O1j.js";import{a as T,c as E,f as Ae,i as je,l as Me,n as Ne,o as Pe,r as D,s as Fe,t as Ie,u as Le}from"./Sidebar-BqrPErGc.js";import{a as Re,s as ze}from"./grouping-DM0dyMlV.js";import{l as Be,s as Ve}from"./storage-CPDWz4jZ.js";import{i as He,r as O,t as Ue}from"./buttons-DLuGu8S5.js";import{r as We,t as Ge}from"./dialog-BH-0RR8g.js";import{n as k}from"./inputs-Bv7C_c2g.js";import{l as Ke}from"./ssh-DYlJYPN2.js";import{t as qe}from"./FileList-C2gUUK2n.js";import{t as Je}from"./GalleryView-BxT8yx_A.js";import{t as Ye}from"./OverviewView-BhrJjn4b.js";import{t as Xe}from"./SelectMenu-BrLgF2pw.js";import{n as Ze}from"./GridSortControls-BQRiML62.js";import{t as Qe}from"./ViewMenu-BZpnCRqE.js";var A=a(f(),1),$e=S();function et(e,t){let n=new Map(t.map(e=>[_(e.path),e]));return t.every(t=>e.some(e=>_(e.fullPath)===_(t.path)))?e.map(e=>{let t=n.get(_(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var j=ae();function tt({initial:n=``,mode:r=`folder`,multiple:a=!1,extensions:o,types:ee,typeIndex:c=0,inline:l=!1,places:d,fileView:ie,showImages:ae,visibilityVersion:f=0,save:p=!1,initialName:h=``,defaultExtension:_e=``,lastExtension:ve=``,theme:Se,platform:y,onCancel:Ce,onSelect:x}){let S=re(),we=Ae(),Te=Re(`picker`),C=r===`file`,T=o??[],E=ee??[],Me=_e.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,Fe]=(0,A.useState)(()=>{if(E.length===0)return T.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(c>=2&&c<=E.length)return c-1;let t=e(Me);if(t>=0)return t;let n=h.lastIndexOf(`.`),r=n>0?e([h.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(ve.length>0?[ve.startsWith(`.`)?ve.toLowerCase():`.${ve}`.toLowerCase()]:[]);return i>=0?i:c>=1&&c<=E.length?c-1:0}),He=typeof D==`number`?E[D]??null:null,O=typeof D==`number`?He?.extensions??[]:D===`supported`?T:[],Ge=typeof D==`number`?D+1:0,k=(e,t=Ge)=>x(e,t,O[0]??``),Qe=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),tt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},vt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:Qe(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},yt=e=>{Fe(e),W(t=>vt(t,typeof e==`number`?E[e]??null:null))},[N,P]=(0,A.useState)(n),[F,I]=(0,A.useState)(null),[bt,xt]=(0,A.useState)(!0),[St,Ct]=(0,A.useState)(null),[L,R]=(0,A.useState)(()=>new Set),[wt,Tt]=(0,A.useState)(d??[]),[Et,Dt]=(0,A.useState)([]),[Ot,kt]=(0,A.useState)([]),[z,B]=(0,A.useState)([]),[V,H]=(0,A.useState)([]),[At,U]=(0,A.useState)(null),[jt,W]=(0,A.useState)(()=>{let e=O[0]??``,t=h.lastIndexOf(`.`);return e.length===0||t<=0?h:Qe(h.slice(t).toLowerCase())?h.slice(0,t)+e:h}),[G,Mt]=(0,A.useState)(null),[Nt,Pt]=(0,A.useState)(`files`),[Ft,It]=(0,A.useState)(0),[K,q]=(0,A.useState)(Ve),[Lt,Rt]=(0,A.useState)(0),[zt,Bt]=(0,A.useState)(0),[Vt,Ht]=(0,A.useState)(0),[Ut,Wt]=(0,A.useState)(null),[Gt,Kt]=(0,A.useState)(null),[qt,Jt]=(0,A.useState)(0),[J,Yt]=(0,A.useState)(null),[Xt,Zt]=(0,A.useState)(()=>he().imageStripHeight);(0,A.useEffect)(()=>{fe().then(Yt,()=>Yt(null))},[]),(0,A.useEffect)(()=>{d?Tt(d):de().then(Tt,()=>Tt([]))},[d]),(0,A.useEffect)(()=>{ge().then(Dt,()=>Dt([])),ue().then(kt,()=>kt([]))},[]),(0,A.useEffect)(()=>{let e=!0;return xt(!0),Ct(null),R(new Set),p||W(C?``:v(N)),g(N||void 0,!0).then(t=>{e&&(I(t),P(t.path),p||W(C?``:v(t.path)),xt(!1))},t=>{e&&(Ct(xe(t)),xt(!1))}),()=>{e=!1}},[N,Ft,C,f]),(0,A.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Rt(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Bt(0)):Ce();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Qt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),$t();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Rt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||vn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,A.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Qt()):(e.button===4||e.button===9)&&(e.preventDefault(),$t())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&_(t)!==_(N)&&(B(e=>[...e,N]),H([]),Pt(`files`),P(t))},Qt=()=>{let e=z.at(-1);e!==void 0&&(B(e=>e.slice(0,-1)),H(e=>[N,...e]),P(e))},$t=()=>{let e=V[0];e!==void 0&&(H(e=>e.slice(1)),B(e=>[...e,N]),P(e))},en=(e,t)=>{if(e===`back`){let e=z[t];if(e===void 0)return;B(z.slice(0,t)),H([...z.slice(t+1),N,...V]),P(e);return}let n=V[t];n!==void 0&&(B([...z,N,...V.slice(0,t)]),H(V.slice(t+1)),P(n))};(0,A.useEffect)(()=>{if(u.available)return b(`picker.navigation`,e=>{switch(e?.direction){case`back`:Qt();break;case`forward`:$t()}})});let X=F?.path??N,tn=F?.parent??(N?ye(N):null),nn=(0,A.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,A.useEffect)(()=>{u.available&&X&&u.send({type:`fs.watch`,payload:{paths:[X],owner:nn}})},[X,nn]),(0,A.useEffect)(()=>{if(u.available)return()=>u.send({type:`fs.watch`,payload:{paths:[],owner:nn}})},[nn]),(0,A.useEffect)(()=>{if(!u.available||!X)return;let e=X;return b(`fs.measure`,t=>{typeof t?.path==`string`&&_(t.path)===_(e)&&me(e).then(({sizes:t,counts:n})=>{I(r=>r&&_(r.path)===_(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let rn=(0,A.useRef)(F);rn.current=F;let an=e=>{let t=rn.current?.entries;return!t||!et(t,e)?!1:(I(t=>{let n=t?et(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,A.useEffect)(()=>{if(u.available&&X)return b(`fs.changed`,e=>{typeof e?.path==`string`&&_(e.path)===_(X)&&(e.entries&&e.entries.length>0&&an(e.entries)||g(X,!0,!1,0,void 0,void 0,!0).then(e=>{I(e);let t=new Set(e.entries.map(e=>e.fullPath));R(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let on=(F?.entries??[]).filter(e=>e.isDirectory||C&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),sn=F?{...F,entries:on}:null,cn=K.open&&K.query.length>0,Z=(0,A.useMemo)(()=>cn?on.filter(e=>Be(e.name,K)).map(e=>e.fullPath):[],[cn,on,K]);(0,A.useEffect)(()=>{Bt(0)},[K.query,K.matchCase,K.regex,F?.path]);let ln=Z.length===0?-1:Math.min(zt,Z.length-1),un=(0,A.useMemo)(()=>({...K,currentPath:ln>=0?Z[ln]:null}),[K,ln,Z]),Q=J?.defaultView??he(),dn=ie??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`],showListCategories:Q.showListCategories??!1,showGridCategories:Q.showGridCategories??!0},fn=(ae??Q.showImages)&&Ze(dn.mode,F?.entries)===`list`,pn=!C||O.length===0,mn=L.size===1?[...L][0]:null,hn=mn!==null&&(F?.entries.find(e=>e.fullPath===mn)?.isDirectory??!1),gn=!p&&pn&&(hn||L.size===0&&jt.trim().length===0),$=jt.trim(),_n=$.length>0?rt($)?$:nt(X,$):null,vn=()=>{if(bt||St)return;if(p){let e=$;if(e.length===0)return;if(!be(e,y)){De(S(`the_file_name_is_not_valid`));return}let t=O[0]??Me[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=rt(e)?e+n:nt(X,e+n);Oe([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=F?.entries.find(e=>_(e.fullPath)===_(r));Mt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=a?[...L]:[...L].slice(0,1);e.length>0?k(e):_n!==null&&$!==v(X)?k([_n]):pn&&X&&x([X])},yn=(0,A.useCallback)(e=>{R(new Set(e));let t=e.length===1&&(ye(e[0])!==X||F?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!p&&a&&e.length>1?W(e.map(e=>`"${v(e)}"`).join(`, `)):e.length===1&&!(p&&t)?W(v(e[0])):p||W(e.length===0&&!C?v(X):``)},[X,C,F,a,p]),bn=e=>{e.length!==0&&(p?W(v(e[0])):k(e))},xn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):le(e)},Sn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):p?W(v(e)):C&&k([e])},Cn=e=>W(e),wn=async(e,t=!1)=>{let n=Ut;if(Wt(null),!n||!X)return;let r=e===null?await Ee(X,t):await ke(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&Fe(`all`),It(e=>e+1),window.setTimeout(()=>{Kt(r.path),Jt(e=>e+1)},120))},Tn=()=>{q(e=>({...e,open:!0})),Rt(e=>e+1)},En=!p&&a&&L.size>1,Dn=e=>{Bt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},On=e=>(0,j.jsxs)(dt,{children:[(0,j.jsxs)(ft,{children:[(0,j.jsx)(pt,{children:S(C||p?`file_name`:`folder_3`)}),(0,j.jsx)(mt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),vn())},placeholder:En?S(`count_items_selected`,{count:L.size}):void 0,readOnly:En,spellCheck:!1,value:jt}),C&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(pt,{children:S(`files_of_type`)}),(0,j.jsx)(Xe,{onChange:e=>yt(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:tt(e)})),{value:`all`,label:`${S(`all_files`)} (*.*)`}]:[...T.length>0?[{value:`supported`,label:`${S(`supported_files`)} (${T.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${S(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,j.jsxs)(ht,{children:[(0,j.jsx)(gt,{onClick:Ce,type:`button`,children:S(`cancel`)}),(0,j.jsxs)(_t,{disabled:bt||St!==null||(p?$.length===0:L.size===0&&$.length===0&&!pn),onClick:vn,type:`button`,children:[(0,j.jsx)(i,{size:12}),p?S(`save_as`):En?S(`select_count_files`,{count:L.size}):S(gn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,j.jsx)(Pe,{conflicts:[{source:G.path,destination:G.path,name:v(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:it(G.path)}],defaultAction:J?.conflictDefaultAction??m().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;Mt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=nt(X,e);Oe([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=F?.entries.find(e=>_(e.fullPath)===_(t));Mt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:J?.conflictRememberChoice??m().conflictRememberChoice,subtitle:S(`an_entry_with_that_name_already_exists`),title:S(`overwrite`)}),At&&(0,j.jsx)(ze,{items:At.direction===`back`?[...z].reverse().map((e,t)=>({label:we(e),icon:(0,j.jsx)(Le,{location:e}),tooltip:e,onSelect:()=>{U(null),en(`back`,z.length-1-t)}})):V.map((e,t)=>({label:we(e),icon:(0,j.jsx)(Le,{location:e}),tooltip:e,onSelect:()=>{U(null),en(`forward`,t)}})),onClose:()=>U(null),x:At.x,y:At.y})]}),kn=(0,j.jsxs)(at,{$inline:l,role:`dialog`,"aria-modal":!l,children:[!l&&(0,j.jsxs)(ot,{children:[(0,j.jsxs)(st,{children:[(0,j.jsx)(s,{size:16}),S(p?`save_as`:C?`choose_a_file`:`choose_a_folder`)]}),(0,j.jsx)(Ue,{onClick:Ce,title:S(`cancel`),type:`button`,children:(0,j.jsx)(t,{size:12})})]}),(0,j.jsxs)(ct,{children:[(0,j.jsx)(Ie,{activeKind:Nt===`overview`?`home`:Nt===`gallery`?`gallery`:`files`,currentPath:X,drives:Et,hiddenPanels:[`share`,`ssh`],hiddenViews:C?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:wt.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(R(new Set),W(C?``:v(X)),Pt(`overview`)):e===`gallery`&&C&&(R(new Set),W(``),Pt(`gallery`))},places:wt,recent:Ot,recentLimit:10}),(0,j.jsx)(lt,{children:Nt===`overview`?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Ye,{drives:Et,theme:Se,historyVersion:0,homePath:wt.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:C?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:yn,places:wt,platform:y,readOnly:!0,recent:Ot,recentLimit:10,visibilityVersion:f}),On(W)]}):Nt===`gallery`?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Je,{onPick:e=>k([e]),onSelectionChange:yn,platform:y,showCheckboxes:J?.showCheckboxes??m().showCheckboxes,visibilityVersion:f,view:{...pe(),columns:[]}}),On(W)]}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(ut,{children:[(0,j.jsx)(M,{disabled:z.length===0,onClick:Qt,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:S(`back`),type:`button`,children:(0,j.jsx)(ce,{})}),(0,j.jsx)(M,{disabled:V.length===0,onClick:$t,onContextMenu:e=>{if(V.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:S(`forward`),type:`button`,children:(0,j.jsx)(te,{})}),(0,j.jsx)(M,{disabled:!tn,onClick:()=>tn&&Y(tn),title:S(`up_one_level`),type:`button`,children:(0,j.jsx)(se,{})}),(0,j.jsx)(Ne,{onNavigate:Y,path:X}),(0,j.jsx)(M,{onClick:e=>Wt({x:e.clientX,y:e.clientY}),title:S(`new_folder_or_file`),type:`button`,children:(0,j.jsx)(oe,{})}),(0,j.jsx)(M,{onClick:Tn,title:S(`search`),type:`button`,children:(0,j.jsx)(e,{})}),Te.available&&(0,j.jsx)(M,{onClick:e=>Te.open(e.clientX,e.clientY),title:S(`selection_menu`),type:`button`,children:(0,j.jsx)(ne,{})})]}),K.open&&(0,j.jsx)(je,{current:ln,focusToken:Lt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Bt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Dn(1),onPrevious:()=>Dn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>Ht(e=>e+1)}),(0,j.jsx)(qe,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??m().confirmDelete,enableShortcuts:!0,error:St,find:un,selectMatchesToken:Vt,imageStripHeight:Xt,loading:bt,listing:sn,onImageStripHeight:Zt,onOpen:Sn,onOpenExternally:xn,onOpenFile:Sn,onSelectEntry:bn,onRefresh:()=>It(e=>e+1),onSelectionChange:yn,platform:y,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??m().openOnSingleClick,refreshToken:Ft,pendingRename:Gt,pendingRenameToken:qt,showCheckboxes:J?.showCheckboxes??m().showCheckboxes,showDetails:!1,showImages:fn,singleSelect:!a,view:dn}),On(Cn)]})})]}),Ut&&(0,j.jsx)(Ke,{creationOnly:!0,directory:X,menu:{x:Ut.x,y:Ut.y,paths:[],background:!0},onClose:()=>Wt(null),onCreateFile:C?e=>void wn(e):void 0,onCreateFolder:e=>void wn(null,e),platform:y,shortcuts:w()})]});return l?kn:(0,$e.createPortal)((0,j.jsx)(We,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&Ce()},children:kn}),document.body)}function nt(e,t){let n=Se(e);return e.endsWith(n)?e+t:e+n+t}function rt(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function it(e){let t=v(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var at=c.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:d}
    ${({$inline:e})=>e?``:ie}
`,ot=c.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,st=c.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,ct=c.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,lt=c.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,ut=c.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${l}
`,M=c.button`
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
`,dt=c.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${d}
`,ft=c.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,pt=c.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,mt=c(k)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ht=c(Ge)`
    gap: 7px;
`,gt=c(O)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,_t=c(He)`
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
`,vt=30,yt=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function N(){let[e,t]=(0,A.useState)(null),n=x();return(0,A.useEffect)(()=>{if(!n||!u.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,u.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,c=window.outerHeight-window.innerHeight,l={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-c};t(e=>e&&yt(e,l)?e:l)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<vt||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function P(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function F({mode:e,save:i=!1,multiple:a,extensions:s,types:c,typeIndex:l=0,initial:te,initialName:ne=``,defaultExtension:d=``,lastExtension:ie=``}){let ae=re(),oe=n(),se=D(),ce=N(),[f,le]=(0,A.useState)(null),[ue,de]=(0,A.useState)(void 0),[m,pe]=(0,A.useState)(null),[me,ge]=(0,A.useState)(0),g=o(Ce(f?.themeMode)),[_,ye]=(0,A.useState)({}),[be,v]=(0,A.useState)(null),[xe,Se]=(0,A.useState)(null),[b,x]=(0,A.useState)(null),S=(0,A.useRef)(0);(0,A.useEffect)(()=>{u.send({type:`app.ready`})},[]),(0,A.useEffect)(()=>(p(e=>new Promise(t=>{x({id:++S.current,prompt:e,resolve:t})})),()=>p(null)),[]),(0,A.useEffect)(()=>{fe().then(le,()=>void 0),ve().then(e=>de(e.platform),()=>void 0),h().then(pe,()=>pe(null))},[]),(0,A.useEffect)(()=>{we(f?.accentColor,f?.secondaryColor,g)},[f?.accentColor,f?.secondaryColor,g]),(0,A.useEffect)(()=>{C(f?.fonts)},[f?.fonts]),(0,A.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!f?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[f?.backgroundSource]),(0,A.useEffect)(()=>{y(f?.timeFormat,f?.timeFormatPattern),Te(f?.relativeTime,f?.relativeTimeWindowMinutes)},[f?.timeFormat,f?.timeFormatPattern,f?.relativeTime,f?.relativeTimeWindowMinutes]);let w=f?.defaultView??he(),Ee={mode:_.mode??w.mode,iconSize:_.iconSize??w.iconSize,gridSize:_.gridSize??w.gridSize,sort:`name`,sortDescending:!1,columns:be??w.columns??[`type`,`size`,`modified`],showListCategories:w.showListCategories??!1,showGridCategories:w.showGridCategories??!0},De=e=>ye(t=>({...t,...e})),Oe=m?.showHidden??f?.showHidden??!1,ke=e=>{_e(e).then(e=>{pe(e),le(t=>t&&{...t,showHidden:e.showHidden}),ge(e=>e+1)},()=>void 0)};return(0,j.jsxs)(I,{$rounded:se,children:[(0,j.jsx)(Me,{bounds:ce,settings:f,theme:g}),(0,j.jsxs)(bt,{children:[(0,j.jsx)(xt,{children:(0,j.jsx)(ee,{size:20})}),(0,j.jsx)(St,{...oe,children:ae(i?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,j.jsx)(Qe,{autoMode:!0,defaults:he(),onChange:De,onColumns:v,onShowImages:Se,showImages:xe??w.showImages,toggles:[{id:`hidden`,label:ae(`show_hidden_files`),checked:Oe,onChange:ke}],togglesTitle:`display`,view:Ee}),(0,j.jsx)(Ct,{children:(0,j.jsx)(L,{onClick:()=>u.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ae(`cancel`),type:`button`,children:(0,j.jsx)(t,{size:12})})})]}),(0,j.jsx)(R,{children:(0,j.jsx)(tt,{extensions:s,types:P(c),typeIndex:l,initial:te,initialName:ne,defaultExtension:d,lastExtension:ie,inline:!0,mode:e,multiple:a,platform:ue,onCancel:()=>u.send({type:`pick.cancel`}),onSelect:(e,t,n)=>u.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:i,showImages:xe??w.showImages,fileView:Ee,visibilityVersion:me,theme:g})}),b&&(0,j.jsx)(E,{action:b.prompt.action,delaySeconds:b.prompt.delaySeconds,hits:b.prompt.hits,onCancel:()=>{b.resolve(!1),x(null)},onConfirm:()=>{b.resolve(!0),x(null)},permanent:b.prompt.permanent},b.id),(0,j.jsx)(Fe,{}),(0,j.jsx)(T,{}),(0,j.jsx)(r,{})]})}var I=c.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,bt=c.header`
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
`,xt=c.span`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
`,St=c.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ct=c.div`
    display: flex;
    flex-shrink: 0;
`,L=c.button`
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
`,R=c.div`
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
`;export{F as PickerWindow};