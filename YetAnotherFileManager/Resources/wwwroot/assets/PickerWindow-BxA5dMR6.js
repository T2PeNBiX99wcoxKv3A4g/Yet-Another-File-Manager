import{Br as e,En as t,Et as n,Fi as r,Ft as i,Hn as a,It as o,Lr as s,Lt as ee,Mi as c,Ni as l,Nt as u,Pr as te,Si as d,Sr as ne,St as f,Ti as p,Ut as re,Y as ie,Z as ae,Zt as oe,_r as se,ar as ce,at as m,bt as h,fr as le,gr as g,ii as ue,it as _,ki as v,n as de,ni as y,nt as et,oi as tt,pr as nt,sr as rt,un as it,xi as at,yr as b,zn as ot,zr as st}from"./scrollbars-B5KxxwHV.js";import{$t as x,Cn as ct,Dt as lt,En as S,F as ut,H as C,I as w,J as dt,L as en,Nn as T,Nt as tn,Qt as nn,R as E,Rn as rn,Sn as an,Tt as on,U as sn,V as D,Vt as cn,Wn as ln,Wt as un,Y as dn,Z as er,Zt as tr,bn as nr,gn as rr,hn as ir,jn as ar,jt as or,l as sr,nn as cr,nr as O,nt as lr,pn as ur,s as dr,wt as k,xn as ei,yn as ti,z as ni,zt as ri}from"./main-Gtsdl7CY.js";import{t as ii}from"./GalleryView-DPFq6BfM.js";import{t as ai}from"./OverviewView-Bvj3iKN9.js";var A=r(l(),1),oi=c();function si(e,t){let n=new Map(t.map(e=>[s(e.path),e]));return t.every(t=>e.some(e=>s(e.fullPath)===s(t.path)))?e.map(e=>{let t=n.get(s(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var j=d();function ci({initial:e=``,mode:n=`folder`,multiple:r=!1,extensions:c,types:l,typeIndex:u=0,inline:d=!1,places:f,fileView:ae,showImages:se,visibilityVersion:ce=0,save:m=!1,initialName:h=``,defaultExtension:le=``,lastExtension:g=``,theme:ue,platform:_,onCancel:v,onSelect:de}){let y=at(),tt=dn(),rt=lr(`picker`),C=n===`file`,w=A.useMemo(()=>c??[],[c]),E=A.useMemo(()=>l??[],[l]),sn=le.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,ar]=A.useState(()=>{if(E.length===0)return w.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(u>=2&&u<=E.length)return u-1;let t=e(sn);if(t>=0)return t;let n=h.lastIndexOf(`.`),r=n>0?e([h.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(g.length>0?[g.startsWith(`.`)?g.toLowerCase():`.${g}`.toLowerCase()]:[]);return i>=0?i:u>=1&&u<=E.length?u-1:0}),cr=A.useMemo(()=>typeof D==`number`?E[D]??null:null,[D,E]),O=A.useMemo(()=>typeof D==`number`?cr?.extensions??[]:D===`supported`?w:[],[D,cr,w]),dr=typeof D==`number`?D+1:0,k=(e,t=dr)=>de(e,t,O[0]??``),ti=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ci=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},eo=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ti(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},to=e=>{ar(e),W(t=>eo(t,typeof e==`number`?E[e]??null:null))},[N,P]=A.useState(e),[F,I]=A.useState(null),[no,ro]=A.useState(!0),[io,ao]=A.useState(null),[L,R]=A.useState(()=>new Set),[oo,so]=A.useState(f??[]),[co,lo]=A.useState([]),[uo,es]=A.useState([]),[z,B]=A.useState([]),[V,H]=A.useState([]),[ts,U]=A.useState(null),[ns,W]=A.useState(()=>{let e=O[0]??``,t=h.lastIndexOf(`.`);return e.length===0||t<=0?h:ti(h.slice(t).toLowerCase())?h.slice(0,t)+e:h}),[G,rs]=A.useState(null),[is,as]=A.useState(`files`),[os,ss]=A.useState(0),[K,q]=A.useState(ri),[cs,ls]=A.useState(0),[us,ds]=A.useState(0),[ec,tc]=A.useState(0),[nc,rc]=A.useState(null),[ic,ac]=A.useState(null),[oc,sc]=A.useState(0),[J,cc]=A.useState(null),[lc,uc]=A.useState(()=>rr().imageStripHeight);A.useEffect(()=>{rn().then(cc,()=>cc(null))},[]),A.useEffect(()=>{f?so(f):an().then(so,()=>so([]))},[f]),A.useEffect(()=>{ei().then(lo,()=>lo([])),ct().then(es,()=>es([]))},[]),A.useEffect(()=>{let e=!0;return ro(!0),ao(null),R(new Set),m||W(C?``:b(N)),nr(N||void 0,!0).then(t=>{e&&(I(t),P(t.path),m||W(C?``:b(t.path)),ro(!1))},t=>{e&&(ao(ne(t)),ro(!1))}),()=>{e=!1}},[N,os,C,ce]),A.useEffect(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),ls(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),ds(0)):v();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),dc();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),el();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),ls(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||ou()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),A.useEffect(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),dc()):(e.button===4||e.button===9)&&(e.preventDefault(),el())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&s(t)!==s(N)&&(B(e=>[...e,N]),H([]),as(`files`),P(t))},dc=()=>{let e=z.at(-1);e!==void 0&&(B(e=>e.slice(0,-1)),H(e=>[N,...e]),P(e))},el=()=>{let e=V[0];e!==void 0&&(H(e=>e.slice(1)),B(e=>[...e,N]),P(e))},tl=(e,t)=>{if(e===`back`){let e=z[t];if(e===void 0)return;B(z.slice(0,t)),H([...z.slice(t+1),N,...V]),P(e);return}let n=V[t];n!==void 0&&(B([...z,N,...V.slice(0,t)]),H(V.slice(t+1)),P(n))};A.useEffect(()=>{if(p.available)return nt(`picker.navigation`,e=>{switch(e?.direction){case`back`:dc();break;case`forward`:el()}})});let X=F?.path??N,nl=F?.parent??(N?st(N):null),rl=A.useMemo(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);A.useEffect(()=>{p.available&&X&&p.send({type:`fs.watch`,payload:{paths:[X],owner:rl}})},[X,rl]),A.useEffect(()=>{if(p.available)return()=>p.send({type:`fs.watch`,payload:{paths:[],owner:rl}})},[rl]),A.useEffect(()=>{if(!p.available||!X)return;let e=X;return nt(`fs.measure`,t=>{typeof t?.path==`string`&&s(t.path)===s(e)&&ln(e).then(({sizes:t,counts:n})=>{I(r=>r&&s(r.path)===s(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let il=A.useRef(F);il.current=F;let al=e=>{let t=il.current?.entries;return!t||!si(t,e)?!1:(I(t=>{let n=t?si(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};A.useEffect(()=>{if(p.available&&X)return nt(`fs.changed`,e=>{typeof e?.path==`string`&&s(e.path)===s(X)&&(e.entries&&e.entries.length>0&&al(e.entries)||nr(X,!0,!1,0,void 0,void 0,!0).then(e=>{I(e);let t=new Set(e.entries.map(e=>e.fullPath));R(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let ol=A.useMemo(()=>(F?.entries??[]).filter(e=>e.isDirectory||C&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),[F?.entries,C,O]),sl=A.useMemo(()=>F?{...F,entries:ol}:null,[F,ol]),cl=K.open&&K.query.length>0,Z=A.useMemo(()=>cl?ol.filter(e=>cn(e.name,K)).map(e=>e.fullPath):[],[cl,ol,K]);A.useEffect(()=>{ds(0)},[K.query,K.matchCase,K.regex,F?.path]);let ll=Z.length===0?-1:Math.min(us,Z.length-1),ul=A.useMemo(()=>({...K,currentPath:ll>=0?Z[ll]:null}),[K,ll,Z]),Q=J?.defaultView??rr(),dl=ae??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`],showListCategories:Q.showListCategories??!1,showGridCategories:Q.showGridCategories??!0},eu=(se??Q.showImages)&&ur(dl.mode,F?.entries)===`list`,tu=!C||O.length===0,nu=L.size===1?[...L][0]:null,ru=nu!==null&&(F?.entries.find(e=>e.fullPath===nu)?.isDirectory??!1),iu=!m&&tu&&(ru||L.size===0&&ns.trim().length===0),$=ns.trim(),au=$.length>0?ui($)?$:li(X,$):null,ou=()=>{if(no||io)return;if(m){let e=$;if(e.length===0)return;if(!te(e,_)){tn(y(`the_file_name_is_not_valid`));return}let t=O[0]??sn[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=ui(e)?e+n:li(X,e+n);tr([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=F?.entries.find(e=>s(e.fullPath)===s(r));rs({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=r?[...L]:[...L].slice(0,1);e.length>0?k(e):au!==null&&$!==b(X)?k([au]):tu&&X&&de([X])},su=A.useCallback(e=>{R(new Set(e));let t=e.length===1&&(st(e[0])!==X||F?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!m&&r&&e.length>1?W(e.map(e=>`"${b(e)}"`).join(`, `)):e.length===1&&!(m&&t)?W(b(e[0])):m||W(e.length===0&&!C?b(X):``)},[X,C,F,r,m]),cu=e=>{e.length!==0&&(m?W(b(e[0])):k(e))},lu=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):S(e)},uu=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):m?W(b(e)):C&&k([e])},du=e=>W(e),ed=async(e,t=!1)=>{let n=nc;if(rc(null),!n||!X)return;let r=e===null?await x(X,t):await nn(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&ar(`all`),ss(e=>e+1),window.setTimeout(()=>{ac(r.path),sc(e=>e+1)},120))},td=()=>{q(e=>({...e,open:!0})),ls(e=>e+1)},nd=!m&&r&&L.size>1,rd=e=>{ds(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},id=e=>j.jsxs(aa,{children:[j.jsxs(oa,{children:[j.jsx(sa,{children:y(C||m?`file_name`:`folder_3`)}),j.jsx(ca,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ou())},placeholder:nd?y(`count_items_selected`,{count:L.size}):void 0,readOnly:nd,spellCheck:!1,value:ns}),C&&j.jsxs(j.Fragment,{children:[j.jsx(sa,{children:y(`files_of_type`)}),j.jsx(ie,{onChange:e=>to(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:ci(e)})),{value:`all`,label:`${y(`all_files`)} (*.*)`}]:[...w.length>0?[{value:`supported`,label:`${y(`supported_files`)} (${w.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${y(`all_files`)} (*.*)`}],value:String(D)})]})]}),j.jsxs(la,{children:[j.jsx(ua,{onClick:v,type:`button`,children:y(`cancel`)}),j.jsxs(da,{disabled:no||io!==null||(m?$.length===0:L.size===0&&$.length===0&&!tu),onClick:ou,type:`button`,children:[j.jsx(re,{size:12}),m?y(`save_as`):nd?y(`select_count_files`,{count:L.size}):y(iu?`select_this_folder`:`select_this_file`)]})]}),G!==null&&j.jsx(ni,{conflicts:[{source:G.path,destination:G.path,name:b(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:function(e){let t=b(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}(G.path)}],defaultAction:J?.conflictDefaultAction??T().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;rs(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=li(X,e);tr([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=F?.entries.find(e=>s(e.fullPath)===s(t));rs({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:J?.conflictRememberChoice??T().conflictRememberChoice,subtitle:y(`an_entry_with_that_name_already_exists`),title:y(`overwrite`)}),ts&&j.jsx(or,{items:ts.direction===`back`?[...z].reverse().map((e,t)=>({label:tt(e),icon:j.jsx(dt,{location:e}),tooltip:e,onSelect:()=>{U(null),tl(`back`,z.length-1-t)}})):V.map((e,t)=>({label:tt(e),icon:j.jsx(dt,{location:e}),tooltip:e,onSelect:()=>{U(null),tl(`forward`,t)}})),onClose:()=>U(null),x:ts.x,y:ts.y})]}),ad=j.jsxs(di,{$inline:d,role:`dialog`,"aria-modal":!d,children:[!d&&j.jsxs(ea,{children:[j.jsxs(ta,{children:[j.jsx(it,{size:16}),y(m?`save_as`:C?`choose_a_file`:`choose_a_folder`)]}),j.jsx(et,{onClick:v,title:y(`cancel`),type:`button`,children:j.jsx(oe,{size:12})})]}),j.jsxs(na,{children:[j.jsx(sr,{activeKind:is===`overview`?`home`:is===`gallery`?`gallery`:`files`,currentPath:X,drives:co,hiddenPanels:[`share`,`ssh`],hiddenViews:C?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:oo.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(R(new Set),W(C?``:b(X)),as(`overview`)):e===`gallery`&&C&&(R(new Set),W(``),as(`gallery`))},places:oo,recent:uo,recentLimit:10}),j.jsx(ra,{children:is===`overview`?j.jsxs(j.Fragment,{children:[j.jsx(ai,{drives:co,theme:ue,historyVersion:0,homePath:oo.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:C?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:su,places:oo,platform:_,readOnly:!0,recent:uo,recentLimit:10,visibilityVersion:ce}),id(W)]}):is===`gallery`?j.jsxs(j.Fragment,{children:[j.jsx(ii,{onPick:e=>k([e]),onSelectionChange:su,platform:_,showCheckboxes:J?.showCheckboxes??T().showCheckboxes,visibilityVersion:ce,view:{...ir(),columns:[]}}),id(W)]}):j.jsxs(j.Fragment,{children:[j.jsxs(ia,{children:[j.jsx(M,{disabled:z.length===0,onClick:dc,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:y(`back`),type:`button`,children:j.jsx(i,{})}),j.jsx(M,{disabled:V.length===0,onClick:el,onContextMenu:e=>{if(V.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:y(`forward`),type:`button`,children:j.jsx(o,{})}),j.jsx(M,{disabled:!nl,onClick:()=>nl&&Y(nl),title:y(`up_one_level`),type:`button`,children:j.jsx(ee,{})}),j.jsx(ut,{onNavigate:Y,path:X}),j.jsx(M,{onClick:e=>rc({x:e.clientX,y:e.clientY}),title:y(`new_folder_or_file`),type:`button`,children:j.jsx(ot,{})}),j.jsx(M,{onClick:td,title:y(`search`),type:`button`,children:j.jsx(a,{})}),rt.available&&j.jsx(M,{onClick:e=>rt.open(e.clientX,e.clientY),title:y(`selection_menu`),type:`button`,children:j.jsx(t,{})})]}),K.open&&j.jsx(en,{current:ll,focusToken:cs,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),ds(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>rd(1),onPrevious:()=>rd(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>tc(e=>e+1)}),j.jsx(er,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??T().confirmDelete,enableShortcuts:!0,error:io,find:ul,selectMatchesToken:ec,imageStripHeight:lc,loading:no,listing:sl,onImageStripHeight:uc,onOpen:uu,onOpenExternally:lu,onOpenFile:uu,onSelectEntry:cu,onRefresh:()=>ss(e=>e+1),onSelectionChange:su,platform:_,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??T().openOnSingleClick,refreshToken:os,pendingRename:ic,pendingRenameToken:oc,showCheckboxes:J?.showCheckboxes??T().showCheckboxes,showDetails:!1,showImages:eu,listPreviews:J?.defaultView?.listPreviews??!0,singleSelect:!r,view:dl}),id(du)]})})]}),nc&&j.jsx(lt,{creationOnly:!0,directory:X,menu:{x:nc.x,y:nc.y,paths:[],background:!0},onClose:()=>rc(null),onCreateFile:C?e=>void ed(e):void 0,onCreateFolder:e=>void ed(null,e),platform:_,shortcuts:un()})]});return d?ad:oi.createPortal(j.jsx(on,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&v()},children:ad}),document.body)}function li(t,n){let r=e(t);return t.endsWith(r)?t+n:t+r+n}function ui(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}var di=v.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:h}
    ${({$inline:e})=>e?``:n}
`,ea=v.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,ta=v.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,na=v.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,ra=v.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,ia=v.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${f}
`,M=v.button`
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
`,aa=v.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${h}
`,oa=v.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,sa=v.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ca=v(ae)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,la=v(k)`
    gap: 7px;
`,ua=v(_)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,da=v(m)`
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
`,eo=30,to=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function N(){let[e,t]=A.useState(null),n=le();return A.useEffect(()=>{if(!n||!p.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,p.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,c=window.outerHeight-window.innerHeight,l={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-c};t(e=>e&&to(e,l)?e:l)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<eo||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function P(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function F({mode:e,save:t=!1,multiple:n,extensions:r,types:i,typeIndex:a=0,initial:o,initialName:s=``,defaultExtension:ee=``,lastExtension:c=``}){let l=at(),te=tt(),d=w(),ne=N(),[f,re]=A.useState(null),[ie,ae]=A.useState(void 0),[m,h]=A.useState(null),[le,_]=A.useState(0),v=y(rt(f?.themeMode)),[et,nt]=A.useState({}),[it,b]=A.useState(null),[ot,st]=A.useState(null),[x,ct]=A.useState(null),lt=A.useRef(0);A.useEffect(()=>{p.send({type:`app.ready`})},[]),A.useEffect(()=>(O(e=>new Promise(t=>{ct({id:++lt.current,prompt:e,resolve:t})})),()=>O(null)),[]),A.useEffect(()=>{rn().then(re,()=>void 0),cr().then(e=>ae(e.platform),()=>void 0),ti().then(h,()=>h(null))},[]),A.useEffect(()=>{ce(f?.accentColor,f?.secondaryColor,v)},[f?.accentColor,f?.secondaryColor,v]),A.useEffect(()=>{dr(f?.fonts)},[f?.fonts]),A.useEffect(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!f?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[f?.backgroundSource]),A.useEffect(()=>{se(f?.timeFormat,f?.timeFormatPattern),g(f?.relativeTime,f?.relativeTimeWindowMinutes)},[f?.timeFormat,f?.timeFormatPattern,f?.relativeTime,f?.relativeTimeWindowMinutes]);let S=f?.defaultView??rr(),ut={mode:et.mode??S.mode,iconSize:et.iconSize??S.iconSize,gridSize:et.gridSize??S.gridSize,sort:`name`,sortDescending:!1,columns:it??S.columns??[`type`,`size`,`modified`],showListCategories:S.showListCategories??!1,showGridCategories:S.showGridCategories??!0},dt=e=>nt(t=>({...t,...e})),en=m?.showHidden??f?.showHidden??!1,T=e=>{ar(e).then(e=>{h(e),re(t=>t&&{...t,showHidden:e.showHidden}),_(e=>e+1)},()=>void 0)};return j.jsxs(I,{$rounded:d,children:[j.jsx(sn,{bounds:ne,settings:f,theme:v}),j.jsxs(no,{children:[j.jsx(ro,{children:j.jsx(u,{size:20})}),j.jsx(io,{...te,children:l(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),j.jsx(de,{autoMode:!0,defaults:rr(),onChange:dt,onColumns:b,onShowImages:st,showImages:ot??S.showImages,toggles:[{id:`hidden`,label:l(`show_hidden_files`),checked:en,onChange:T}],togglesTitle:`display`,view:ut}),j.jsx(ao,{children:j.jsx(L,{onClick:()=>p.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:l(`cancel`),type:`button`,children:j.jsx(oe,{size:12})})})]}),j.jsx(R,{children:j.jsx(ci,{extensions:r,types:P(i),typeIndex:a,initial:o,initialName:s,defaultExtension:ee,lastExtension:c,inline:!0,mode:e,multiple:n,platform:ie,onCancel:()=>p.send({type:`pick.cancel`}),onSelect:(e,t,n)=>p.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:ot??S.showImages,fileView:ut,visibilityVersion:le,theme:v})}),x&&j.jsx(C,{action:x.prompt.action,delaySeconds:x.prompt.delaySeconds,hits:x.prompt.hits,onCancel:()=>{x.resolve(!1),ct(null)},onConfirm:()=>{x.resolve(!0),ct(null)},permanent:x.prompt.permanent},x.id),j.jsx(D,{}),j.jsx(E,{}),j.jsx(ue,{})]})}var I=v.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,no=v.header`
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
`,ro=v.span`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
`,io=v.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ao=v.div`
    display: flex;
    flex-shrink: 0;
`,L=v.button`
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
`,R=v.div`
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