import{An as e,At as t,Bt as n,Cr as r,Ei as i,Er as a,Et as o,Ii as s,Kn as ee,Li as c,Lt as l,Ni as u,Rr as te,Ti as ne,Un as re,Ur as ie,Vr as d,Vt as ae,Wr as f,Y as oe,Z as se,_r as p,at as ce,br as le,ci as ue,dr as m,gr as h,ki as g,lr as de,lt as _,mn as et,n as tt,nt as v,oi as y,qt as nt,st as rt,tn as it,ui as at,ut as b,wt as x,xr as ot,zi as S,zt as st}from"./scrollbars-D52j5MTj.js";import{$n as C,$t as w,An as T,At as E,Cn as ct,F as lt,Fn as ut,H as dt,I as D,It as en,J as tn,Jt as nn,L as rn,On as an,Ot as on,R as sn,Rt as cn,U as O,V as ln,Vn as un,Vt as dn,Xt as er,Y as tr,Yt as nr,Z as rr,_n as ir,bn as ar,fn as or,gn as k,l as sr,nt as cr,pn as lr,s as ur,un as dr,vn as ei,wt as ti,yn as ni,z as ri}from"./main-DdNz3Q6G.js";import{t as ii}from"./GalleryView-C0AnyPRt.js";import{t as ai}from"./OverviewView-BzVaH89-.js";var A=S(c(),1),oi=s();function si(e,t){let n=new Map(t.map(e=>[d(e.path),e]));return t.every(t=>e.some(e=>d(e.fullPath)===d(t.path)))?e.map(e=>{let t=n.get(d(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var j=i();function ci({initial:t=``,mode:i=`folder`,multiple:o=!1,extensions:s,types:c,typeIndex:l=0,inline:u=!1,places:f,fileView:se,showImages:le,visibilityVersion:ue=0,save:m=!1,initialName:h=``,defaultExtension:de=``,lastExtension:_=``,theme:tt,platform:v,onCancel:y,onSelect:at}){let b=ne(),x=tr(),ot=cr(`picker`),S=i===`file`,C=A.useMemo(()=>s??[],[s]),w=A.useMemo(()=>c??[],[c]),dt=de.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,an]=A.useState(()=>{if(w.length===0)return C.length===0?`all`:`supported`;let e=e=>e.length===0?-1:w.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(l>=2&&l<=w.length)return l-1;let t=e(dt);if(t>=0)return t;let n=h.lastIndexOf(`.`),r=n>0?e([h.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:l>=1&&l<=w.length?l-1:0}),sn=A.useMemo(()=>typeof D==`number`?w[D]??null:null,[D,w]),O=A.useMemo(()=>typeof D==`number`?sn?.extensions??[]:D===`supported`?C:[],[D,sn,C]),ln=typeof D==`number`?D+1:0,k=(e,t=ln)=>at(e,t,O[0]??``),ur=e=>w.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ci=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},eo=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ur(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},to=e=>{an(e),W(t=>eo(t,typeof e==`number`?w[e]??null:null))},[N,P]=A.useState(t),[F,I]=A.useState(null),[no,ro]=A.useState(!0),[io,ao]=A.useState(null),[L,R]=A.useState(()=>new Set),[oo,so]=A.useState(f??[]),[co,lo]=A.useState([]),[uo,es]=A.useState([]),[z,B]=A.useState([]),[V,H]=A.useState([]),[ts,U]=A.useState(null),[ns,W]=A.useState(()=>{let e=O[0]??``,t=h.lastIndexOf(`.`);return e.length===0||t<=0?h:ur(h.slice(t).toLowerCase())?h.slice(0,t)+e:h}),[G,rs]=A.useState(null),[is,as]=A.useState(`files`),[os,ss]=A.useState(0),[K,q]=A.useState(en),[cs,ls]=A.useState(0),[us,ds]=A.useState(0),[ec,tc]=A.useState(0),[nc,rc]=A.useState(null),[ic,ac]=A.useState(null),[oc,sc]=A.useState(0),[J,cc]=A.useState(null),[lc,uc]=A.useState(()=>lr().imageStripHeight);A.useEffect(()=>{ut().then(cc,()=>cc(null))},[]),A.useEffect(()=>{f?so(f):ni().then(so,()=>so([]))},[f]),A.useEffect(()=>{ei().then(lo,()=>lo([])),ar().then(es,()=>es([]))},[]),A.useEffect(()=>{let e=!0;return ro(!0),ao(null),R(new Set),m||W(S?``:r(N)),ir(N||void 0,!0).then(t=>{e&&(I(t),P(t.path),m||W(S?``:r(t.path)),ro(!1))},t=>{e&&(ao(a(t)),ro(!1))}),()=>{e=!1}},[N,os,S,ue]),A.useEffect(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),ls(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),ds(0)):y();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),dc();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),el();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),ls(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||ou()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),A.useEffect(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),dc()):(e.button===4||e.button===9)&&(e.preventDefault(),el())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&d(t)!==d(N)&&(B(e=>[...e,N]),H([]),as(`files`),P(t))},dc=()=>{let e=z.at(-1);e!==void 0&&(B(e=>e.slice(0,-1)),H(e=>[N,...e]),P(e))},el=()=>{let e=V[0];e!==void 0&&(H(e=>e.slice(1)),B(e=>[...e,N]),P(e))},tl=(e,t)=>{if(e===`back`){let e=z[t];if(e===void 0)return;B(z.slice(0,t)),H([...z.slice(t+1),N,...V]),P(e);return}let n=V[t];n!==void 0&&(B([...z,N,...V.slice(0,t)]),H(V.slice(t+1)),P(n))};A.useEffect(()=>{if(g.available)return p(`picker.navigation`,e=>{switch(e?.direction){case`back`:dc();break;case`forward`:el()}})});let X=F?.path??N,nl=F?.parent??(N?ie(N):null),rl=A.useMemo(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);A.useEffect(()=>{g.available&&X&&g.send({type:`fs.watch`,payload:{paths:[X],owner:rl}})},[X,rl]),A.useEffect(()=>{if(g.available)return()=>g.send({type:`fs.watch`,payload:{paths:[],owner:rl}})},[rl]),A.useEffect(()=>{if(!g.available||!X)return;let e=X;return p(`fs.measure`,t=>{typeof t?.path==`string`&&d(t.path)===d(e)&&un(e).then(({sizes:t,counts:n})=>{I(r=>r&&d(r.path)===d(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let il=A.useRef(F);il.current=F;let al=e=>{let t=il.current?.entries;return!t||!si(t,e)?!1:(I(t=>{let n=t?si(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};A.useEffect(()=>{if(g.available&&X)return p(`fs.changed`,e=>{typeof e?.path==`string`&&d(e.path)===d(X)&&(e.entries&&e.entries.length>0&&al(e.entries)||ir(X,!0,!1,0,void 0,void 0,!0).then(e=>{I(e);let t=new Set(e.entries.map(e=>e.fullPath));R(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let ol=A.useMemo(()=>(F?.entries??[]).filter(e=>e.isDirectory||S&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),[F?.entries,S,O]),sl=A.useMemo(()=>F?{...F,entries:ol}:null,[F,ol]),cl=K.open&&K.query.length>0,Z=A.useMemo(()=>cl?ol.filter(e=>cn(e.name,K)).map(e=>e.fullPath):[],[cl,ol,K]);A.useEffect(()=>{ds(0)},[K.query,K.matchCase,K.regex,F?.path]);let ll=Z.length===0?-1:Math.min(us,Z.length-1),ul=A.useMemo(()=>({...K,currentPath:ll>=0?Z[ll]:null}),[K,ll,Z]),Q=J?.defaultView??lr(),dl=se??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`],showListCategories:Q.showListCategories??!1,showGridCategories:Q.showGridCategories??!0},eu=(le??Q.showImages)&&dr(dl.mode,F?.entries)===`list`,tu=!S||O.length===0,nu=L.size===1?[...L][0]:null,ru=nu!==null&&(F?.entries.find(e=>e.fullPath===nu)?.isDirectory??!1),iu=!m&&tu&&(ru||L.size===0&&ns.trim().length===0),$=ns.trim(),au=$.length>0?ui($)?$:li(X,$):null,ou=()=>{if(no||io)return;if(m){let e=$;if(e.length===0)return;if(!te(e,v)){E(b(`the_file_name_is_not_valid`));return}let t=O[0]??dt[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=ui(e)?e+n:li(X,e+n);nn([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=F?.entries.find(e=>d(e.fullPath)===d(r));rs({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=o?[...L]:[...L].slice(0,1);e.length>0?k(e):au!==null&&$!==r(X)?k([au]):tu&&X&&at([X])},su=A.useCallback(e=>{R(new Set(e));let t=e.length===1&&(ie(e[0])!==X||F?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!m&&o&&e.length>1?W(e.map(e=>`"${r(e)}"`).join(`, `)):e.length===1&&!(m&&t)?W(r(e[0])):m||W(e.length===0&&!S?r(X):``)},[X,S,F,o,m]),cu=e=>{e.length!==0&&(m?W(r(e[0])):k(e))},lu=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):ct(e)},uu=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):m?W(r(e)):S&&k([e])},du=e=>W(e),ed=async(e,t=!1)=>{let n=nc;if(rc(null),!n||!X)return;let r=e===null?await er(X,t):await nr(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&an(`all`),ss(e=>e+1),window.setTimeout(()=>{ac(r.path),sc(e=>e+1)},120))},td=()=>{q(e=>({...e,open:!0})),ls(e=>e+1)},nd=!m&&o&&L.size>1,rd=e=>{ds(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},id=e=>j.jsxs(aa,{children:[j.jsxs(oa,{children:[j.jsx(sa,{children:b(S||m?`file_name`:`folder_3`)}),j.jsx(ca,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ou())},placeholder:nd?b(`count_items_selected`,{count:L.size}):void 0,readOnly:nd,spellCheck:!1,value:ns}),S&&j.jsxs(j.Fragment,{children:[j.jsx(sa,{children:b(`files_of_type`)}),j.jsx(oe,{onChange:e=>to(e===`all`||e===`supported`?e:Number(e)),options:w.length>0?[...w.map((e,t)=>({value:String(t),label:ci(e)})),{value:`all`,label:`${b(`all_files`)} (*.*)`}]:[...C.length>0?[{value:`supported`,label:`${b(`supported_files`)} (${C.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${b(`all_files`)} (*.*)`}],value:String(D)})]})]}),j.jsxs(la,{children:[j.jsx(ua,{onClick:y,type:`button`,children:b(`cancel`)}),j.jsxs(da,{disabled:no||io!==null||(m?$.length===0:L.size===0&&$.length===0&&!tu),onClick:ou,type:`button`,children:[j.jsx(nt,{size:12}),m?b(`save_as`):nd?b(`select_count_files`,{count:L.size}):b(iu?`select_this_folder`:`select_this_file`)]})]}),G!==null&&j.jsx(ri,{conflicts:[{source:G.path,destination:G.path,name:r(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:function(e){let t=r(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}(G.path)}],defaultAction:J?.conflictDefaultAction??T().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;rs(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=li(X,e);nn([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=F?.entries.find(e=>d(e.fullPath)===d(t));rs({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:J?.conflictRememberChoice??T().conflictRememberChoice,subtitle:b(`an_entry_with_that_name_already_exists`),title:b(`overwrite`)}),ts&&j.jsx(on,{items:ts.direction===`back`?[...z].reverse().map((e,t)=>({label:x(e),icon:j.jsx(tn,{location:e}),tooltip:e,onSelect:()=>{U(null),tl(`back`,z.length-1-t)}})):V.map((e,t)=>({label:x(e),icon:j.jsx(tn,{location:e}),tooltip:e,onSelect:()=>{U(null),tl(`forward`,t)}})),onClose:()=>U(null),x:ts.x,y:ts.y})]}),ad=j.jsxs(di,{$inline:u,role:`dialog`,"aria-modal":!u,children:[!u&&j.jsxs(ea,{children:[j.jsxs(ta,{children:[j.jsx(et,{size:16}),b(m?`save_as`:S?`choose_a_file`:`choose_a_folder`)]}),j.jsx(rt,{onClick:y,title:b(`cancel`),type:`button`,children:j.jsx(it,{size:12})})]}),j.jsxs(na,{children:[j.jsx(sr,{activeKind:is===`overview`?`home`:is===`gallery`?`gallery`:`files`,currentPath:X,drives:co,hiddenPanels:[`share`,`ssh`],hiddenViews:S?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:oo.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(R(new Set),W(S?``:r(X)),as(`overview`)):e===`gallery`&&S&&(R(new Set),W(``),as(`gallery`))},places:oo,recent:uo,recentLimit:10}),j.jsx(ra,{children:is===`overview`?j.jsxs(j.Fragment,{children:[j.jsx(ai,{drives:co,theme:tt,historyVersion:0,homePath:oo.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:S?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:su,places:oo,platform:v,readOnly:!0,recent:uo,recentLimit:10,visibilityVersion:ue}),id(W)]}):is===`gallery`?j.jsxs(j.Fragment,{children:[j.jsx(ii,{onPick:e=>k([e]),onSelectionChange:su,platform:v,showCheckboxes:J?.showCheckboxes??T().showCheckboxes,visibilityVersion:ue,view:{...or(),columns:[]}}),id(W)]}):j.jsxs(j.Fragment,{children:[j.jsxs(ia,{children:[j.jsx(M,{disabled:z.length===0,onClick:dc,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:b(`back`),type:`button`,children:j.jsx(st,{})}),j.jsx(M,{disabled:V.length===0,onClick:el,onContextMenu:e=>{if(V.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:b(`forward`),type:`button`,children:j.jsx(n,{})}),j.jsx(M,{disabled:!nl,onClick:()=>nl&&Y(nl),title:b(`up_one_level`),type:`button`,children:j.jsx(ae,{})}),j.jsx(lt,{onNavigate:Y,path:X}),j.jsx(M,{onClick:e=>rc({x:e.clientX,y:e.clientY}),title:b(`new_folder_or_file`),type:`button`,children:j.jsx(re,{})}),j.jsx(M,{onClick:td,title:b(`search`),type:`button`,children:j.jsx(ee,{})}),ot.available&&j.jsx(M,{onClick:e=>ot.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:j.jsx(e,{})})]}),K.open&&j.jsx(rn,{current:ll,focusToken:cs,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),ds(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>rd(1),onPrevious:()=>rd(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>tc(e=>e+1)}),j.jsx(rr,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??T().confirmDelete,enableShortcuts:!0,error:io,find:ul,selectMatchesToken:ec,imageStripHeight:lc,loading:no,listing:sl,onImageStripHeight:uc,onOpen:uu,onOpenExternally:lu,onOpenFile:uu,onSelectEntry:cu,onRefresh:()=>ss(e=>e+1),onSelectionChange:su,platform:v,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??T().openOnSingleClick,refreshToken:os,pendingRename:ic,pendingRenameToken:oc,showCheckboxes:J?.showCheckboxes??T().showCheckboxes,showDetails:!1,showImages:eu,listPreviews:J?.defaultView?.listPreviews??!0,singleSelect:!o,view:dl}),id(du)]})})]}),nc&&j.jsx(ti,{creationOnly:!0,directory:X,menu:{x:nc.x,y:nc.y,paths:[],background:!0},onClose:()=>rc(null),onCreateFile:S?e=>void ed(e):void 0,onCreateFolder:e=>void ed(null,e),platform:v,shortcuts:dn()})]});return u?ad:oi.createPortal(j.jsx(ce,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&y()},children:ad}),document.body)}function li(e,t){let n=f(e);return e.endsWith(n)?e+t:e+n+t}function ui(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}var di=u.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:x}
    ${({$inline:e})=>e?``:t}
`,ea=u.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,ta=u.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,na=u.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,ra=u.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,ia=u.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${o}
`,M=u.button`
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
`,aa=u.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${x}
`,oa=u.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,sa=u.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ca=u(se)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,la=u(v)`
    gap: 7px;
`,ua=u(_)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,da=u(b)`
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
`,eo=30,to=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function N(){let[e,t]=A.useState(null),n=h();return A.useEffect(()=>{if(!n||!g.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,g.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,c=window.outerHeight-window.innerHeight,l={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-c};t(e=>e&&to(e,l)?e:l)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<eo||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function P(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function F({mode:e,save:t=!1,multiple:n,extensions:r,types:i,typeIndex:a=0,initial:o,initialName:s=``,defaultExtension:ee=``,lastExtension:c=``}){let u=ne(),te=at(),re=D(),ie=N(),[d,ae]=A.useState(null),[f,oe]=A.useState(void 0),[se,p]=A.useState(null),[ce,h]=A.useState(0),_=y(m(d?.themeMode)),[et,v]=A.useState({}),[nt,rt]=A.useState(null),[b,x]=A.useState(null),[S,st]=A.useState(null),T=A.useRef(0);A.useEffect(()=>{g.send({type:`app.ready`})},[]),A.useEffect(()=>(C(e=>new Promise(t=>{st({id:++T.current,prompt:e,resolve:t})})),()=>C(null)),[]),A.useEffect(()=>{ut().then(ae,()=>void 0),w().then(e=>oe(e.platform),()=>void 0),k().then(p,()=>p(null))},[]),A.useEffect(()=>{de(d?.accentColor,d?.secondaryColor,_)},[d?.accentColor,d?.secondaryColor,_]),A.useEffect(()=>{ur(d?.fonts)},[d?.fonts]),A.useEffect(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!d?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[d?.backgroundSource]),A.useEffect(()=>{ot(d?.timeFormat,d?.timeFormatPattern),le(d?.relativeTime,d?.relativeTimeWindowMinutes)},[d?.timeFormat,d?.timeFormatPattern,d?.relativeTime,d?.relativeTimeWindowMinutes]);let E=d?.defaultView??lr(),ct={mode:et.mode??E.mode,iconSize:et.iconSize??E.iconSize,gridSize:et.gridSize??E.gridSize,sort:`name`,sortDescending:!1,columns:nt??E.columns??[`type`,`size`,`modified`],showListCategories:E.showListCategories??!1,showGridCategories:E.showGridCategories??!0},lt=e=>v(t=>({...t,...e})),en=se?.showHidden??d?.showHidden??!1,tn=e=>{an(e).then(e=>{p(e),ae(t=>t&&{...t,showHidden:e.showHidden}),h(e=>e+1)},()=>void 0)};return j.jsxs(I,{$rounded:re,children:[j.jsx(O,{bounds:ie,settings:d,theme:_}),j.jsxs(no,{children:[j.jsx(ro,{children:j.jsx(l,{size:20})}),j.jsx(io,{...te,children:u(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),j.jsx(tt,{autoMode:!0,defaults:lr(),onChange:lt,onColumns:rt,onShowImages:x,showImages:b??E.showImages,toggles:[{id:`hidden`,label:u(`show_hidden_files`),checked:en,onChange:tn}],togglesTitle:`display`,view:ct}),j.jsx(ao,{children:j.jsx(L,{onClick:()=>g.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:u(`cancel`),type:`button`,children:j.jsx(it,{size:12})})})]}),j.jsx(R,{children:j.jsx(ci,{extensions:r,types:P(i),typeIndex:a,initial:o,initialName:s,defaultExtension:ee,lastExtension:c,inline:!0,mode:e,multiple:n,platform:f,onCancel:()=>g.send({type:`pick.cancel`}),onSelect:(e,t,n)=>g.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:b??E.showImages,fileView:ct,visibilityVersion:ce,theme:_})}),S&&j.jsx(dt,{action:S.prompt.action,delaySeconds:S.prompt.delaySeconds,hits:S.prompt.hits,onCancel:()=>{S.resolve(!1),st(null)},onConfirm:()=>{S.resolve(!0),st(null)},permanent:S.prompt.permanent},S.id),j.jsx(ln,{}),j.jsx(sn,{}),j.jsx(ue,{})]})}var I=u.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,no=u.header`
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
`,ro=u.span`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
`,io=u.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ao=u.div`
    display: flex;
    flex-shrink: 0;
`,L=u.button`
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
`,R=u.div`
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