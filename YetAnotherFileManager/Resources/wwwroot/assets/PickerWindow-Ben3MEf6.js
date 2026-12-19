import{At as e,Cn as t,D as n,E as r,H as i,Nt as a,O as o,On as s,P as ee,Qt as c,Tn as te,Xt as ne,_ as l,_t as re,en as ie,f as u,gn as ae,hn as oe,i as se,r as d,t as ce,tt as le,u as f,w as p,yn as m}from"./buttons-BdGfPVuI.js";import{C as ue,D as de,Ft as fe,K as h,M as pe,O as g,V as _,Z as me,c as he,s as ge,ut as _e,x as ve,y as ye}from"./ConfirmDialog-CUK2PkD1.js";import{_ as be,a as v,b as y,c as xe,d as Se,f as Ce,g as b,h as x,l as we,m as Te,p as S,s as Ee,u as De}from"./main-o6vWXmD7.js";import{H as C,I as Oe,S as w,T as ke,V as Ae,b as T,d as je,g as Me,h as E,l as Ne,rt as Pe,y as D,z as O}from"./scrollbars-CzGyfq-P.js";import{L as Fe}from"./share-cmbAXEFh.js";import{b as Ie,i as Le,m as Re,y as ze}from"./dialogs-CL2GoiIm.js";import{a as Be,s as Ve}from"./grouping-Cvm7BS6h.js";import{l as He,s as Ue}from"./storage-DLiW4MCN.js";import{r as We,t as Ge}from"./dialog-Btuf-pZ0.js";import{n as k}from"./inputs-G4k1WIq_.js";import{u as Ke}from"./ssh-D0pZ0H9N.js";import{t as qe}from"./FileList-DmArX84O.js";import{t as Je}from"./GalleryView-1S_no35M.js";import{t as Ye}from"./OverviewView-BH5v0DH-.js";import{t as Xe}from"./SelectMenu-CF9l4Igi.js";import{t as Ze}from"./ViewMenu-CKsI4KcW.js";var A=s(te(),1),Qe=Pe();function $e(e,t){let n=new Map(t.map(e=>[O(e.path),e]));return t.every(t=>e.some(e=>O(e.fullPath)===O(t.path)))?e.map(e=>{let t=n.get(O(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var j=ae();function et({initial:t=``,mode:s=`folder`,multiple:c=!1,extensions:te,types:ne,typeIndex:l=0,inline:ie=!1,places:u,fileView:ae,showImages:se,visibilityVersion:d=0,save:f=!1,initialName:p=``,defaultExtension:fe=``,lastExtension:_=``,theme:ye,platform:v,onCancel:y,onSelect:Se}){let x=oe(),we=be(),Te=Be(`picker`),S=s===`file`,C=te??[],T=ne??[],je=fe.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[E,Ne]=(0,A.useState)(()=>{if(T.length===0)return C.length===0?`all`:`supported`;let e=e=>e.length===0?-1:T.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(l>=2&&l<=T.length)return l-1;let t=e(je);if(t>=0)return t;let n=p.lastIndexOf(`.`),r=n>0?e([p.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:l>=1&&l<=T.length?l-1:0}),Pe=typeof E==`number`?T[E]??null:null,D=typeof E==`number`?Pe?.extensions??[]:E===`supported`?C:[],Ge=typeof E==`number`?E+1:0,k=(e,t=Ge)=>Se(e,t,D[0]??``),Ze=e=>T.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),et=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},_t=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:Ze(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},vt=e=>{Ne(e),W(t=>_t(t,typeof e==`number`?T[e]??null:null))},[N,P]=(0,A.useState)(t),[F,I]=(0,A.useState)(null),[yt,bt]=(0,A.useState)(!0),[xt,St]=(0,A.useState)(null),[L,R]=(0,A.useState)(()=>new Set),[Ct,wt]=(0,A.useState)(u??[]),[Tt,Et]=(0,A.useState)([]),[Dt,Ot]=(0,A.useState)([]),[z,B]=(0,A.useState)([]),[V,H]=(0,A.useState)([]),[kt,U]=(0,A.useState)(null),[At,W]=(0,A.useState)(()=>{let e=D[0]??``,t=p.lastIndexOf(`.`);return e.length===0||t<=0?p:Ze(p.slice(t).toLowerCase())?p.slice(0,t)+e:p}),[G,jt]=(0,A.useState)(null),[Mt,Nt]=(0,A.useState)(`files`),[Pt,Ft]=(0,A.useState)(0),[K,q]=(0,A.useState)(Ue),[It,Lt]=(0,A.useState)(0),[Rt,zt]=(0,A.useState)(0),[Bt,Vt]=(0,A.useState)(0),[Ht,Ut]=(0,A.useState)(null),[Wt,Gt]=(0,A.useState)(null),[Kt,qt]=(0,A.useState)(0),[J,Jt]=(0,A.useState)(null),[Yt,Xt]=(0,A.useState)(()=>he().imageStripHeight);(0,A.useEffect)(()=>{me().then(Jt,()=>Jt(null))},[]),(0,A.useEffect)(()=>{u?wt(u):de().then(wt,()=>wt([]))},[u]),(0,A.useEffect)(()=>{ue().then(Et,()=>Et([])),g().then(Ot,()=>Ot([]))},[]),(0,A.useEffect)(()=>{let e=!0;return bt(!0),St(null),R(new Set),f||W(S?``:w(N)),ve(N||void 0,!0).then(t=>{e&&(I(t),P(t.path),f||W(S?``:w(t.path)),bt(!1))},t=>{e&&(St(ke(t)),bt(!1))}),()=>{e=!1}},[N,Pt,S,d]),(0,A.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Lt(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),zt(0)):y();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Zt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Qt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Lt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||_n()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,A.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Zt()):(e.button===4||e.button===9)&&(e.preventDefault(),Qt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&O(t)!==O(N)&&(B(e=>[...e,N]),H([]),Nt(`files`),P(t))},Zt=()=>{let e=z.at(-1);e!==void 0&&(B(e=>e.slice(0,-1)),H(e=>[N,...e]),P(e))},Qt=()=>{let e=V[0];e!==void 0&&(H(e=>e.slice(1)),B(e=>[...e,N]),P(e))},$t=(e,t)=>{if(e===`back`){let e=z[t];if(e===void 0)return;B(z.slice(0,t)),H([...z.slice(t+1),N,...V]),P(e);return}let n=V[t];n!==void 0&&(B([...z,N,...V.slice(0,t)]),H(V.slice(t+1)),P(n))};(0,A.useEffect)(()=>{if(m.available)return Me(`picker.navigation`,e=>{switch(e?.direction){case`back`:Zt();break;case`forward`:Qt()}})});let X=F?.path??N,en=F?.parent??(N?Ae(N):null),tn=(0,A.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,A.useEffect)(()=>{m.available&&X&&m.send({type:`fs.watch`,payload:{paths:[X],owner:tn}})},[X,tn]),(0,A.useEffect)(()=>{if(m.available)return()=>m.send({type:`fs.watch`,payload:{paths:[],owner:tn}})},[tn]),(0,A.useEffect)(()=>{if(!m.available||!X)return;let e=X;return Me(`fs.measure`,t=>{typeof t?.path==`string`&&O(t.path)===O(e)&&_e(e).then(({sizes:t,counts:n})=>{I(r=>r&&O(r.path)===O(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let nn=(0,A.useRef)(F);nn.current=F;let rn=e=>{let t=nn.current?.entries;return!t||!$e(t,e)?!1:(I(t=>{let n=t?$e(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,A.useEffect)(()=>{if(m.available&&X)return Me(`fs.changed`,e=>{typeof e?.path==`string`&&O(e.path)===O(X)&&(e.entries&&e.entries.length>0&&rn(e.entries)||ve(X,!0,!1,0,void 0,void 0,!0).then(e=>{I(e);let t=new Set(e.entries.map(e=>e.fullPath));R(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let an=(F?.entries??[]).filter(e=>e.isDirectory||S&&(D.length===0||D.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),on=F?{...F,entries:an}:null,sn=K.open&&K.query.length>0,Z=(0,A.useMemo)(()=>sn?an.filter(e=>He(e.name,K)).map(e=>e.fullPath):[],[sn,an,K]);(0,A.useEffect)(()=>{zt(0)},[K.query,K.matchCase,K.regex,F?.path]);let cn=Z.length===0?-1:Math.min(Rt,Z.length-1),ln=(0,A.useMemo)(()=>({...K,currentPath:cn>=0?Z[cn]:null}),[K,cn,Z]),Q=J?.defaultView??he(),un=ae??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},dn=(se??Q.showImages)&&un.mode===`list`,fn=!S||D.length===0,pn=L.size===1?[...L][0]:null,mn=pn!==null&&(F?.entries.find(e=>e.fullPath===pn)?.isDirectory??!1),hn=!f&&fn&&(mn||L.size===0&&At.trim().length===0),$=At.trim(),gn=$.length>0?nt($)?$:tt(X,$):null,_n=()=>{if(yt||xt)return;if(f){let e=$;if(e.length===0)return;if(!Oe(e,v)){Le(x(`the_file_name_is_not_valid`));return}let t=D[0]??je[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=nt(e)?e+n:tt(X,e+n);Re([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=F?.entries.find(e=>O(e.fullPath)===O(r));jt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=c?[...L]:[...L].slice(0,1);e.length>0?k(e):gn!==null&&$!==w(X)?k([gn]):fn&&X&&Se([X])},vn=(0,A.useCallback)(e=>{R(new Set(e));let t=e.length===1&&(Ae(e[0])!==X||F?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!f&&c&&e.length>1?W(e.map(e=>`"${w(e)}"`).join(`, `)):e.length===1&&!(f&&t)?W(w(e[0])):f||W(e.length===0&&!S?w(X):``)},[X,S,F,c,f]),yn=e=>{e.length!==0&&(f?W(w(e[0])):k(e))},bn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):pe(e)},xn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):f?W(w(e)):S&&k([e])},Sn=e=>W(e),Cn=async(e,t=!1)=>{let n=Ht;if(Ut(null),!n||!X)return;let r=e===null?await Ie(X,t):await ze(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&Ne(`all`),Ft(e=>e+1),window.setTimeout(()=>{Gt(r.path),qt(e=>e+1)},120))},wn=()=>{q(e=>({...e,open:!0})),Lt(e=>e+1)},Tn=!f&&c&&L.size>1,En=e=>{zt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Dn=e=>(0,j.jsxs)(ut,{children:[(0,j.jsxs)(dt,{children:[(0,j.jsx)(ft,{children:x(S||f?`file_name`:`folder_3`)}),(0,j.jsx)(pt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_n())},placeholder:Tn?x(`count_items_selected`,{count:L.size}):void 0,readOnly:Tn,spellCheck:!1,value:At}),S&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(ft,{children:x(`files_of_type`)}),(0,j.jsx)(Xe,{onChange:e=>vt(e===`all`||e===`supported`?e:Number(e)),options:T.length>0?[...T.map((e,t)=>({value:String(t),label:et(e)})),{value:`all`,label:`${x(`all_files`)} (*.*)`}]:[...C.length>0?[{value:`supported`,label:`${x(`supported_files`)} (${C.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${x(`all_files`)} (*.*)`}],value:String(E)})]})]}),(0,j.jsxs)(mt,{children:[(0,j.jsx)(ht,{onClick:y,type:`button`,children:x(`cancel`)}),(0,j.jsxs)(gt,{disabled:yt||xt!==null||(f?$.length===0:L.size===0&&$.length===0&&!fn),onClick:_n,type:`button`,children:[(0,j.jsx)(ee,{size:12}),f?x(`save_as`):Tn?x(`select_count_files`,{count:L.size}):x(hn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,j.jsx)(Ce,{conflicts:[{source:G.path,destination:G.path,name:w(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:rt(G.path)}],defaultAction:J?.conflictDefaultAction??h().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;jt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=tt(X,e);Re([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=F?.entries.find(e=>O(e.fullPath)===O(t));jt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:J?.conflictRememberChoice??h().conflictRememberChoice,subtitle:x(`an_entry_with_that_name_already_exists`),title:x(`overwrite`)}),kt&&(0,j.jsx)(Ve,{items:kt.direction===`back`?[...z].reverse().map((e,t)=>({label:we(e),icon:(0,j.jsx)(b,{location:e}),tooltip:e,onSelect:()=>{U(null),$t(`back`,z.length-1-t)}})):V.map((e,t)=>({label:we(e),icon:(0,j.jsx)(b,{location:e}),tooltip:e,onSelect:()=>{U(null),$t(`forward`,t)}})),onClose:()=>U(null),x:kt.x,y:kt.y})]}),On=(0,j.jsxs)(it,{$inline:ie,role:`dialog`,"aria-modal":!ie,children:[!ie&&(0,j.jsxs)(at,{children:[(0,j.jsxs)(ot,{children:[(0,j.jsx)(le,{size:16}),x(f?`save_as`:S?`choose_a_file`:`choose_a_folder`)]}),(0,j.jsx)(ce,{onClick:y,title:x(`cancel`),type:`button`,children:(0,j.jsx)(i,{size:12})})]}),(0,j.jsxs)(st,{children:[(0,j.jsx)(Ee,{activeKind:Mt===`overview`?`home`:Mt===`gallery`?`gallery`:`files`,currentPath:X,drives:Tt,hiddenPanels:[`share`,`ssh`],hiddenViews:S?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:Ct.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(R(new Set),W(S?``:w(X)),Nt(`overview`)):e===`gallery`&&S&&(R(new Set),W(``),Nt(`gallery`))},places:Ct,recent:Dt,recentLimit:10}),(0,j.jsx)(ct,{children:Mt===`overview`?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Ye,{drives:Tt,theme:ye,historyVersion:0,homePath:Ct.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:S?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:vn,places:Ct,platform:v,readOnly:!0,recent:Dt,recentLimit:10,visibilityVersion:d}),Dn(W)]}):Mt===`gallery`?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Je,{onPick:e=>k([e]),onSelectionChange:vn,platform:v,showCheckboxes:J?.showCheckboxes??h().showCheckboxes,visibilityVersion:d,view:{...ge(),columns:[]}}),Dn(W)]}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(lt,{children:[(0,j.jsx)(M,{disabled:z.length===0,onClick:Zt,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:x(`back`),type:`button`,children:(0,j.jsx)(r,{})}),(0,j.jsx)(M,{disabled:V.length===0,onClick:Qt,onContextMenu:e=>{if(V.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:x(`forward`),type:`button`,children:(0,j.jsx)(n,{})}),(0,j.jsx)(M,{disabled:!en,onClick:()=>en&&Y(en),title:x(`up_one_level`),type:`button`,children:(0,j.jsx)(o,{})}),(0,j.jsx)(xe,{onNavigate:Y,path:X}),(0,j.jsx)(M,{onClick:e=>Ut({x:e.clientX,y:e.clientY}),title:x(`new_folder_or_file`),type:`button`,children:(0,j.jsx)(e,{})}),(0,j.jsx)(M,{onClick:wn,title:x(`search`),type:`button`,children:(0,j.jsx)(a,{})}),Te.available&&(0,j.jsx)(M,{onClick:e=>Te.open(e.clientX,e.clientY),title:x(`selection_menu`),type:`button`,children:(0,j.jsx)(re,{})})]}),K.open&&(0,j.jsx)(De,{current:cn,focusToken:It,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),zt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>En(1),onPrevious:()=>En(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>Vt(e=>e+1)}),(0,j.jsx)(qe,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??h().confirmDelete,enableShortcuts:!0,error:xt,find:ln,selectMatchesToken:Bt,imageStripHeight:Yt,loading:yt,listing:on,onImageStripHeight:Xt,onOpen:xn,onOpenExternally:bn,onOpenFile:xn,onSelectEntry:yn,onRefresh:()=>Ft(e=>e+1),onSelectionChange:vn,platform:v,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??h().openOnSingleClick,refreshToken:Pt,pendingRename:Wt,pendingRenameToken:Kt,showCheckboxes:J?.showCheckboxes??h().showCheckboxes,showDetails:!1,showImages:dn,singleSelect:!c,view:un}),Dn(Sn)]})})]}),Ht&&(0,j.jsx)(Ke,{creationOnly:!0,directory:X,menu:{x:Ht.x,y:Ht.y,paths:[],background:!0},onClose:()=>Ut(null),onCreateFile:S?e=>void Cn(e):void 0,onCreateFolder:e=>void Cn(null,e),platform:v,shortcuts:Fe()})]});return ie?On:(0,Qe.createPortal)((0,j.jsx)(We,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&y()},children:On}),document.body)}function tt(e,t){let n=C(e);return e.endsWith(n)?e+t:e+n+t}function nt(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function rt(e){let t=w(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var it=t.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:f}
    ${({$inline:e})=>e?``:l}
`,at=t.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,ot=t.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,st=t.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,ct=t.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,lt=t.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${u}
`,M=t.button`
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
`,ut=t.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${f}
`,dt=t.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ft=t.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,pt=t(k)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,mt=t(Ge)`
    gap: 7px;
`,ht=t(d)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,gt=t(se)`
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
`,_t=30,vt=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function N(){let[e,t]=(0,A.useState)(null),n=E();return(0,A.useEffect)(()=>{if(!n||!m.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,m.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,c=window.outerHeight-window.innerHeight,te={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-c};t(e=>e&&vt(e,te)?e:te)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<_t||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function P(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function F({mode:e,save:t=!1,multiple:n,extensions:r,types:a,typeIndex:o=0,initial:s,initialName:ee=``,defaultExtension:te=``,lastExtension:l=``}){let re=oe(),u=ie(),ae=we(),se=N(),[d,ce]=(0,A.useState)(null),[le,f]=(0,A.useState)(void 0),[ue,de]=(0,A.useState)(null),[h,pe]=(0,A.useState)(0),g=ne(je(d?.themeMode)),[ge,_e]=(0,A.useState)({}),[ve,be]=(0,A.useState)(null),[xe,Ce]=(0,A.useState)(null),[b,Ee]=(0,A.useState)(null),De=(0,A.useRef)(0);(0,A.useEffect)(()=>{m.send({type:`app.ready`})},[]),(0,A.useEffect)(()=>(fe(e=>new Promise(t=>{Ee({id:++De.current,prompt:e,resolve:t})})),()=>fe(null)),[]),(0,A.useEffect)(()=>{me().then(ce,()=>void 0),y().then(e=>f(e.platform),()=>void 0),ye().then(de,()=>de(null))},[]),(0,A.useEffect)(()=>{Ne(d?.accentColor,d?.secondaryColor,g)},[d?.accentColor,d?.secondaryColor,g]),(0,A.useEffect)(()=>{v(d?.fonts)},[d?.fonts]),(0,A.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!d?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[d?.backgroundSource]),(0,A.useEffect)(()=>{T(d?.timeFormat,d?.timeFormatPattern),D(d?.relativeTime,d?.relativeTimeWindowMinutes)},[d?.timeFormat,d?.timeFormatPattern,d?.relativeTime,d?.relativeTimeWindowMinutes]);let C=d?.defaultView??he(),Oe={mode:ge.mode??C.mode,iconSize:ge.iconSize??C.iconSize,gridSize:ge.gridSize??C.gridSize,sort:`name`,sortDescending:!1,columns:ve??C.columns??[`type`,`size`,`modified`]},w=e=>_e(t=>({...t,...e})),ke=ue?.showHidden??d?.showHidden??!1,Ae=e=>{_(e).then(e=>{de(e),ce(t=>t&&{...t,showHidden:e.showHidden}),pe(e=>e+1)},()=>void 0)};return(0,j.jsxs)(I,{$rounded:ae,children:[(0,j.jsx)(x,{bounds:se,settings:d,theme:g}),(0,j.jsxs)(yt,{children:[(0,j.jsx)(bt,{children:(0,j.jsx)(p,{size:20})}),(0,j.jsx)(xt,{...u,children:re(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,j.jsx)(Ze,{defaults:he(),onChange:w,onColumns:be,onShowImages:Ce,showImages:xe??C.showImages,toggles:[{id:`hidden`,label:re(`show_hidden_files`),checked:ke,onChange:Ae}],togglesTitle:`display`,view:Oe}),(0,j.jsx)(St,{children:(0,j.jsx)(L,{onClick:()=>m.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:re(`cancel`),type:`button`,children:(0,j.jsx)(i,{size:12})})})]}),(0,j.jsx)(R,{children:(0,j.jsx)(et,{extensions:r,types:P(a),typeIndex:o,initial:s,initialName:ee,defaultExtension:te,lastExtension:l,inline:!0,mode:e,multiple:n,platform:le,onCancel:()=>m.send({type:`pick.cancel`}),onSelect:(e,t,n)=>m.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:xe??C.showImages,fileView:Oe,visibilityVersion:h,theme:g})}),b&&(0,j.jsx)(Te,{action:b.prompt.action,delaySeconds:b.prompt.delaySeconds,hits:b.prompt.hits,onCancel:()=>{b.resolve(!1),Ee(null)},onConfirm:()=>{b.resolve(!0),Ee(null)},permanent:b.prompt.permanent},b.id),(0,j.jsx)(S,{}),(0,j.jsx)(Se,{}),(0,j.jsx)(c,{})]})}var I=t.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,yt=t.header`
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
`,bt=t.span`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
`,xt=t.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,St=t.div`
    display: flex;
    flex-shrink: 0;
`,L=t.button`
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
`,R=t.div`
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