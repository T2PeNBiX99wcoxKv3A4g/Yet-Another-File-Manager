import{En as e,Et as t,Ft as n,Hn as r,Ir as i,It as ee,Lt as a,Mi as o,Nr as te,Nt as s,Oi as c,Pi as ne,Rr as re,St as l,Ut as ie,Y as u,Z as d,Zt as ae,ai as f,ar as oe,at as se,bi as ce,bt as p,dr as m,fr as h,gr as g,hr as le,it as _,ji as ue,n as v,nt as y,ri as b,sr as de,ti as x,un as et,vr as S,wi as C,xi as tt,xr as nt,zn as rt,zr as it}from"./scrollbars-C0UqbDr_.js";import{$t as w,Cn as at,Dt as ot,En as T,F as st,H as E,I as D,J as ct,L as lt,Nn as O,Nt as ut,Qt as dt,R as k,Rn as en,Sn as tn,Tt as nn,U as rn,V as A,Vt as an,Wn as on,Wt as sn,Y as cn,Z as ln,Zt as un,bn as dn,gn as er,hn as tr,jn as nr,jt as rr,l as ir,nn as ar,nr as j,nt as or,pn as sr,s as cr,wt as M,xn as lr,yn as ur,z as dr,zt as ei}from"./main-DuzNZTM5.js";import{t as ti}from"./GalleryView-CaAF1siQ.js";import{t as ni}from"./OverviewView-BtUJNb0w.js";var N=ne(o(),1),ri=ue();function ii(e,t){let n=new Map(t.map(e=>[i(e.path),e]));return t.every(t=>e.some(e=>i(e.fullPath)===i(t.path)))?e.map(e=>{let t=n.get(i(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var P=tt();function ai({initial:t=``,mode:o=`folder`,multiple:s=!1,extensions:c,types:ne,typeIndex:l=0,inline:d=!1,places:f,fileView:oe,showImages:se,visibilityVersion:p=0,save:m=!1,initialName:g=``,defaultExtension:le=``,lastExtension:_=``,theme:ue,platform:v,onCancel:b,onSelect:de}){let x=ce(),tt=cn(),it=or(`picker`),E=o===`file`,D=c??[],k=ne??[],rn=le.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[A,nr]=N.useState(()=>{if(k.length===0)return D.length===0?`all`:`supported`;let e=e=>e.length===0?-1:k.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(l>=2&&l<=k.length)return l-1;let t=e(rn);if(t>=0)return t;let n=g.lastIndexOf(`.`),r=n>0?e([g.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:l>=1&&l<=k.length?l-1:0}),ar=typeof A==`number`?k[A]??null:null,j=typeof A==`number`?ar?.extensions??[]:A===`supported`?D:[],cr=typeof A==`number`?A+1:0,M=(e,t=cr)=>de(e,t,j[0]??``),ur=e=>k.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ai=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},la=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ur(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},ua=e=>{nr(e),W(t=>la(t,typeof e==`number`?k[e]??null:null))},[I,L]=N.useState(t),[R,z]=N.useState(null),[da,eo]=N.useState(!0),[to,no]=N.useState(null),[B,V]=N.useState(()=>new Set),[ro,io]=N.useState(f??[]),[ao,oo]=N.useState([]),[so,co]=N.useState([]),[H,lo]=N.useState([]),[U,uo]=N.useState([]),[es,ts]=N.useState(null),[ns,W]=N.useState(()=>{let e=j[0]??``,t=g.lastIndexOf(`.`);return e.length===0||t<=0?g:ur(g.slice(t).toLowerCase())?g.slice(0,t)+e:g}),[G,rs]=N.useState(null),[is,as]=N.useState(`files`),[os,ss]=N.useState(0),[K,q]=N.useState(ei),[cs,ls]=N.useState(0),[us,ds]=N.useState(0),[ec,tc]=N.useState(0),[nc,rc]=N.useState(null),[ic,ac]=N.useState(null),[oc,sc]=N.useState(0),[J,cc]=N.useState(null),[lc,uc]=N.useState(()=>er().imageStripHeight);N.useEffect(()=>{en().then(cc,()=>cc(null))},[]),N.useEffect(()=>{f?io(f):tn().then(io,()=>io([]))},[f]),N.useEffect(()=>{lr().then(oo,()=>oo([])),at().then(co,()=>co([]))},[]),N.useEffect(()=>{let e=!0;return eo(!0),no(null),V(new Set),m||W(E?``:S(I)),dn(I||void 0,!0).then(t=>{e&&(z(t),L(t.path),m||W(E?``:S(t.path)),eo(!1))},t=>{e&&(no(nt(t)),eo(!1))}),()=>{e=!1}},[I,os,E,p]),N.useEffect(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),ls(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),ds(0)):b();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),dc();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),el();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),ls(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||ou()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),N.useEffect(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),dc()):(e.button===4||e.button===9)&&(e.preventDefault(),el())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&i(t)!==i(I)&&(lo(e=>[...e,I]),uo([]),as(`files`),L(t))},dc=()=>{let e=H.at(-1);e!==void 0&&(lo(e=>e.slice(0,-1)),uo(e=>[I,...e]),L(e))},el=()=>{let e=U[0];e!==void 0&&(uo(e=>e.slice(1)),lo(e=>[...e,I]),L(e))},tl=(e,t)=>{if(e===`back`){let e=H[t];if(e===void 0)return;lo(H.slice(0,t)),uo([...H.slice(t+1),I,...U]),L(e);return}let n=U[t];n!==void 0&&(lo([...H,I,...U.slice(0,t)]),uo(U.slice(t+1)),L(n))};N.useEffect(()=>{if(C.available)return h(`picker.navigation`,e=>{switch(e?.direction){case`back`:dc();break;case`forward`:el()}})});let X=R?.path??I,nl=R?.parent??(I?re(I):null),rl=N.useMemo(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);N.useEffect(()=>{C.available&&X&&C.send({type:`fs.watch`,payload:{paths:[X],owner:rl}})},[X,rl]),N.useEffect(()=>{if(C.available)return()=>C.send({type:`fs.watch`,payload:{paths:[],owner:rl}})},[rl]),N.useEffect(()=>{if(!C.available||!X)return;let e=X;return h(`fs.measure`,t=>{typeof t?.path==`string`&&i(t.path)===i(e)&&on(e).then(({sizes:t,counts:n})=>{z(r=>r&&i(r.path)===i(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let il=N.useRef(R);il.current=R;let al=e=>{let t=il.current?.entries;return!t||!ii(t,e)?!1:(z(t=>{let n=t?ii(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};N.useEffect(()=>{if(C.available&&X)return h(`fs.changed`,e=>{typeof e?.path==`string`&&i(e.path)===i(X)&&(e.entries&&e.entries.length>0&&al(e.entries)||dn(X,!0,!1,0,void 0,void 0,!0).then(e=>{z(e);let t=new Set(e.entries.map(e=>e.fullPath));V(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let ol=(R?.entries??[]).filter(e=>e.isDirectory||E&&(j.length===0||j.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),sl=R?{...R,entries:ol}:null,cl=K.open&&K.query.length>0,Z=N.useMemo(()=>cl?ol.filter(e=>an(e.name,K)).map(e=>e.fullPath):[],[cl,ol,K]);N.useEffect(()=>{ds(0)},[K.query,K.matchCase,K.regex,R?.path]);let ll=Z.length===0?-1:Math.min(us,Z.length-1),ul=N.useMemo(()=>({...K,currentPath:ll>=0?Z[ll]:null}),[K,ll,Z]),Q=J?.defaultView??er(),dl=oe??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`],showListCategories:Q.showListCategories??!1,showGridCategories:Q.showGridCategories??!0},eu=(se??Q.showImages)&&sr(dl.mode,R?.entries)===`list`,tu=!E||j.length===0,nu=B.size===1?[...B][0]:null,ru=nu!==null&&(R?.entries.find(e=>e.fullPath===nu)?.isDirectory??!1),iu=!m&&tu&&(ru||B.size===0&&ns.trim().length===0),$=ns.trim(),au=$.length>0?si($)?$:oi(X,$):null,ou=()=>{if(da||to)return;if(m){let e=$;if(e.length===0)return;if(!te(e,v)){ut(x(`the_file_name_is_not_valid`));return}let t=j[0]??rn[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=si(e)?e+n:oi(X,e+n);un([r]).then(e=>{if(!e[0]?.exists){M([r]);return}let t=R?.entries.find(e=>i(e.fullPath)===i(r));rs({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>M([r]));return}let e=s?[...B]:[...B].slice(0,1);e.length>0?M(e):au!==null&&$!==S(X)?M([au]):tu&&X&&de([X])},su=N.useCallback(e=>{V(new Set(e));let t=e.length===1&&(re(e[0])!==X||R?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!m&&s&&e.length>1?W(e.map(e=>`"${S(e)}"`).join(`, `)):e.length===1&&!(m&&t)?W(S(e[0])):m||W(e.length===0&&!E?S(X):``)},[X,E,R,s,m]),cu=e=>{e.length!==0&&(m?W(S(e[0])):M(e))},lu=e=>{R?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):T(e)},uu=e=>{R?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):m?W(S(e)):E&&M([e])},du=e=>W(e),ed=async(e,t=!1)=>{let n=nc;if(rc(null),!n||!X)return;let r=e===null?await w(X,t):await dt(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&nr(`all`),ss(e=>e+1),window.setTimeout(()=>{ac(r.path),sc(e=>e+1)},120))},td=()=>{q(e=>({...e,open:!0})),ls(e=>e+1)},nd=!m&&s&&B.size>1,rd=e=>{ds(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},id=e=>P.jsxs(na,{children:[P.jsxs(ra,{children:[P.jsx(ia,{children:x(E||m?`file_name`:`folder_3`)}),P.jsx(aa,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ou())},placeholder:nd?x(`count_items_selected`,{count:B.size}):void 0,readOnly:nd,spellCheck:!1,value:ns}),E&&P.jsxs(P.Fragment,{children:[P.jsx(ia,{children:x(`files_of_type`)}),P.jsx(u,{onChange:e=>ua(e===`all`||e===`supported`?e:Number(e)),options:k.length>0?[...k.map((e,t)=>({value:String(t),label:ai(e)})),{value:`all`,label:`${x(`all_files`)} (*.*)`}]:[...D.length>0?[{value:`supported`,label:`${x(`supported_files`)} (${D.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${x(`all_files`)} (*.*)`}],value:String(A)})]})]}),P.jsxs(oa,{children:[P.jsx(sa,{onClick:b,type:`button`,children:x(`cancel`)}),P.jsxs(ca,{disabled:da||to!==null||(m?$.length===0:B.size===0&&$.length===0&&!tu),onClick:ou,type:`button`,children:[P.jsx(ie,{size:12}),m?x(`save_as`):nd?x(`select_count_files`,{count:B.size}):x(iu?`select_this_folder`:`select_this_file`)]})]}),G!==null&&P.jsx(dr,{conflicts:[{source:G.path,destination:G.path,name:S(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:function(e){let t=S(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}(G.path)}],defaultAction:J?.conflictDefaultAction??O().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;rs(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=oi(X,e);un([t]).then(e=>{if(!e[0]?.exists){M([t]);return}let n=R?.entries.find(e=>i(e.fullPath)===i(t));rs({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>M([t]))}else M([t])}},remember:J?.conflictRememberChoice??O().conflictRememberChoice,subtitle:x(`an_entry_with_that_name_already_exists`),title:x(`overwrite`)}),es&&P.jsx(rr,{items:es.direction===`back`?[...H].reverse().map((e,t)=>({label:tt(e),icon:P.jsx(ct,{location:e}),tooltip:e,onSelect:()=>{ts(null),tl(`back`,H.length-1-t)}})):U.map((e,t)=>({label:tt(e),icon:P.jsx(ct,{location:e}),tooltip:e,onSelect:()=>{ts(null),tl(`forward`,t)}})),onClose:()=>ts(null),x:es.x,y:es.y})]}),ad=P.jsxs(ci,{$inline:d,role:`dialog`,"aria-modal":!d,children:[!d&&P.jsxs(li,{children:[P.jsxs(ui,{children:[P.jsx(et,{size:16}),x(m?`save_as`:E?`choose_a_file`:`choose_a_folder`)]}),P.jsx(y,{onClick:b,title:x(`cancel`),type:`button`,children:P.jsx(ae,{size:12})})]}),P.jsxs(di,{children:[P.jsx(ir,{activeKind:is===`overview`?`home`:is===`gallery`?`gallery`:`files`,currentPath:X,drives:ao,hiddenPanels:[`share`,`ssh`],hiddenViews:E?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:ro.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(V(new Set),W(E?``:S(X)),as(`overview`)):e===`gallery`&&E&&(V(new Set),W(``),as(`gallery`))},places:ro,recent:so,recentLimit:10}),P.jsx(ea,{children:is===`overview`?P.jsxs(P.Fragment,{children:[P.jsx(ni,{drives:ao,theme:ue,historyVersion:0,homePath:ro.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:E?e=>M([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:su,places:ro,platform:v,readOnly:!0,recent:so,recentLimit:10,visibilityVersion:p}),id(W)]}):is===`gallery`?P.jsxs(P.Fragment,{children:[P.jsx(ti,{onPick:e=>M([e]),onSelectionChange:su,platform:v,showCheckboxes:J?.showCheckboxes??O().showCheckboxes,visibilityVersion:p,view:{...tr(),columns:[]}}),id(W)]}):P.jsxs(P.Fragment,{children:[P.jsxs(ta,{children:[P.jsx(F,{disabled:H.length===0,onClick:dc,onContextMenu:e=>{if(H.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();ts({x:t.left,y:t.bottom+4,direction:`back`})},title:x(`back`),type:`button`,children:P.jsx(n,{})}),P.jsx(F,{disabled:U.length===0,onClick:el,onContextMenu:e=>{if(U.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();ts({x:t.left,y:t.bottom+4,direction:`forward`})},title:x(`forward`),type:`button`,children:P.jsx(ee,{})}),P.jsx(F,{disabled:!nl,onClick:()=>nl&&Y(nl),title:x(`up_one_level`),type:`button`,children:P.jsx(a,{})}),P.jsx(st,{onNavigate:Y,path:X}),P.jsx(F,{onClick:e=>rc({x:e.clientX,y:e.clientY}),title:x(`new_folder_or_file`),type:`button`,children:P.jsx(rt,{})}),P.jsx(F,{onClick:td,title:x(`search`),type:`button`,children:P.jsx(r,{})}),it.available&&P.jsx(F,{onClick:e=>it.open(e.clientX,e.clientY),title:x(`selection_menu`),type:`button`,children:P.jsx(e,{})})]}),K.open&&P.jsx(lt,{current:ll,focusToken:cs,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),ds(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>rd(1),onPrevious:()=>rd(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>tc(e=>e+1)}),P.jsx(ln,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??O().confirmDelete,enableShortcuts:!0,error:to,find:ul,selectMatchesToken:ec,imageStripHeight:lc,loading:da,listing:sl,onImageStripHeight:uc,onOpen:uu,onOpenExternally:lu,onOpenFile:uu,onSelectEntry:cu,onRefresh:()=>ss(e=>e+1),onSelectionChange:su,platform:v,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??O().openOnSingleClick,refreshToken:os,pendingRename:ic,pendingRenameToken:oc,showCheckboxes:J?.showCheckboxes??O().showCheckboxes,showDetails:!1,showImages:eu,singleSelect:!s,view:dl}),id(du)]})})]}),nc&&P.jsx(ot,{creationOnly:!0,directory:X,menu:{x:nc.x,y:nc.y,paths:[],background:!0},onClose:()=>rc(null),onCreateFile:E?e=>void ed(e):void 0,onCreateFolder:e=>void ed(null,e),platform:v,shortcuts:sn()})]});return d?ad:ri.createPortal(P.jsx(nn,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&b()},children:ad}),document.body)}function oi(e,t){let n=it(e);return e.endsWith(n)?e+t:e+n+t}function si(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}var ci=c.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:p}
    ${({$inline:e})=>e?``:t}
`,li=c.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,ui=c.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,di=c.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,ea=c.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,ta=c.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${l}
`,F=c.button`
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
`,na=c.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${p}
`,ra=c.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ia=c.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,aa=c(d)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,oa=c(M)`
    gap: 7px;
`,sa=c(_)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,ca=c(se)`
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
`,la=30,ua=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function I(){let[e,t]=N.useState(null),n=m();return N.useEffect(()=>{if(!n||!C.available)return;let e=0,r=!1,i=!1,ee=0,a=()=>{i||r||(r=!0,C.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),ee=Math.max(1,e.picker.height),a=window.outerWidth/n,o=window.outerHeight/ee,te=window.outerWidth-window.innerWidth,s=window.outerHeight-window.innerHeight,c={left:(e.main.left-e.picker.left)*a,top:(e.main.top-e.picker.top)*o,width:e.main.width*a-te,height:e.main.height*o-s};t(e=>e&&ua(e,c)?e:c)}).catch(()=>{r=!1}))},o=t=>{e=requestAnimationFrame(o),t-ee<la||(ee=t,a())};return a(),e=requestAnimationFrame(o),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function L(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function R({mode:e,save:t=!1,multiple:n,extensions:r,types:i,typeIndex:ee=0,initial:a,initialName:o=``,defaultExtension:te=``,lastExtension:c=``}){let ne=ce(),re=f(),l=D(),ie=I(),[u,d]=N.useState(null),[se,p]=N.useState(void 0),[m,h]=N.useState(null),[_,ue]=N.useState(0),y=x(de(u?.themeMode)),[et,S]=N.useState({}),[tt,nt]=N.useState(null),[rt,it]=N.useState(null),[w,at]=N.useState(null),ot=N.useRef(0);N.useEffect(()=>{C.send({type:`app.ready`})},[]),N.useEffect(()=>(j(e=>new Promise(t=>{at({id:++ot.current,prompt:e,resolve:t})})),()=>j(null)),[]),N.useEffect(()=>{en().then(d,()=>void 0),ar().then(e=>p(e.platform),()=>void 0),ur().then(h,()=>h(null))},[]),N.useEffect(()=>{oe(u?.accentColor,u?.secondaryColor,y)},[u?.accentColor,u?.secondaryColor,y]),N.useEffect(()=>{cr(u?.fonts)},[u?.fonts]),N.useEffect(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!u?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[u?.backgroundSource]),N.useEffect(()=>{g(u?.timeFormat,u?.timeFormatPattern),le(u?.relativeTime,u?.relativeTimeWindowMinutes)},[u?.timeFormat,u?.timeFormatPattern,u?.relativeTime,u?.relativeTimeWindowMinutes]);let T=u?.defaultView??er(),st={mode:et.mode??T.mode,iconSize:et.iconSize??T.iconSize,gridSize:et.gridSize??T.gridSize,sort:`name`,sortDescending:!1,columns:tt??T.columns??[`type`,`size`,`modified`],showListCategories:T.showListCategories??!1,showGridCategories:T.showGridCategories??!0},ct=e=>S(t=>({...t,...e})),lt=m?.showHidden??u?.showHidden??!1,O=e=>{nr(e).then(e=>{h(e),d(t=>t&&{...t,showHidden:e.showHidden}),ue(e=>e+1)},()=>void 0)};return P.jsxs(z,{$rounded:l,children:[P.jsx(rn,{bounds:ie,settings:u,theme:y}),P.jsxs(da,{children:[P.jsx(eo,{children:P.jsx(s,{size:20})}),P.jsx(to,{...re,children:ne(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),P.jsx(v,{autoMode:!0,defaults:er(),onChange:ct,onColumns:nt,onShowImages:it,showImages:rt??T.showImages,toggles:[{id:`hidden`,label:ne(`show_hidden_files`),checked:lt,onChange:O}],togglesTitle:`display`,view:st}),P.jsx(no,{children:P.jsx(B,{onClick:()=>C.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ne(`cancel`),type:`button`,children:P.jsx(ae,{size:12})})})]}),P.jsx(V,{children:P.jsx(ai,{extensions:r,types:L(i),typeIndex:ee,initial:a,initialName:o,defaultExtension:te,lastExtension:c,inline:!0,mode:e,multiple:n,platform:se,onCancel:()=>C.send({type:`pick.cancel`}),onSelect:(e,t,n)=>C.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:rt??T.showImages,fileView:st,visibilityVersion:_,theme:y})}),w&&P.jsx(E,{action:w.prompt.action,delaySeconds:w.prompt.delaySeconds,hits:w.prompt.hits,onCancel:()=>{w.resolve(!1),at(null)},onConfirm:()=>{w.resolve(!0),at(null)},permanent:w.prompt.permanent},w.id),P.jsx(A,{}),P.jsx(k,{}),P.jsx(b,{})]})}var z=c.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,da=c.header`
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
`,eo=c.span`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
`,to=c.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,no=c.div`
    display: flex;
    flex-shrink: 0;
`,B=c.button`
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
`,V=c.div`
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