import{Dt as e,I as t,Jt as n,Kt as r,O as i,Sn as a,Wt as o,Y as s,_ as ee,_n as c,a as l,b as te,dt as ne,ln as re,pn as u,r as d,u as ie,un as f,wt as ae,x as oe,y as se,yn as p}from"./panel-Co6G2Po3.js";import{A as ce,E as le,T as ue,Ut as m,W as h,Y as de,a as fe,ct as pe,g,o as me,x as he,y as _,z as ge}from"./files-Cv2SO0m4.js";import{C as _e,E as v,S as ve,_ as ye,d as y,f as be,g as xe,h as Se,l as Ce,m as we,p as b,s as Te,u as Ee}from"./main-F6vdTelB.js";import{B as x,H as S,L as De,S as C,T as Oe,U as ke,b as w,d as T,g as Ae,h as E,it as je,l as D,y as Me}from"./scrollbars-17r7fCYK.js";import{F as Ne}from"./share-L6A25McL.js";import{b as Pe,i as Fe,m as Ie,y as Le}from"./dialogs-BKrKuJft.js";import{a as Re,s as ze}from"./grouping-D489msCZ.js";import{l as Be,s as Ve}from"./storage-CPDWz4jZ.js";import{i as He,r as O,t as Ue}from"./buttons-DLuGu8S5.js";import{r as We,t as Ge}from"./dialog-BH-0RR8g.js";import{n as k}from"./inputs-Bv7C_c2g.js";import{l as Ke}from"./ssh-BacMnjw-.js";import{t as qe}from"./FileList-CYzx3lq5.js";import{t as Je}from"./GalleryView-S9Mpdyr0.js";import{t as Ye}from"./OverviewView-BqaIO3Dk.js";import{t as Xe}from"./SelectMenu-DSDhYeAG.js";import{n as Ze}from"./GridSortControls-BSle2jxo.js";import{t as Qe}from"./ViewMenu-89zj3WUk.js";var A=a(p(),1),$e=je();function et(e,t){let n=new Map(t.map(e=>[x(e.path),e]));return t.every(t=>e.some(e=>x(e.fullPath)===x(t.path)))?e.map(e=>{let t=n.get(x(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var j=f();function tt({initial:n=``,mode:r=`folder`,multiple:a=!1,extensions:o,types:ee,typeIndex:c=0,inline:l=!1,places:d,fileView:ie,showImages:f,visibilityVersion:p=0,save:m=!1,initialName:g=``,defaultExtension:ge=``,lastExtension:v=``,theme:ye,platform:y,onCancel:xe,onSelect:Se}){let b=re(),Te=_e(),ke=Re(`picker`),w=r===`file`,T=o??[],E=ee??[],je=ge.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,Me]=(0,A.useState)(()=>{if(E.length===0)return T.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(c>=2&&c<=E.length)return c-1;let t=e(je);if(t>=0)return t;let n=g.lastIndexOf(`.`),r=n>0?e([g.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(v.length>0?[v.startsWith(`.`)?v.toLowerCase():`.${v}`.toLowerCase()]:[]);return i>=0?i:c>=1&&c<=E.length?c-1:0}),He=typeof D==`number`?E[D]??null:null,O=typeof D==`number`?He?.extensions??[]:D===`supported`?T:[],Ge=typeof D==`number`?D+1:0,k=(e,t=Ge)=>Se(e,t,O[0]??``),Qe=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),tt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},vt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:Qe(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},yt=e=>{Me(e),W(t=>vt(t,typeof e==`number`?E[e]??null:null))},[N,P]=(0,A.useState)(n),[F,I]=(0,A.useState)(null),[bt,xt]=(0,A.useState)(!0),[St,Ct]=(0,A.useState)(null),[L,R]=(0,A.useState)(()=>new Set),[wt,Tt]=(0,A.useState)(d??[]),[Et,Dt]=(0,A.useState)([]),[Ot,kt]=(0,A.useState)([]),[z,B]=(0,A.useState)([]),[V,H]=(0,A.useState)([]),[At,U]=(0,A.useState)(null),[jt,W]=(0,A.useState)(()=>{let e=O[0]??``,t=g.lastIndexOf(`.`);return e.length===0||t<=0?g:Qe(g.slice(t).toLowerCase())?g.slice(0,t)+e:g}),[G,Mt]=(0,A.useState)(null),[Nt,Pt]=(0,A.useState)(`files`),[Ft,It]=(0,A.useState)(0),[K,q]=(0,A.useState)(Ve),[Lt,Rt]=(0,A.useState)(0),[zt,Bt]=(0,A.useState)(0),[Vt,Ht]=(0,A.useState)(0),[Ut,Wt]=(0,A.useState)(null),[Gt,Kt]=(0,A.useState)(null),[qt,Jt]=(0,A.useState)(0),[J,Yt]=(0,A.useState)(null),[Xt,Zt]=(0,A.useState)(()=>me().imageStripHeight);(0,A.useEffect)(()=>{de().then(Yt,()=>Yt(null))},[]),(0,A.useEffect)(()=>{d?Tt(d):ue().then(Tt,()=>Tt([]))},[d]),(0,A.useEffect)(()=>{he().then(Dt,()=>Dt([])),le().then(kt,()=>kt([]))},[]),(0,A.useEffect)(()=>{let e=!0;return xt(!0),Ct(null),R(new Set),m||W(w?``:C(N)),_(N||void 0,!0).then(t=>{e&&(I(t),P(t.path),m||W(w?``:C(t.path)),xt(!1))},t=>{e&&(Ct(Oe(t)),xt(!1))}),()=>{e=!1}},[N,Ft,w,p]),(0,A.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Rt(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Bt(0)):xe();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Qt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),$t();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Rt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||vn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,A.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Qt()):(e.button===4||e.button===9)&&(e.preventDefault(),$t())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&x(t)!==x(N)&&(B(e=>[...e,N]),H([]),Pt(`files`),P(t))},Qt=()=>{let e=z.at(-1);e!==void 0&&(B(e=>e.slice(0,-1)),H(e=>[N,...e]),P(e))},$t=()=>{let e=V[0];e!==void 0&&(H(e=>e.slice(1)),B(e=>[...e,N]),P(e))},en=(e,t)=>{if(e===`back`){let e=z[t];if(e===void 0)return;B(z.slice(0,t)),H([...z.slice(t+1),N,...V]),P(e);return}let n=V[t];n!==void 0&&(B([...z,N,...V.slice(0,t)]),H(V.slice(t+1)),P(n))};(0,A.useEffect)(()=>{if(u.available)return Ae(`picker.navigation`,e=>{switch(e?.direction){case`back`:Qt();break;case`forward`:$t()}})});let X=F?.path??N,tn=F?.parent??(N?S(N):null),nn=(0,A.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,A.useEffect)(()=>{u.available&&X&&u.send({type:`fs.watch`,payload:{paths:[X],owner:nn}})},[X,nn]),(0,A.useEffect)(()=>{if(u.available)return()=>u.send({type:`fs.watch`,payload:{paths:[],owner:nn}})},[nn]),(0,A.useEffect)(()=>{if(!u.available||!X)return;let e=X;return Ae(`fs.measure`,t=>{typeof t?.path==`string`&&x(t.path)===x(e)&&pe(e).then(({sizes:t,counts:n})=>{I(r=>r&&x(r.path)===x(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let rn=(0,A.useRef)(F);rn.current=F;let an=e=>{let t=rn.current?.entries;return!t||!et(t,e)?!1:(I(t=>{let n=t?et(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,A.useEffect)(()=>{if(u.available&&X)return Ae(`fs.changed`,e=>{typeof e?.path==`string`&&x(e.path)===x(X)&&(e.entries&&e.entries.length>0&&an(e.entries)||_(X,!0,!1,0,void 0,void 0,!0).then(e=>{I(e);let t=new Set(e.entries.map(e=>e.fullPath));R(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let on=(F?.entries??[]).filter(e=>e.isDirectory||w&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),sn=F?{...F,entries:on}:null,cn=K.open&&K.query.length>0,Z=(0,A.useMemo)(()=>cn?on.filter(e=>Be(e.name,K)).map(e=>e.fullPath):[],[cn,on,K]);(0,A.useEffect)(()=>{Bt(0)},[K.query,K.matchCase,K.regex,F?.path]);let ln=Z.length===0?-1:Math.min(zt,Z.length-1),un=(0,A.useMemo)(()=>({...K,currentPath:ln>=0?Z[ln]:null}),[K,ln,Z]),Q=J?.defaultView??me(),dn=ie??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`],showListCategories:Q.showListCategories??!1,showGridCategories:Q.showGridCategories??!0},fn=(f??Q.showImages)&&Ze(dn.mode,F?.entries)===`list`,pn=!w||O.length===0,mn=L.size===1?[...L][0]:null,hn=mn!==null&&(F?.entries.find(e=>e.fullPath===mn)?.isDirectory??!1),gn=!m&&pn&&(hn||L.size===0&&jt.trim().length===0),$=jt.trim(),_n=$.length>0?rt($)?$:nt(X,$):null,vn=()=>{if(bt||St)return;if(m){let e=$;if(e.length===0)return;if(!De(e,y)){Fe(b(`the_file_name_is_not_valid`));return}let t=O[0]??je[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=rt(e)?e+n:nt(X,e+n);Ie([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=F?.entries.find(e=>x(e.fullPath)===x(r));Mt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=a?[...L]:[...L].slice(0,1);e.length>0?k(e):_n!==null&&$!==C(X)?k([_n]):pn&&X&&Se([X])},yn=(0,A.useCallback)(e=>{R(new Set(e));let t=e.length===1&&(S(e[0])!==X||F?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!m&&a&&e.length>1?W(e.map(e=>`"${C(e)}"`).join(`, `)):e.length===1&&!(m&&t)?W(C(e[0])):m||W(e.length===0&&!w?C(X):``)},[X,w,F,a,m]),bn=e=>{e.length!==0&&(m?W(C(e[0])):k(e))},xn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):ce(e)},Sn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):m?W(C(e)):w&&k([e])},Cn=e=>W(e),wn=async(e,t=!1)=>{let n=Ut;if(Wt(null),!n||!X)return;let r=e===null?await Pe(X,t):await Le(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&Me(`all`),It(e=>e+1),window.setTimeout(()=>{Kt(r.path),Jt(e=>e+1)},120))},Tn=()=>{q(e=>({...e,open:!0})),Rt(e=>e+1)},En=!m&&a&&L.size>1,Dn=e=>{Bt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},On=e=>(0,j.jsxs)(dt,{children:[(0,j.jsxs)(ft,{children:[(0,j.jsx)(pt,{children:b(w||m?`file_name`:`folder_3`)}),(0,j.jsx)(mt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),vn())},placeholder:En?b(`count_items_selected`,{count:L.size}):void 0,readOnly:En,spellCheck:!1,value:jt}),w&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(pt,{children:b(`files_of_type`)}),(0,j.jsx)(Xe,{onChange:e=>yt(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:tt(e)})),{value:`all`,label:`${b(`all_files`)} (*.*)`}]:[...T.length>0?[{value:`supported`,label:`${b(`supported_files`)} (${T.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${b(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,j.jsxs)(ht,{children:[(0,j.jsx)(gt,{onClick:xe,type:`button`,children:b(`cancel`)}),(0,j.jsxs)(_t,{disabled:bt||St!==null||(m?$.length===0:L.size===0&&$.length===0&&!pn),onClick:vn,type:`button`,children:[(0,j.jsx)(i,{size:12}),m?b(`save_as`):En?b(`select_count_files`,{count:L.size}):b(gn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,j.jsx)(we,{conflicts:[{source:G.path,destination:G.path,name:C(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:it(G.path)}],defaultAction:J?.conflictDefaultAction??h().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;Mt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=nt(X,e);Ie([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=F?.entries.find(e=>x(e.fullPath)===x(t));Mt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:J?.conflictRememberChoice??h().conflictRememberChoice,subtitle:b(`an_entry_with_that_name_already_exists`),title:b(`overwrite`)}),At&&(0,j.jsx)(ze,{items:At.direction===`back`?[...z].reverse().map((e,t)=>({label:Te(e),icon:(0,j.jsx)(ve,{location:e}),tooltip:e,onSelect:()=>{U(null),en(`back`,z.length-1-t)}})):V.map((e,t)=>({label:Te(e),icon:(0,j.jsx)(ve,{location:e}),tooltip:e,onSelect:()=>{U(null),en(`forward`,t)}})),onClose:()=>U(null),x:At.x,y:At.y})]}),kn=(0,j.jsxs)(at,{$inline:l,role:`dialog`,"aria-modal":!l,children:[!l&&(0,j.jsxs)(ot,{children:[(0,j.jsxs)(st,{children:[(0,j.jsx)(s,{size:16}),b(m?`save_as`:w?`choose_a_file`:`choose_a_folder`)]}),(0,j.jsx)(Ue,{onClick:xe,title:b(`cancel`),type:`button`,children:(0,j.jsx)(t,{size:12})})]}),(0,j.jsxs)(ct,{children:[(0,j.jsx)(Ce,{activeKind:Nt===`overview`?`home`:Nt===`gallery`?`gallery`:`files`,currentPath:X,drives:Et,hiddenPanels:[`share`,`ssh`],hiddenViews:w?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:wt.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(R(new Set),W(w?``:C(X)),Pt(`overview`)):e===`gallery`&&w&&(R(new Set),W(``),Pt(`gallery`))},places:wt,recent:Ot,recentLimit:10}),(0,j.jsx)(lt,{children:Nt===`overview`?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Ye,{drives:Et,theme:ye,historyVersion:0,homePath:wt.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:w?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:yn,places:wt,platform:y,readOnly:!0,recent:Ot,recentLimit:10,visibilityVersion:p}),On(W)]}):Nt===`gallery`?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Je,{onPick:e=>k([e]),onSelectionChange:yn,platform:y,showCheckboxes:J?.showCheckboxes??h().showCheckboxes,visibilityVersion:p,view:{...fe(),columns:[]}}),On(W)]}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(ut,{children:[(0,j.jsx)(M,{disabled:z.length===0,onClick:Qt,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:b(`back`),type:`button`,children:(0,j.jsx)(se,{})}),(0,j.jsx)(M,{disabled:V.length===0,onClick:$t,onContextMenu:e=>{if(V.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:b(`forward`),type:`button`,children:(0,j.jsx)(te,{})}),(0,j.jsx)(M,{disabled:!tn,onClick:()=>tn&&Y(tn),title:b(`up_one_level`),type:`button`,children:(0,j.jsx)(oe,{})}),(0,j.jsx)(Ee,{onNavigate:Y,path:X}),(0,j.jsx)(M,{onClick:e=>Wt({x:e.clientX,y:e.clientY}),title:b(`new_folder_or_file`),type:`button`,children:(0,j.jsx)(ae,{})}),(0,j.jsx)(M,{onClick:Tn,title:b(`search`),type:`button`,children:(0,j.jsx)(e,{})}),ke.available&&(0,j.jsx)(M,{onClick:e=>ke.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,j.jsx)(ne,{})})]}),K.open&&(0,j.jsx)(be,{current:ln,focusToken:Lt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Bt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Dn(1),onPrevious:()=>Dn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>Ht(e=>e+1)}),(0,j.jsx)(qe,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??h().confirmDelete,enableShortcuts:!0,error:St,find:un,selectMatchesToken:Vt,imageStripHeight:Xt,loading:bt,listing:sn,onImageStripHeight:Zt,onOpen:Sn,onOpenExternally:xn,onOpenFile:Sn,onSelectEntry:bn,onRefresh:()=>It(e=>e+1),onSelectionChange:yn,platform:y,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??h().openOnSingleClick,refreshToken:Ft,pendingRename:Gt,pendingRenameToken:qt,showCheckboxes:J?.showCheckboxes??h().showCheckboxes,showDetails:!1,showImages:fn,singleSelect:!a,view:dn}),On(Cn)]})})]}),Ut&&(0,j.jsx)(Ke,{creationOnly:!0,directory:X,menu:{x:Ut.x,y:Ut.y,paths:[],background:!0},onClose:()=>Wt(null),onCreateFile:w?e=>void wn(e):void 0,onCreateFolder:e=>void wn(null,e),platform:y,shortcuts:Ne()})]});return l?kn:(0,$e.createPortal)((0,j.jsx)(We,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&xe()},children:kn}),document.body)}function nt(e,t){let n=ke(e);return e.endsWith(n)?e+t:e+n+t}function rt(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function it(e){let t=C(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var at=c.div`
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
`,vt=30,yt=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function N(){let[e,t]=(0,A.useState)(null),n=E();return(0,A.useEffect)(()=>{if(!n||!u.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,u.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,c=window.outerHeight-window.innerHeight,l={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-c};t(e=>e&&yt(e,l)?e:l)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<vt||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function P(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function F({mode:e,save:i=!1,multiple:a,extensions:s,types:c,typeIndex:l=0,initial:te,initialName:ne=``,defaultExtension:d=``,lastExtension:ie=``}){let f=re(),ae=n(),oe=y(),se=N(),[p,ce]=(0,A.useState)(null),[le,ue]=(0,A.useState)(void 0),[h,fe]=(0,A.useState)(null),[pe,he]=(0,A.useState)(0),_=o(T(p?.themeMode)),[_e,ve]=(0,A.useState)({}),[be,Ce]=(0,A.useState)(null),[we,Ee]=(0,A.useState)(null),[x,S]=(0,A.useState)(null),De=(0,A.useRef)(0);(0,A.useEffect)(()=>{u.send({type:`app.ready`})},[]),(0,A.useEffect)(()=>(m(e=>new Promise(t=>{S({id:++De.current,prompt:e,resolve:t})})),()=>m(null)),[]),(0,A.useEffect)(()=>{de().then(ce,()=>void 0),v().then(e=>ue(e.platform),()=>void 0),g().then(fe,()=>fe(null))},[]),(0,A.useEffect)(()=>{D(p?.accentColor,p?.secondaryColor,_)},[p?.accentColor,p?.secondaryColor,_]),(0,A.useEffect)(()=>{Te(p?.fonts)},[p?.fonts]),(0,A.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!p?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[p?.backgroundSource]),(0,A.useEffect)(()=>{w(p?.timeFormat,p?.timeFormatPattern),Me(p?.relativeTime,p?.relativeTimeWindowMinutes)},[p?.timeFormat,p?.timeFormatPattern,p?.relativeTime,p?.relativeTimeWindowMinutes]);let C=p?.defaultView??me(),Oe={mode:_e.mode??C.mode,iconSize:_e.iconSize??C.iconSize,gridSize:_e.gridSize??C.gridSize,sort:`name`,sortDescending:!1,columns:be??C.columns??[`type`,`size`,`modified`],showListCategories:C.showListCategories??!1,showGridCategories:C.showGridCategories??!0},ke=e=>ve(t=>({...t,...e})),Ae=h?.showHidden??p?.showHidden??!1,E=e=>{ge(e).then(e=>{fe(e),ce(t=>t&&{...t,showHidden:e.showHidden}),he(e=>e+1)},()=>void 0)};return(0,j.jsxs)(I,{$rounded:oe,children:[(0,j.jsx)(ye,{bounds:se,settings:p,theme:_}),(0,j.jsxs)(bt,{children:[(0,j.jsx)(xt,{children:(0,j.jsx)(ee,{size:20})}),(0,j.jsx)(St,{...ae,children:f(i?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,j.jsx)(Qe,{autoMode:!0,defaults:me(),onChange:ke,onColumns:Ce,onShowImages:Ee,showImages:we??C.showImages,toggles:[{id:`hidden`,label:f(`show_hidden_files`),checked:Ae,onChange:E}],togglesTitle:`display`,view:Oe}),(0,j.jsx)(Ct,{children:(0,j.jsx)(L,{onClick:()=>u.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:f(`cancel`),type:`button`,children:(0,j.jsx)(t,{size:12})})})]}),(0,j.jsx)(R,{children:(0,j.jsx)(tt,{extensions:s,types:P(c),typeIndex:l,initial:te,initialName:ne,defaultExtension:d,lastExtension:ie,inline:!0,mode:e,multiple:a,platform:le,onCancel:()=>u.send({type:`pick.cancel`}),onSelect:(e,t,n)=>u.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:i,showImages:we??C.showImages,fileView:Oe,visibilityVersion:pe,theme:_})}),x&&(0,j.jsx)(xe,{action:x.prompt.action,delaySeconds:x.prompt.delaySeconds,hits:x.prompt.hits,onCancel:()=>{x.resolve(!1),S(null)},onConfirm:()=>{x.resolve(!0),S(null)},permanent:x.prompt.permanent},x.id),(0,j.jsx)(Se,{}),(0,j.jsx)(b,{}),(0,j.jsx)(r,{})]})}var I=c.div`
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