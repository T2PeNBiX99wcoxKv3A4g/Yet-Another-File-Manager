import{Br as e,En as t,Et as n,Fi as r,Ft as i,Hn as a,It as o,Lr as s,Lt as ee,Mi as te,Ni as c,Nt as l,Pr as ne,Si as u,Sr as re,St as d,Ti as f,Ut as ie,Y as ae,Z as oe,Zt as se,_r as ce,ar as le,at as p,bt as m,fr as ue,gr as h,ii as de,it as g,ki as _,n as et,ni as v,nt as tt,oi as nt,pr as rt,sr as it,un as at,xi as ot,yr as y,zn as st,zr as ct}from"./scrollbars-wwZAxyX7.js";import{$t as b,Cn as lt,Dt as ut,En as x,F as dt,H as S,I as C,J as en,L as tn,Nn as w,Nt as nn,Qt as rn,R as T,Rn as an,Sn as on,Tt as sn,U as cn,V as E,Vt as ln,Wn as un,Wt as dn,Y as er,Z as tr,Zt as nr,bn as rr,gn as D,hn as ir,jn as ar,jt as or,l as sr,nn as cr,nr as O,nt as lr,pn as ur,s as dr,wt as k,xn as ei,yn as ti,z as ni,zt as ri}from"./main-Skh47A74.js";import{t as ii}from"./GalleryView-CeEM9PLo.js";import{t as ai}from"./OverviewView-BzJlt3Iu.js";var A=r(c(),1),oi=te();function si(e,t){let n=new Map(t.map(e=>[s(e.path),e]));return t.every(t=>e.some(e=>s(e.fullPath)===s(t.path)))?e.map(e=>{let t=n.get(s(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var j=u();function ci({initial:e=``,mode:n=`folder`,multiple:r=!1,extensions:te,types:c,typeIndex:l=0,inline:u=!1,places:d,fileView:oe,showImages:ce,visibilityVersion:le=0,save:p=!1,initialName:m=``,defaultExtension:ue=``,lastExtension:h=``,theme:de,platform:g,onCancel:_,onSelect:et}){let v=ot(),nt=er(),it=lr(`picker`),S=n===`file`,C=te??[],T=c??[],cn=ue.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[E,ar]=A.useState(()=>{if(T.length===0)return C.length===0?`all`:`supported`;let e=e=>e.length===0?-1:T.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(l>=2&&l<=T.length)return l-1;let t=e(cn);if(t>=0)return t;let n=m.lastIndexOf(`.`),r=n>0?e([m.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(h.length>0?[h.startsWith(`.`)?h.toLowerCase():`.${h}`.toLowerCase()]:[]);return i>=0?i:l>=1&&l<=T.length?l-1:0}),cr=typeof E==`number`?T[E]??null:null,O=typeof E==`number`?cr?.extensions??[]:E===`supported`?C:[],dr=typeof E==`number`?E+1:0,k=(e,t=dr)=>et(e,t,O[0]??``),ti=e=>T.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ci=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},eo=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ti(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},to=e=>{ar(e),W(t=>eo(t,typeof e==`number`?T[e]??null:null))},[N,P]=A.useState(e),[F,I]=A.useState(null),[no,ro]=A.useState(!0),[io,ao]=A.useState(null),[L,R]=A.useState(()=>new Set),[oo,so]=A.useState(d??[]),[co,lo]=A.useState([]),[uo,es]=A.useState([]),[z,B]=A.useState([]),[V,H]=A.useState([]),[ts,U]=A.useState(null),[ns,W]=A.useState(()=>{let e=O[0]??``,t=m.lastIndexOf(`.`);return e.length===0||t<=0?m:ti(m.slice(t).toLowerCase())?m.slice(0,t)+e:m}),[G,rs]=A.useState(null),[is,as]=A.useState(`files`),[os,ss]=A.useState(0),[K,q]=A.useState(ri),[cs,ls]=A.useState(0),[us,ds]=A.useState(0),[ec,tc]=A.useState(0),[nc,rc]=A.useState(null),[ic,ac]=A.useState(null),[oc,sc]=A.useState(0),[J,cc]=A.useState(null),[lc,uc]=A.useState(()=>D().imageStripHeight);A.useEffect(()=>{an().then(cc,()=>cc(null))},[]),A.useEffect(()=>{d?so(d):on().then(so,()=>so([]))},[d]),A.useEffect(()=>{ei().then(lo,()=>lo([])),lt().then(es,()=>es([]))},[]),A.useEffect(()=>{let e=!0;return ro(!0),ao(null),R(new Set),p||W(S?``:y(N)),rr(N||void 0,!0).then(t=>{e&&(I(t),P(t.path),p||W(S?``:y(t.path)),ro(!1))},t=>{e&&(ao(re(t)),ro(!1))}),()=>{e=!1}},[N,os,S,le]),A.useEffect(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),ls(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),ds(0)):_();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),dc();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),el();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),ls(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||ou()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),A.useEffect(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),dc()):(e.button===4||e.button===9)&&(e.preventDefault(),el())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&s(t)!==s(N)&&(B(e=>[...e,N]),H([]),as(`files`),P(t))},dc=()=>{let e=z.at(-1);e!==void 0&&(B(e=>e.slice(0,-1)),H(e=>[N,...e]),P(e))},el=()=>{let e=V[0];e!==void 0&&(H(e=>e.slice(1)),B(e=>[...e,N]),P(e))},tl=(e,t)=>{if(e===`back`){let e=z[t];if(e===void 0)return;B(z.slice(0,t)),H([...z.slice(t+1),N,...V]),P(e);return}let n=V[t];n!==void 0&&(B([...z,N,...V.slice(0,t)]),H(V.slice(t+1)),P(n))};A.useEffect(()=>{if(f.available)return rt(`picker.navigation`,e=>{switch(e?.direction){case`back`:dc();break;case`forward`:el()}})});let X=F?.path??N,nl=F?.parent??(N?ct(N):null),rl=A.useMemo(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);A.useEffect(()=>{f.available&&X&&f.send({type:`fs.watch`,payload:{paths:[X],owner:rl}})},[X,rl]),A.useEffect(()=>{if(f.available)return()=>f.send({type:`fs.watch`,payload:{paths:[],owner:rl}})},[rl]),A.useEffect(()=>{if(!f.available||!X)return;let e=X;return rt(`fs.measure`,t=>{typeof t?.path==`string`&&s(t.path)===s(e)&&un(e).then(({sizes:t,counts:n})=>{I(r=>r&&s(r.path)===s(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let il=A.useRef(F);il.current=F;let al=e=>{let t=il.current?.entries;return!t||!si(t,e)?!1:(I(t=>{let n=t?si(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};A.useEffect(()=>{if(f.available&&X)return rt(`fs.changed`,e=>{typeof e?.path==`string`&&s(e.path)===s(X)&&(e.entries&&e.entries.length>0&&al(e.entries)||rr(X,!0,!1,0,void 0,void 0,!0).then(e=>{I(e);let t=new Set(e.entries.map(e=>e.fullPath));R(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let ol=(F?.entries??[]).filter(e=>e.isDirectory||S&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),sl=F?{...F,entries:ol}:null,cl=K.open&&K.query.length>0,Z=A.useMemo(()=>cl?ol.filter(e=>ln(e.name,K)).map(e=>e.fullPath):[],[cl,ol,K]);A.useEffect(()=>{ds(0)},[K.query,K.matchCase,K.regex,F?.path]);let ll=Z.length===0?-1:Math.min(us,Z.length-1),ul=A.useMemo(()=>({...K,currentPath:ll>=0?Z[ll]:null}),[K,ll,Z]),Q=J?.defaultView??D(),dl=oe??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`],showListCategories:Q.showListCategories??!1,showGridCategories:Q.showGridCategories??!0},eu=(ce??Q.showImages)&&ur(dl.mode,F?.entries)===`list`,tu=!S||O.length===0,nu=L.size===1?[...L][0]:null,ru=nu!==null&&(F?.entries.find(e=>e.fullPath===nu)?.isDirectory??!1),iu=!p&&tu&&(ru||L.size===0&&ns.trim().length===0),$=ns.trim(),au=$.length>0?ui($)?$:li(X,$):null,ou=()=>{if(no||io)return;if(p){let e=$;if(e.length===0)return;if(!ne(e,g)){nn(v(`the_file_name_is_not_valid`));return}let t=O[0]??cn[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=ui(e)?e+n:li(X,e+n);nr([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=F?.entries.find(e=>s(e.fullPath)===s(r));rs({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=r?[...L]:[...L].slice(0,1);e.length>0?k(e):au!==null&&$!==y(X)?k([au]):tu&&X&&et([X])},su=A.useCallback(e=>{R(new Set(e));let t=e.length===1&&(ct(e[0])!==X||F?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!p&&r&&e.length>1?W(e.map(e=>`"${y(e)}"`).join(`, `)):e.length===1&&!(p&&t)?W(y(e[0])):p||W(e.length===0&&!S?y(X):``)},[X,S,F,r,p]),cu=e=>{e.length!==0&&(p?W(y(e[0])):k(e))},lu=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):x(e)},uu=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):p?W(y(e)):S&&k([e])},du=e=>W(e),ed=async(e,t=!1)=>{let n=nc;if(rc(null),!n||!X)return;let r=e===null?await b(X,t):await rn(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&ar(`all`),ss(e=>e+1),window.setTimeout(()=>{ac(r.path),sc(e=>e+1)},120))},td=()=>{q(e=>({...e,open:!0})),ls(e=>e+1)},nd=!p&&r&&L.size>1,rd=e=>{ds(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},id=e=>j.jsxs(aa,{children:[j.jsxs(oa,{children:[j.jsx(sa,{children:v(S||p?`file_name`:`folder_3`)}),j.jsx(ca,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ou())},placeholder:nd?v(`count_items_selected`,{count:L.size}):void 0,readOnly:nd,spellCheck:!1,value:ns}),S&&j.jsxs(j.Fragment,{children:[j.jsx(sa,{children:v(`files_of_type`)}),j.jsx(ae,{onChange:e=>to(e===`all`||e===`supported`?e:Number(e)),options:T.length>0?[...T.map((e,t)=>({value:String(t),label:ci(e)})),{value:`all`,label:`${v(`all_files`)} (*.*)`}]:[...C.length>0?[{value:`supported`,label:`${v(`supported_files`)} (${C.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${v(`all_files`)} (*.*)`}],value:String(E)})]})]}),j.jsxs(la,{children:[j.jsx(ua,{onClick:_,type:`button`,children:v(`cancel`)}),j.jsxs(da,{disabled:no||io!==null||(p?$.length===0:L.size===0&&$.length===0&&!tu),onClick:ou,type:`button`,children:[j.jsx(ie,{size:12}),p?v(`save_as`):nd?v(`select_count_files`,{count:L.size}):v(iu?`select_this_folder`:`select_this_file`)]})]}),G!==null&&j.jsx(ni,{conflicts:[{source:G.path,destination:G.path,name:y(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:function(e){let t=y(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}(G.path)}],defaultAction:J?.conflictDefaultAction??w().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;rs(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=li(X,e);nr([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=F?.entries.find(e=>s(e.fullPath)===s(t));rs({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:J?.conflictRememberChoice??w().conflictRememberChoice,subtitle:v(`an_entry_with_that_name_already_exists`),title:v(`overwrite`)}),ts&&j.jsx(or,{items:ts.direction===`back`?[...z].reverse().map((e,t)=>({label:nt(e),icon:j.jsx(en,{location:e}),tooltip:e,onSelect:()=>{U(null),tl(`back`,z.length-1-t)}})):V.map((e,t)=>({label:nt(e),icon:j.jsx(en,{location:e}),tooltip:e,onSelect:()=>{U(null),tl(`forward`,t)}})),onClose:()=>U(null),x:ts.x,y:ts.y})]}),ad=j.jsxs(di,{$inline:u,role:`dialog`,"aria-modal":!u,children:[!u&&j.jsxs(ea,{children:[j.jsxs(ta,{children:[j.jsx(at,{size:16}),v(p?`save_as`:S?`choose_a_file`:`choose_a_folder`)]}),j.jsx(tt,{onClick:_,title:v(`cancel`),type:`button`,children:j.jsx(se,{size:12})})]}),j.jsxs(na,{children:[j.jsx(sr,{activeKind:is===`overview`?`home`:is===`gallery`?`gallery`:`files`,currentPath:X,drives:co,hiddenPanels:[`share`,`ssh`],hiddenViews:S?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:oo.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(R(new Set),W(S?``:y(X)),as(`overview`)):e===`gallery`&&S&&(R(new Set),W(``),as(`gallery`))},places:oo,recent:uo,recentLimit:10}),j.jsx(ra,{children:is===`overview`?j.jsxs(j.Fragment,{children:[j.jsx(ai,{drives:co,theme:de,historyVersion:0,homePath:oo.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:S?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:su,places:oo,platform:g,readOnly:!0,recent:uo,recentLimit:10,visibilityVersion:le}),id(W)]}):is===`gallery`?j.jsxs(j.Fragment,{children:[j.jsx(ii,{onPick:e=>k([e]),onSelectionChange:su,platform:g,showCheckboxes:J?.showCheckboxes??w().showCheckboxes,visibilityVersion:le,view:{...ir(),columns:[]}}),id(W)]}):j.jsxs(j.Fragment,{children:[j.jsxs(ia,{children:[j.jsx(M,{disabled:z.length===0,onClick:dc,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:v(`back`),type:`button`,children:j.jsx(i,{})}),j.jsx(M,{disabled:V.length===0,onClick:el,onContextMenu:e=>{if(V.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:v(`forward`),type:`button`,children:j.jsx(o,{})}),j.jsx(M,{disabled:!nl,onClick:()=>nl&&Y(nl),title:v(`up_one_level`),type:`button`,children:j.jsx(ee,{})}),j.jsx(dt,{onNavigate:Y,path:X}),j.jsx(M,{onClick:e=>rc({x:e.clientX,y:e.clientY}),title:v(`new_folder_or_file`),type:`button`,children:j.jsx(st,{})}),j.jsx(M,{onClick:td,title:v(`search`),type:`button`,children:j.jsx(a,{})}),it.available&&j.jsx(M,{onClick:e=>it.open(e.clientX,e.clientY),title:v(`selection_menu`),type:`button`,children:j.jsx(t,{})})]}),K.open&&j.jsx(tn,{current:ll,focusToken:cs,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),ds(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>rd(1),onPrevious:()=>rd(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>tc(e=>e+1)}),j.jsx(tr,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??w().confirmDelete,enableShortcuts:!0,error:io,find:ul,selectMatchesToken:ec,imageStripHeight:lc,loading:no,listing:sl,onImageStripHeight:uc,onOpen:uu,onOpenExternally:lu,onOpenFile:uu,onSelectEntry:cu,onRefresh:()=>ss(e=>e+1),onSelectionChange:su,platform:g,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??w().openOnSingleClick,refreshToken:os,pendingRename:ic,pendingRenameToken:oc,showCheckboxes:J?.showCheckboxes??w().showCheckboxes,showDetails:!1,showImages:eu,singleSelect:!r,view:dl}),id(du)]})})]}),nc&&j.jsx(ut,{creationOnly:!0,directory:X,menu:{x:nc.x,y:nc.y,paths:[],background:!0},onClose:()=>rc(null),onCreateFile:S?e=>void ed(e):void 0,onCreateFolder:e=>void ed(null,e),platform:g,shortcuts:dn()})]});return u?ad:oi.createPortal(j.jsx(sn,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&_()},children:ad}),document.body)}function li(t,n){let r=e(t);return t.endsWith(r)?t+n:t+r+n}function ui(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}var di=_.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:m}
    ${({$inline:e})=>e?``:n}
`,ea=_.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,ta=_.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,na=_.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,ra=_.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,ia=_.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${d}
`,M=_.button`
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
`,aa=_.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${m}
`,oa=_.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,sa=_.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ca=_(oe)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,la=_(k)`
    gap: 7px;
`,ua=_(g)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,da=_(p)`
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
`,eo=30,to=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function N(){let[e,t]=A.useState(null),n=ue();return A.useEffect(()=>{if(!n||!f.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,f.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,te=window.outerHeight-window.innerHeight,c={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-te};t(e=>e&&to(e,c)?e:c)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<eo||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function P(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function F({mode:e,save:t=!1,multiple:n,extensions:r,types:i,typeIndex:a=0,initial:o,initialName:s=``,defaultExtension:ee=``,lastExtension:te=``}){let c=ot(),ne=nt(),u=C(),re=N(),[d,ie]=A.useState(null),[ae,oe]=A.useState(void 0),[p,m]=A.useState(null),[ue,g]=A.useState(0),_=v(it(d?.themeMode)),[tt,rt]=A.useState({}),[at,y]=A.useState(null),[st,ct]=A.useState(null),[b,lt]=A.useState(null),ut=A.useRef(0);A.useEffect(()=>{f.send({type:`app.ready`})},[]),A.useEffect(()=>(O(e=>new Promise(t=>{lt({id:++ut.current,prompt:e,resolve:t})})),()=>O(null)),[]),A.useEffect(()=>{an().then(ie,()=>void 0),cr().then(e=>oe(e.platform),()=>void 0),ti().then(m,()=>m(null))},[]),A.useEffect(()=>{le(d?.accentColor,d?.secondaryColor,_)},[d?.accentColor,d?.secondaryColor,_]),A.useEffect(()=>{dr(d?.fonts)},[d?.fonts]),A.useEffect(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!d?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[d?.backgroundSource]),A.useEffect(()=>{ce(d?.timeFormat,d?.timeFormatPattern),h(d?.relativeTime,d?.relativeTimeWindowMinutes)},[d?.timeFormat,d?.timeFormatPattern,d?.relativeTime,d?.relativeTimeWindowMinutes]);let x=d?.defaultView??D(),dt={mode:tt.mode??x.mode,iconSize:tt.iconSize??x.iconSize,gridSize:tt.gridSize??x.gridSize,sort:`name`,sortDescending:!1,columns:at??x.columns??[`type`,`size`,`modified`],showListCategories:x.showListCategories??!1,showGridCategories:x.showGridCategories??!0},en=e=>rt(t=>({...t,...e})),tn=p?.showHidden??d?.showHidden??!1,w=e=>{ar(e).then(e=>{m(e),ie(t=>t&&{...t,showHidden:e.showHidden}),g(e=>e+1)},()=>void 0)};return j.jsxs(I,{$rounded:u,children:[j.jsx(cn,{bounds:re,settings:d,theme:_}),j.jsxs(no,{children:[j.jsx(ro,{children:j.jsx(l,{size:20})}),j.jsx(io,{...ne,children:c(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),j.jsx(et,{autoMode:!0,defaults:D(),onChange:en,onColumns:y,onShowImages:ct,showImages:st??x.showImages,toggles:[{id:`hidden`,label:c(`show_hidden_files`),checked:tn,onChange:w}],togglesTitle:`display`,view:dt}),j.jsx(ao,{children:j.jsx(L,{onClick:()=>f.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:c(`cancel`),type:`button`,children:j.jsx(se,{size:12})})})]}),j.jsx(R,{children:j.jsx(ci,{extensions:r,types:P(i),typeIndex:a,initial:o,initialName:s,defaultExtension:ee,lastExtension:te,inline:!0,mode:e,multiple:n,platform:ae,onCancel:()=>f.send({type:`pick.cancel`}),onSelect:(e,t,n)=>f.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:st??x.showImages,fileView:dt,visibilityVersion:ue,theme:_})}),b&&j.jsx(S,{action:b.prompt.action,delaySeconds:b.prompt.delaySeconds,hits:b.prompt.hits,onCancel:()=>{b.resolve(!1),lt(null)},onConfirm:()=>{b.resolve(!0),lt(null)},permanent:b.prompt.permanent},b.id),j.jsx(E,{}),j.jsx(T,{}),j.jsx(de,{})]})}var I=_.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,no=_.header`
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
`,ro=_.span`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
`,io=_.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ao=_.div`
    display: flex;
    flex-shrink: 0;
`,L=_.button`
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
`,R=_.div`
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