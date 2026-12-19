import{At as e,Cn as t,D as n,E as r,H as i,Nt as a,O as o,On as s,P as ee,Qt as c,Tn as l,Xt as te,_ as u,_t as ne,en as d,f,gn as re,hn as ie,i as ae,r as p,t as oe,tt as se,u as m,w as h,yn as g}from"./buttons-BdGfPVuI.js";import{B as ce,D as le,G as _,O as ue,Pt as v,S as de,X as fe,b as y,c as pe,j as me,lt as he,s as ge,v as _e}from"./ConfirmDialog-W6fN73jP.js";import{_ as ve,a as b,b as x,c as ye,d as be,f as xe,g as S,h as C,l as Se,m as Ce,p as w,s as we,u as Te}from"./main-CtqiWEdq.js";import{H as T,I as Ee,S as E,T as De,V as Oe,b as D,d as ke,g as Ae,h as O,l as je,rt as Me,y as k,z as A}from"./scrollbars-CzGyfq-P.js";import{L as Ne}from"./share-C1xB2j1N.js";import{b as Pe,i as Fe,m as Ie,y as Le}from"./dialogs-CyvsYqUq.js";import{a as Re,s as ze}from"./grouping-WZfzXjLQ.js";import{l as Be,s as Ve}from"./storage-DLiW4MCN.js";import{r as He,t as Ue}from"./dialog-Btuf-pZ0.js";import{r as j,t as We}from"./SelectMenu-DffXdX43.js";import{u as Ge}from"./ssh-DMLj9cDh.js";import{t as Ke}from"./FileList-DRMIUe4I.js";import{t as qe}from"./GalleryView-78YORd58.js";import{t as Je}from"./OverviewView-CNnEevZr.js";import{t as Ye}from"./ViewMenu-V6fBTBh_.js";var M=s(l(),1),Xe=Me();function Ze(e,t){let n=new Map(t.map(e=>[A(e.path),e]));return t.every(t=>e.some(e=>A(e.fullPath)===A(t.path)))?e.map(e=>{let t=n.get(A(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var N=re();function Qe({initial:t=``,mode:s=`folder`,multiple:c=!1,extensions:l,types:te,typeIndex:u=0,inline:d=!1,places:f,fileView:re,showImages:ae,visibilityVersion:p=0,save:m=!1,initialName:h=``,defaultExtension:ce=``,lastExtension:v=``,theme:_e,platform:b,onCancel:x,onSelect:be}){let C=ie(),Se=ve(),Ce=Re(`picker`),w=s===`file`,T=l??[],D=te??[],ke=ce.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[O,je]=(0,M.useState)(()=>{if(D.length===0)return T.length===0?`all`:`supported`;let e=e=>e.length===0?-1:D.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(u>=2&&u<=D.length)return u-1;let t=e(ke);if(t>=0)return t;let n=h.lastIndexOf(`.`),r=n>0?e([h.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(v.length>0?[v.startsWith(`.`)?v.toLowerCase():`.${v}`.toLowerCase()]:[]);return i>=0?i:u>=1&&u<=D.length?u-1:0}),Me=typeof O==`number`?D[O]??null:null,k=typeof O==`number`?Me?.extensions??[]:O===`supported`?T:[],Ue=typeof O==`number`?O+1:0,j=(e,t=Ue)=>be(e,t,k[0]??``),Ye=e=>D.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),Qe=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},ht=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:Ye(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},gt=e=>{je(e),G(t=>ht(t,typeof e==`number`?D[e]??null:null))},[F,I]=(0,M.useState)(t),[L,R]=(0,M.useState)(null),[_t,vt]=(0,M.useState)(!0),[yt,bt]=(0,M.useState)(null),[z,B]=(0,M.useState)(()=>new Set),[xt,St]=(0,M.useState)(f??[]),[Ct,wt]=(0,M.useState)([]),[Tt,Et]=(0,M.useState)([]),[V,H]=(0,M.useState)([]),[U,W]=(0,M.useState)([]),[Dt,Ot]=(0,M.useState)(null),[kt,G]=(0,M.useState)(()=>{let e=k[0]??``,t=h.lastIndexOf(`.`);return e.length===0||t<=0?h:Ye(h.slice(t).toLowerCase())?h.slice(0,t)+e:h}),[K,At]=(0,M.useState)(null),[jt,Mt]=(0,M.useState)(`files`),[Nt,Pt]=(0,M.useState)(0),[q,J]=(0,M.useState)(Ve),[Ft,It]=(0,M.useState)(0),[Lt,Rt]=(0,M.useState)(0),[zt,Bt]=(0,M.useState)(0),[Vt,Ht]=(0,M.useState)(null),[Ut,Wt]=(0,M.useState)(null),[Gt,Kt]=(0,M.useState)(0),[Y,qt]=(0,M.useState)(null),[Jt,Yt]=(0,M.useState)(()=>pe().imageStripHeight);(0,M.useEffect)(()=>{fe().then(qt,()=>qt(null))},[]),(0,M.useEffect)(()=>{f?St(f):le().then(St,()=>St([]))},[f]),(0,M.useEffect)(()=>{de().then(wt,()=>wt([])),ue().then(Et,()=>Et([]))},[]),(0,M.useEffect)(()=>{let e=!0;return vt(!0),bt(null),B(new Set),m||G(w?``:E(F)),y(F||void 0,!0).then(t=>{e&&(R(t),I(t.path),m||G(w?``:E(t.path)),vt(!1))},t=>{e&&(bt(De(t)),vt(!1))}),()=>{e=!1}},[F,Nt,w,p]),(0,M.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),J(e=>({...e,open:!0})),It(e=>e+1);return}if(e.key===`Escape`){q.open?(J(e=>({...e,open:!1,query:``})),Rt(0)):x();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Xt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Zt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),J(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),It(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||_n()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,M.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Xt()):(e.button===4||e.button===9)&&(e.preventDefault(),Zt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let X=e=>{let t=e.trim();t.length!==0&&A(t)!==A(F)&&(H(e=>[...e,F]),W([]),Mt(`files`),I(t))},Xt=()=>{let e=V.at(-1);e!==void 0&&(H(e=>e.slice(0,-1)),W(e=>[F,...e]),I(e))},Zt=()=>{let e=U[0];e!==void 0&&(W(e=>e.slice(1)),H(e=>[...e,F]),I(e))},Qt=(e,t)=>{if(e===`back`){let e=V[t];if(e===void 0)return;H(V.slice(0,t)),W([...V.slice(t+1),F,...U]),I(e);return}let n=U[t];n!==void 0&&(H([...V,F,...U.slice(0,t)]),W(U.slice(t+1)),I(n))};(0,M.useEffect)(()=>{if(g.available)return Ae(`picker.navigation`,e=>{switch(e?.direction){case`back`:Xt();break;case`forward`:Zt()}})});let Z=L?.path??F,$t=L?.parent??(F?Oe(F):null),en=(0,M.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,M.useEffect)(()=>{g.available&&Z&&g.send({type:`fs.watch`,payload:{paths:[Z],owner:en}})},[Z,en]),(0,M.useEffect)(()=>{if(g.available)return()=>g.send({type:`fs.watch`,payload:{paths:[],owner:en}})},[en]),(0,M.useEffect)(()=>{if(!g.available||!Z)return;let e=Z;return Ae(`fs.measure`,t=>{typeof t?.path==`string`&&A(t.path)===A(e)&&he(e).then(({sizes:t,counts:n})=>{R(r=>r&&A(r.path)===A(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[Z]);let tn=(0,M.useRef)(L);tn.current=L;let nn=e=>{let t=tn.current?.entries;return!t||!Ze(t,e)?!1:(R(t=>{let n=t?Ze(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,M.useEffect)(()=>{if(g.available&&Z)return Ae(`fs.changed`,e=>{typeof e?.path==`string`&&A(e.path)===A(Z)&&(e.entries&&e.entries.length>0&&nn(e.entries)||y(Z,!0,!1,0,void 0,void 0,!0).then(e=>{R(e);let t=new Set(e.entries.map(e=>e.fullPath));B(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[Z]);let rn=(L?.entries??[]).filter(e=>e.isDirectory||w&&(k.length===0||k.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),an=L?{...L,entries:rn}:null,on=q.open&&q.query.length>0,Q=(0,M.useMemo)(()=>on?rn.filter(e=>Be(e.name,q)).map(e=>e.fullPath):[],[on,rn,q]);(0,M.useEffect)(()=>{Rt(0)},[q.query,q.matchCase,q.regex,L?.path]);let sn=Q.length===0?-1:Math.min(Lt,Q.length-1),cn=(0,M.useMemo)(()=>({...q,currentPath:sn>=0?Q[sn]:null}),[q,sn,Q]),ln=Y?.defaultView??pe(),un=re??{mode:ln.mode,iconSize:ln.iconSize,gridSize:ln.gridSize,sort:`name`,sortDescending:!1,columns:ln.columns??[`type`,`size`,`modified`]},dn=(ae??ln.showImages)&&un.mode===`list`,fn=!w||k.length===0,pn=z.size===1?[...z][0]:null,mn=pn!==null&&(L?.entries.find(e=>e.fullPath===pn)?.isDirectory??!1),hn=!m&&fn&&(mn||z.size===0&&kt.trim().length===0),$=kt.trim(),gn=$.length>0?et($)?$:$e(Z,$):null,_n=()=>{if(_t||yt)return;if(m){let e=$;if(e.length===0)return;if(!Ee(e,b)){Fe(C(`the_file_name_is_not_valid`));return}let t=k[0]??ke[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=et(e)?e+n:$e(Z,e+n);Ie([r]).then(e=>{if(!e[0]?.exists){j([r]);return}let t=L?.entries.find(e=>A(e.fullPath)===A(r));At({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>j([r]));return}let e=c?[...z]:[...z].slice(0,1);e.length>0?j(e):gn!==null&&$!==E(Z)?j([gn]):fn&&Z&&be([Z])},vn=(0,M.useCallback)(e=>{B(new Set(e));let t=e.length===1&&(Oe(e[0])!==Z||L?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!m&&c&&e.length>1?G(e.map(e=>`"${E(e)}"`).join(`, `)):e.length===1&&!(m&&t)?G(E(e[0])):m||G(e.length===0&&!w?E(Z):``)},[Z,w,L,c,m]),yn=e=>{e.length!==0&&(m?G(E(e[0])):j(e))},bn=e=>{L?.entries.find(t=>t.fullPath===e)?.isDirectory?X(e):me(e)},xn=e=>{L?.entries.find(t=>t.fullPath===e)?.isDirectory?X(e):m?G(E(e)):w&&j([e])},Sn=e=>G(e),Cn=async(e,t=!1)=>{let n=Vt;if(Ht(null),!n||!Z)return;let r=e===null?await Pe(Z,t):await Le(Z,e);r.ok&&r.path!==null&&(J(e=>({...e,open:!1,query:``})),e!==null&&je(`all`),Pt(e=>e+1),window.setTimeout(()=>{Wt(r.path),Kt(e=>e+1)},120))},wn=()=>{J(e=>({...e,open:!0})),It(e=>e+1)},Tn=!m&&c&&z.size>1,En=e=>{Rt(t=>Q.length===0?0:(t+e+Q.length)%Q.length)},Dn=e=>(0,N.jsxs)(ct,{children:[(0,N.jsxs)(lt,{children:[(0,N.jsx)(ut,{children:C(w||m?`file_name`:`folder_3`)}),(0,N.jsx)(dt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_n())},placeholder:Tn?C(`count_items_selected`,{count:z.size}):void 0,readOnly:Tn,spellCheck:!1,value:kt}),w&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(ut,{children:C(`files_of_type`)}),(0,N.jsx)(We,{onChange:e=>gt(e===`all`||e===`supported`?e:Number(e)),options:D.length>0?[...D.map((e,t)=>({value:String(t),label:Qe(e)})),{value:`all`,label:`${C(`all_files`)} (*.*)`}]:[...T.length>0?[{value:`supported`,label:`${C(`supported_files`)} (${T.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${C(`all_files`)} (*.*)`}],value:String(O)})]})]}),(0,N.jsxs)(ft,{children:[(0,N.jsx)(pt,{onClick:x,type:`button`,children:C(`cancel`)}),(0,N.jsxs)(mt,{disabled:_t||yt!==null||(m?$.length===0:z.size===0&&$.length===0&&!fn),onClick:_n,type:`button`,children:[(0,N.jsx)(ee,{size:12}),m?C(`save_as`):Tn?C(`select_count_files`,{count:z.size}):C(hn?`select_this_folder`:`select_this_file`)]})]}),K!==null&&(0,N.jsx)(xe,{conflicts:[{source:K.path,destination:K.path,name:E(K.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:K.size,targetModified:K.modified,targetCreated:K.created,samePath:!1,suggestedName:tt(K.path)}],defaultAction:Y?.conflictDefaultAction??_().conflictDefaultAction,move:!1,onResolve:e=>{let t=K.path;At(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=$e(Z,e);Ie([t]).then(e=>{if(!e[0]?.exists){j([t]);return}let n=L?.entries.find(e=>A(e.fullPath)===A(t));At({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>j([t]))}else j([t])}},remember:Y?.conflictRememberChoice??_().conflictRememberChoice,subtitle:C(`an_entry_with_that_name_already_exists`),title:C(`overwrite`)}),Dt&&(0,N.jsx)(ze,{items:Dt.direction===`back`?[...V].reverse().map((e,t)=>({label:Se(e),icon:(0,N.jsx)(S,{location:e}),tooltip:e,onSelect:()=>{Ot(null),Qt(`back`,V.length-1-t)}})):U.map((e,t)=>({label:Se(e),icon:(0,N.jsx)(S,{location:e}),tooltip:e,onSelect:()=>{Ot(null),Qt(`forward`,t)}})),onClose:()=>Ot(null),x:Dt.x,y:Dt.y})]}),On=(0,N.jsxs)(nt,{$inline:d,role:`dialog`,"aria-modal":!d,children:[!d&&(0,N.jsxs)(rt,{children:[(0,N.jsxs)(it,{children:[(0,N.jsx)(se,{size:16}),C(m?`save_as`:w?`choose_a_file`:`choose_a_folder`)]}),(0,N.jsx)(oe,{onClick:x,title:C(`cancel`),type:`button`,children:(0,N.jsx)(i,{size:12})})]}),(0,N.jsxs)(at,{children:[(0,N.jsx)(we,{activeKind:jt===`overview`?`home`:jt===`gallery`?`gallery`:`files`,currentPath:Z,drives:Ct,hiddenPanels:[`share`,`ssh`],hiddenViews:w?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:xt.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>X(e),onOpenView:e=>{e===`home`?(B(new Set),G(w?``:E(Z)),Mt(`overview`)):e===`gallery`&&w&&(B(new Set),G(``),Mt(`gallery`))},places:xt,recent:Tt,recentLimit:10}),(0,N.jsx)(ot,{children:jt===`overview`?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Je,{drives:Ct,theme:_e,historyVersion:0,homePath:xt.find(e=>e.kind===`home`)?.path??``,onOpen:e=>X(e),onPick:w?e=>j([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:vn,places:xt,platform:b,readOnly:!0,recent:Tt,recentLimit:10,visibilityVersion:p}),Dn(G)]}):jt===`gallery`?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(qe,{onPick:e=>j([e]),onSelectionChange:vn,platform:b,showCheckboxes:Y?.showCheckboxes??_().showCheckboxes,visibilityVersion:p,view:{...ge(),columns:[]}}),Dn(G)]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(st,{children:[(0,N.jsx)(P,{disabled:V.length===0,onClick:Xt,onContextMenu:e=>{if(V.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();Ot({x:t.left,y:t.bottom+4,direction:`back`})},title:C(`back`),type:`button`,children:(0,N.jsx)(r,{})}),(0,N.jsx)(P,{disabled:U.length===0,onClick:Zt,onContextMenu:e=>{if(U.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();Ot({x:t.left,y:t.bottom+4,direction:`forward`})},title:C(`forward`),type:`button`,children:(0,N.jsx)(n,{})}),(0,N.jsx)(P,{disabled:!$t,onClick:()=>$t&&X($t),title:C(`up_one_level`),type:`button`,children:(0,N.jsx)(o,{})}),(0,N.jsx)(ye,{onNavigate:X,path:Z}),(0,N.jsx)(P,{onClick:e=>Ht({x:e.clientX,y:e.clientY}),title:C(`new_folder_or_file`),type:`button`,children:(0,N.jsx)(e,{})}),(0,N.jsx)(P,{onClick:wn,title:C(`search`),type:`button`,children:(0,N.jsx)(a,{})}),Ce.available&&(0,N.jsx)(P,{onClick:e=>Ce.open(e.clientX,e.clientY),title:C(`selection_menu`),type:`button`,children:(0,N.jsx)(ne,{})})]}),q.open&&(0,N.jsx)(Te,{current:sn,focusToken:Ft,matchCase:q.matchCase,mode:q.mode,onClose:()=>{J(e=>({...e,open:!1,query:``})),Rt(0)},onMatchCase:()=>J(e=>({...e,matchCase:!e.matchCase})),onMode:()=>J(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>En(1),onPrevious:()=>En(-1),onQuery:e=>J(t=>({...t,query:e})),onRegex:()=>J(e=>({...e,regex:!e.regex})),query:q.query,regex:q.regex,total:Q.length,onSelectMatches:()=>Bt(e=>e+1)}),(0,N.jsx)(Ke,{allowBackgroundMenu:!0,confirmDelete:Y?.confirmDelete??_().confirmDelete,enableShortcuts:!0,error:yt,find:cn,selectMatchesToken:zt,imageStripHeight:Jt,loading:_t,listing:an,onImageStripHeight:Yt,onOpen:xn,onOpenExternally:bn,onOpenFile:xn,onSelectEntry:yn,onRefresh:()=>Pt(e=>e+1),onSelectionChange:vn,platform:b,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:Y?.openOnSingleClick??_().openOnSingleClick,refreshToken:Nt,pendingRename:Ut,pendingRenameToken:Gt,showCheckboxes:Y?.showCheckboxes??_().showCheckboxes,showDetails:!1,showImages:dn,singleSelect:!c,view:un}),Dn(Sn)]})})]}),Vt&&(0,N.jsx)(Ge,{creationOnly:!0,directory:Z,menu:{x:Vt.x,y:Vt.y,paths:[],background:!0},onClose:()=>Ht(null),onCreateFile:w?e=>void Cn(e):void 0,onCreateFolder:e=>void Cn(null,e),platform:b,shortcuts:Ne()})]});return d?On:(0,Xe.createPortal)((0,N.jsx)(He,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&x()},children:On}),document.body)}function $e(e,t){let n=T(e);return e.endsWith(n)?e+t:e+n+t}function et(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function tt(e){let t=E(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var nt=t.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:m}
    ${({$inline:e})=>e?``:u}
`,rt=t.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,it=t.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,at=t.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,ot=t.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,st=t.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${f}
`,P=t.button`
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
`,ct=t.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${m}
`,lt=t.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ut=t.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,dt=t(j)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ft=t(Ue)`
    gap: 7px;
`,pt=t(p)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,mt=t(ae)`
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
`,ht=30,gt=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function F(){let[e,t]=(0,M.useState)(null),n=O();return(0,M.useEffect)(()=>{if(!n||!g.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,g.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,c=window.outerHeight-window.innerHeight,l={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-c};t(e=>e&&gt(e,l)?e:l)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<ht||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function I(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function L({mode:e,save:t=!1,multiple:n,extensions:r,types:a,typeIndex:o=0,initial:s,initialName:ee=``,defaultExtension:l=``,lastExtension:u=``}){let ne=ie(),f=d(),re=Se(),ae=F(),[p,oe]=(0,M.useState)(null),[se,m]=(0,M.useState)(void 0),[le,_]=(0,M.useState)(null),[ue,de]=(0,M.useState)(0),y=te(ke(p?.themeMode)),[me,he]=(0,M.useState)({}),[ge,ve]=(0,M.useState)(null),[ye,xe]=(0,M.useState)(null),[S,we]=(0,M.useState)(null),Te=(0,M.useRef)(0);(0,M.useEffect)(()=>{g.send({type:`app.ready`})},[]),(0,M.useEffect)(()=>(v(e=>new Promise(t=>{we({id:++Te.current,prompt:e,resolve:t})})),()=>v(null)),[]),(0,M.useEffect)(()=>{fe().then(oe,()=>void 0),x().then(e=>m(e.platform),()=>void 0),_e().then(_,()=>_(null))},[]),(0,M.useEffect)(()=>{je(p?.accentColor,p?.secondaryColor,y)},[p?.accentColor,p?.secondaryColor,y]),(0,M.useEffect)(()=>{b(p?.fonts)},[p?.fonts]),(0,M.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!p?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[p?.backgroundSource]),(0,M.useEffect)(()=>{D(p?.timeFormat,p?.timeFormatPattern),k(p?.relativeTime,p?.relativeTimeWindowMinutes)},[p?.timeFormat,p?.timeFormatPattern,p?.relativeTime,p?.relativeTimeWindowMinutes]);let T=p?.defaultView??pe(),Ee={mode:me.mode??T.mode,iconSize:me.iconSize??T.iconSize,gridSize:me.gridSize??T.gridSize,sort:`name`,sortDescending:!1,columns:ge??T.columns??[`type`,`size`,`modified`]},E=e=>he(t=>({...t,...e})),De=le?.showHidden??p?.showHidden??!1,Oe=e=>{ce(e).then(e=>{_(e),oe(t=>t&&{...t,showHidden:e.showHidden}),de(e=>e+1)},()=>void 0)};return(0,N.jsxs)(R,{$rounded:re,children:[(0,N.jsx)(C,{bounds:ae,settings:p,theme:y}),(0,N.jsxs)(_t,{children:[(0,N.jsx)(vt,{children:(0,N.jsx)(h,{size:20})}),(0,N.jsx)(yt,{...f,children:ne(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,N.jsx)(Ye,{defaults:pe(),onChange:E,onColumns:ve,onShowImages:xe,showImages:ye??T.showImages,toggles:[{id:`hidden`,label:ne(`show_hidden_files`),checked:De,onChange:Oe}],togglesTitle:`display`,view:Ee}),(0,N.jsx)(bt,{children:(0,N.jsx)(z,{onClick:()=>g.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ne(`cancel`),type:`button`,children:(0,N.jsx)(i,{size:12})})})]}),(0,N.jsx)(B,{children:(0,N.jsx)(Qe,{extensions:r,types:I(a),typeIndex:o,initial:s,initialName:ee,defaultExtension:l,lastExtension:u,inline:!0,mode:e,multiple:n,platform:se,onCancel:()=>g.send({type:`pick.cancel`}),onSelect:(e,t,n)=>g.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:ye??T.showImages,fileView:Ee,visibilityVersion:ue,theme:y})}),S&&(0,N.jsx)(Ce,{action:S.prompt.action,delaySeconds:S.prompt.delaySeconds,hits:S.prompt.hits,onCancel:()=>{S.resolve(!1),we(null)},onConfirm:()=>{S.resolve(!0),we(null)},permanent:S.prompt.permanent},S.id),(0,N.jsx)(w,{}),(0,N.jsx)(be,{}),(0,N.jsx)(c,{})]})}var R=t.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,_t=t.header`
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
`,vt=t.span`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
`,yt=t.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bt=t.div`
    display: flex;
    flex-shrink: 0;
`,z=t.button`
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
`,B=t.div`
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
`;export{L as PickerWindow};