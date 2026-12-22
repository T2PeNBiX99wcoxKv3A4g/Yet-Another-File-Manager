import{$n as e,A as t,Br as n,C as r,D as i,E as a,En as ee,Er as te,F as ne,G as re,Hr as ie,I as o,K as ae,L as s,M as oe,Mi as c,N as se,O as ce,Oi as l,P as le,Pi as ue,R as de,S as u,T as et,Tn as tt,Ut as d,V as nt,W as rt,Xt as it,Y as at,bi as ot,dt as st,er as ct,fr as lt,j as ut,ji as dt,ln as en,lt as tn,pn as nn,pt as rn,q as an,sn as on,un as sn,w as cn,wi as ln,wr as un,xi as dn,xr as er,z as tr}from"./scrollbars-C0UqbDr_.js";import{$ as nr,An as rr,Ct as ir,Dn as ar,It as or,Jn as sr,Lt as cr,Mn as lr,Mt as ur,Nt as f,On as dr,Q as ei,Tn as ti,Vt as ni,Zn as ri,_n as ii,a as ai,en as oi,et as si,i as ci,jt as li,mn as ui,n as di,nt as ea,pn as ta,r as na,tt as ra,vn as ia,wn as aa,xt as oa}from"./main-DuzNZTM5.js";import{t as sa}from"./textSearch-BCpQCZC5.js";var ca=dt();c();var p=ue(c(),1),m=dn(),la=e=>m.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[m.jsx(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),m.jsx(`path`,{d:`M4 4v6h6`})]}),ua=[{id:`name`,label:`name`},{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],da=38,eo=32,to=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),no=new Intl.Collator(void 0,{sensitivity:`base`});function ro({onOpenLocation:re,find:o,columns:s,mode:c,gridSize:l,iconSize:ue,showPreview:de,imageStripHeight:nt,onImageStripHeight:st,onSearchMatches:dt,selectMatchesToken:en,onShowDetails:dn,onPreviewChange:tr,platform:sr,toolbarSlot:ri,onStatusChange:to,showHidden:no=!1,dotfilesHidden:ro=!1,showListCategories:co=!1,showGridCategories:_=!0}){let v=ot(),ds=ea(`recycle`),y=sr===`windows`,[il,al]=p.useState([]),[ol,b]=p.useState([]),[sl,x]=p.useState(!1),[cl,S]=p.useState(null),[ll,ul]=p.useState(!0),[dl,C]=p.useState(!1),[eu,tu]=p.useState(null),[w,nu]=p.useState(`current`),[ru,T]=p.useState(()=>new Set),[E,D]=p.useState(null),[iu,O]=p.useState(null),k=p.useRef(null),[A,j]=p.useState(()=>new Set),[au,ou]=p.useState(null),[M,su]=p.useState(()=>{let e=or(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[cu,lu]=p.useState(null),[N,P]=p.useState(null),[uu,du]=p.useState(0),[ed,td]=p.useState(600),F=p.useRef(w);F.current=w;let nd=p.useRef(0),I=ae(nt,st),rd=p.useRef(null),id=p.useRef(null),ad=p.useMemo(()=>[`24px`,`minmax(0, 1.2fr)`,...s.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...s.includes(`deleted`)?[`150px`]:[],...s.includes(`size`)?[`90px`]:[],...s.includes(`type`)?[`80px`]:[],`58px`].join(` `),[s]),L=p.useCallback(async()=>{let e=w,t=++nd.current;ul(!0),tu(null);try{let n=await aa(e);t===nd.current&&F.current===e&&al(n)}catch(n){t===nd.current&&F.current===e&&tu(er(n))}finally{t===nd.current&&F.current===e&&ul(!1)}},[w]),R=p.useCallback(async()=>{let e=w;try{let t=await aa(e);F.current===e&&al(t)}catch{}},[w]);p.useEffect(()=>{L()},[L]),p.useEffect(()=>{if(!ln.available)return;let e=ln.on(e=>{e.type===`recycle.changed`&&R()}),t=()=>void R();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[R]),p.useEffect(()=>lt(`fs.recycle.progress`,e=>{k.current!==null&&D({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),p.useEffect(()=>{if(!ln.available)return;let e=!0,t;return dr().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||R()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[R]),p.useEffect(()=>{let e=id.current;if(!e)return;let t=()=>td(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),p.useEffect(()=>{j(new Set),b([]),x(!1),S(null)},[w]),p.useEffect(()=>{j(e=>{let t=new Set(il.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[il]);let z=p.useMemo(()=>{let e=new Set(il.map(e=>e.id)),t=[...il,...ol.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,io(e,M.column));return t.sort((e,t)=>{let r=ao(n.get(e),n.get(t),M.column);return M.descending?-r:r})},[il,ol,M]),B=p.useMemo(()=>no?z:z.filter(e=>!e.isHidden&&!(ro&&e.name.startsWith(`.`))),[z,ro,no]),od=ta(c,B);p.useEffect(()=>{j(e=>{let t=new Set(B.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[B]);let V=p.useMemo(()=>!o?.open||o.query.trim().length===0?B:B.filter(e=>ni(e.name,o)||ni(e.originalPath,o)),[B,o?.open,o?.query,o?.matchCase,o?.regex]),sd=o?.open&&o.query.trim().length>0?V.length===0:B.length===0,H=p.useCallback(e=>{j(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),cd=e=>{let t=e.reduce((e,t)=>e+ +!!A.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},ld=p.useMemo(()=>B.some(e=>!e.isDirectory&&e.hasContent&&ui(e.name)),[B]),U=an(de&&od===`list`&&ld),W=p.useMemo(()=>de||U.mounted?B.filter(e=>!e.isDirectory&&e.hasContent&&ui(e.name)):[],[B,de,U.mounted]),ud=p.useMemo(()=>si(B,ei,e=>e),[B]),dd=p.useMemo(()=>si(W,nr,e=>e),[W]),ef=p.useMemo(()=>W.map(e=>e.id),[W]),G=cd(ef),tf=p.useRef(null);sa(tf,o??null,`[data-search-block]`,dt??(()=>void 0),[B,od,co]),p.useEffect(()=>{j(new Set)},[o?.open,o?.query,o?.matchCase,o?.regex]),p.useEffect(()=>{en&&j(new Set(V.map(e=>e.id)))},[en]);let K=p.useMemo(()=>B.filter(e=>A.has(e.id)),[B,A]),nf=p.useMemo(()=>ai(w,B,z),[z,B,w]),rf=p.useMemo(()=>ci(w===`orphans`?B:[]),[B,w]),q=K.filter(e=>w!==`orphans`&&!e.isOrphan&&e.hasContent&&(w===`all`||e.removable)),J=K.filter(e=>w===`orphans`?e.isOrphan:!e.isOrphan&&(w===`all`||e.removable)),af=(e,t)=>{let n=t.ctrlKey||t.metaKey;j(r=>{if(t.shiftKey&&au){let t=B.findIndex(e=>e.id===au),i=B.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),ee=Math.max(t,i);for(let t=a;t<=ee;t++)e.add(B[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),ou(e.id)},of=p.useCallback(()=>j(new Set(V.map(e=>e.id))),[V]),Y=V.length>0&&V.every(e=>A.has(e.id)),sf=p.useCallback(async e=>{if(e.length!==0){C(!0),S(null);try{let t=z.filter(t=>e.includes(t.id)).map(e=>e.originalPath),r=await rr(e),i=(r.restoredTo??[]).filter(e=>!t.some(t=>ie(t,e)));i.length>0&&S(v(`restored_to_a_different_location`,{paths:i.join(`
`)})),!r.ok&&!r.cancelled&&await f(n(v,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:r.done,total:e.length})),j(new Set),r.ok?b(t=>t.filter(t=>!e.includes(t.id))):!r.cancelled&&w!==`current`&&(b([]),x(!1)),await L()}finally{C(!1)}}},[z,L,v,w]),cf=p.useCallback(async()=>{await sf(q.map(e=>e.id))},[q,sf]),lf=p.useCallback(async()=>{let e=J.map(e=>e.id);if(P(null),e.length!==0){k.current=`delete`,O(`delete`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{let t=await ii(e);!t.ok&&!t.cancelled&&await f(n(v,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),t.ok?b(t=>t.filter(t=>!e.includes(t.id))):!t.cancelled&&w!==`current`&&(b([]),x(!1)),await L()}catch(e){await f(er(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},[J,L,v,w]),uf=async()=>{P(null);let e=nf.map(e=>e.id);if(e.length!==0){k.current=`empty`,O(`empty`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{if(w===`all`){let t=await ia(!1,e),n=t.remaining??[];if(t.cancelled)S(v(`cancelled`));else if(t.ok)b([]),x(!1),S(null);else{let e=new Set(n.map(e=>e.id));b(t=>t.filter(t=>e.has(t.id))),x(t=>t&&ol.some(t=>e.has(t.id))),S(n.length>0?`${v(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:v(`some_items_could_not_be_deleted`))}}else{let e=await ia(),t=e.remaining??[];!e.ok&&e.failed&&await f(n(v,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),t.length>0?S(`${v(`some_items_could_not_be_deleted`)}
${t.map(e=>e.originalPath||e.id).join(`
`)}`):e.ok&&S(null)}j(new Set),await L()}catch(e){await f(er(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},df=async()=>{if(!y||w===`current`)return;let e=w;C(!0),S(null);try{let t=await ti(e===`all`?`all`:`orphans`);if(F.current!==e)return;if(t.cancelled){S(v(`elevation_was_declined_protected_items_were_not_read`));return}if(t.failed){S(v(`the_elevated_helper_could_not_produce_a_report_try_again`));return}b(t.entries),x(!0)}finally{C(!1)}},ep=async()=>{if(P(null),!y)return;let e=rf.map(e=>e.id);if(e.length!==0){k.current=`purge`,O(`purge`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{let t=await ar(e),n=t.remaining??[];if(t.cancelled)S(v(`cancelled`));else if(t.ok)b([]),x(!1),S(null);else{let e=new Set(n.map(e=>e.id));b(t=>t.filter(t=>e.has(t.id))),x(t=>t&&ol.some(t=>e.has(t.id))),S(n.length>0?`${v(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:v(`some_items_could_not_be_deleted`))}j(new Set),await L()}catch(e){S(er(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},tp=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));re(t>0?e.originalPath.slice(0,t):e.originalPath)},np=e=>{ur(e.originalPath)},rp=(e,t)=>{e.preventDefault(),t&&!A.has(t.id)&&j(new Set([t.id])),lu({x:e.clientX,y:e.clientY})};p.useEffect(()=>(ra(`recycle`,A.size>0?(e,t)=>lu({x:e,y:t}):null),()=>ra(`recycle`,null)),[A]),p.useEffect(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),of()):e.key===`delete`?(e.preventDefault(),J.length>0&&P(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),cf()):e.key===`Escape`&&(j(new Set),lu(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,cf,of]);let ip=[...w===`orphans`?[]:[{label:v(`restore`),icon:m.jsx(la,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void cf()}],{label:v(`delete_permanently`),icon:m.jsx(e,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>P(`delete`)},{label:v(`properties`),icon:m.jsx(nn,{size:14}),disabled:K.length!==1||!y&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(y?lr(e.id):oi([e.contentPath]))}},{label:v(`open_original_location`),icon:m.jsx(sn,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&tp(e)}},{label:v(`copy_original_path`),icon:m.jsx(it,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&np(e)}},{label:v(`select_all`),separatorBefore:!0,onSelect:of}],X=K.length>0?K[0]:null,ap=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:v(`type`),value:v(oo(X))},{label:v(`original_location`),value:X.originalPath||`—`},{label:v(`date_deleted`),value:te(X.deleted),time:X.deleted},{label:v(`size`),value:X.isDirectory?`—`:un(X.size)},...X.ownerName||X.owner?[{label:v(`owner`),value:X.ownerName??X.owner??``}]:[],{label:v(`status`),value:X.isOrphan?v(X.hasContent?`record_missing`:`metadata_only`):X.hasContent?v(`restorable`):v(`other_profile`)}]}:null,op=K.length>1?n(v,K.length,`k_1_item_selected`,`count_items_selected`):void 0,sp=p.useRef(``);p.useEffect(()=>{let e=`${ap?.path??``}|${ap?.modified??0}|${op??``}`;sp.current!==e&&(sp.current=e,tr?.(ap,op))},[ap,op,tr]);let cp=ll?v(`reading`):n(v,B.length,`k_1_item`,`count_items`)+(A.size>0?` · ${v(`count_selected`,{count:A.size})}`:``);p.useEffect(()=>{to?.(cp)},[cp,to]);let Z=Math.max(da,ue+20),lp=!(o?.open&&o.query.trim().length>0)&&B.length>80,up=od===`list`&&co,Q=p.useMemo(()=>{if(!up)return B.map(e=>({kind:`row`,entry:e}));let e=[];for(let t of ud){e.push({kind:`header`,group:t});for(let n of t.items)e.push({kind:`row`,entry:n})}return e},[up,ud,B]),dp=p.useMemo(()=>{if(!up)return null;let e=Array(Q.length+1);e[0]=0;for(let t=0;t<Q.length;t++)e[t+1]=e[t]+(Q[t].kind===`header`?eo:Z);return e},[up,Q,Z]),em=Math.max(1,Math.ceil(Math.max(ed,Z*8)/Z)),tm,nm,rm;if(up&&dp){rm=dp[Q.length];let e=0,t=Q.length;if(lp){let n=0,r=Q.length;for(;n<r;){let e=Math.floor((n+r)/2);dp[e+1]<=uu?n=e+1:r=e}for(e=Math.max(0,n-4),t=e;t<Q.length&&dp[t]<uu+ed+Z*4;)t++}tm=Q.slice(e,t),nm=dp[e]}else{let e=lp?Math.min(Math.max(0,Math.floor(uu/Z)-4),Math.max(0,B.length-em)):0,t=lp?B.slice(e,Math.min(B.length,e+em+8)):B;rm=B.length*Z,tm=t.map(e=>({kind:`row`,entry:e})),nm=e*Z}let im=E?.id??null,am=t=>{let n=ru.has(t.id),r=n&&im===t.id;return m.jsxs(cs,{$active:r,$busy:n,$checked:A.has(t.id),$columns:ad,$height:Z,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>af(t,e),onContextMenu:e=>rp(e,t),onDoubleClick:()=>{j(new Set([t.id])),ou(t.id),dn?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[m.jsx(ut,{$checked:A.has(t.id),onClick:e=>{e.stopPropagation(),H([t.id])},onDoubleClick:e=>e.stopPropagation(),title:A.has(t.id)?v(`deselect`):v(`select`),type:`button`,children:A.has(t.id)&&m.jsx(d,{size:10})}),m.jsxs(us,{children:[m.jsx(so,{entry:t,size:ue}),m.jsx(`span`,{children:t.name}),n&&m.jsx(lo,{active:r}),t.isOrphan&&m.jsx(tn,{tone:`amber`,children:v(t.hasContent?`record_missing`:`metadata_only`)}),w===`all`&&(t.ownerName||t.owner)&&m.jsx(tn,{title:t.owner??void 0,children:t.ownerName??t.owner}),w!==`all`&&t.owner&&m.jsx(tn,{title:t.owner,children:t.ownerName??v(`other_profile`)})]}),s.includes(`original`)&&m.jsx(ec,{children:t.originalPath||`—`}),s.includes(`deleted`)&&m.jsx(tc,{children:te(t.deleted)}),s.includes(`size`)&&m.jsx(nc,{children:t.isDirectory?`—`:un(t.size)}),s.includes(`type`)&&m.jsx(rc,{children:v(oo(t))}),m.jsxs(ic,{children:[w!==`orphans`&&!t.isOrphan&&t.hasContent&&(w===`all`||t.removable)&&m.jsx(ac,{onClick:e=>{e.stopPropagation(),sf([t.id])},title:v(`restore_to_its_original_folder`),type:`button`,children:m.jsx(la,{})}),(w===`orphans`?t.isOrphan:!t.isOrphan&&(w===`all`||t.removable))&&m.jsx(ac,{$danger:!0,onClick:e=>{e.stopPropagation(),j(new Set([t.id])),P(`delete`)},title:t.isOrphan&&!t.hasContent?v(`remove_the_leftover_record`):v(`delete_permanently`),type:`button`,children:m.jsx(e,{size:13})})]})]},t.id)},om=e=>{let n=e.items.map(e=>e.id),r=cd(n);return m.jsxs(ls,{children:[m.jsx(t,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?v(`select_none`):v(`select_all`),onClick:()=>H(n),title:r.checked?v(`select_none`):v(`select_all`),type:`button`,children:r.checked?m.jsx(d,{size:10}):r.partial?m.jsx(u,{}):null}),v(e.label),m.jsx(cn,{children:e.items.length}),m.jsx(a,{})]},`group:${e.id}`)},sm=e=>{let t=ru.has(e.id);return m.jsx(uo,{active:t&&im===e.id,deleting:t,entry:e,gridSize:l,onMenu:t=>rp(t,e),onSelect:t=>af(e,t),onShow:()=>{j(new Set([e.id])),ou(e.id),dn?.()},selected:A.has(e.id)},e.id)},cm=!!(E&&E.filesTotal&&E.filesTotal>0),lm=cm?Math.min(100,(E?.filesDone??0)/(E?.filesTotal??1)*100):E&&E.total>0?Math.min(100,E.done/E.total*100):0,um=!E||!cm&&E.total===0;return m.jsxs(es,{ref:rd,onContextMenu:e=>rp(e),children:[ri&&ca.createPortal(m.jsxs(m.Fragment,{children:[ds.available&&m.jsx(di,{onClick:e=>ds.open(e.clientX,e.clientY),title:v(`selection_menu`),type:`button`,children:m.jsx(ee,{size:16})}),m.jsx(na,{}),m.jsx(ts,{children:m.jsx(at,{icon:m.jsx(on,{size:16}),onChange:e=>nu(e===`all`?`all`:e===`orphans`?`orphans`:`current`),options:[{value:`current`,label:v(`recycle_view_current`)},{value:`all`,label:v(`recycle_view_all`)},{value:`orphans`,label:v(`recycle_view_orphans`)}],tooltip:v(w===`current`?`recycle_view_current`:w===`all`?`recycle_view_all`:`recycle_view_orphans`),value:w})}),y&&w!==`current`&&m.jsx(di,{disabled:dl||sl,onClick:()=>void df(),title:v(sl?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:m.jsx(tt,{size:16})}),w!==`orphans`&&m.jsx(di,{disabled:dl||q.length===0,onClick:()=>void cf(),title:v(`restore`),type:`button`,children:m.jsx(la,{height:16,width:16})}),m.jsx(ns,{disabled:dl||J.length===0,onClick:()=>P(`delete`),title:v(`delete`),type:`button`,children:m.jsx(e,{size:16})}),w===`orphans`?y&&m.jsx(ns,{disabled:dl||rf.length===0,onClick:()=>P(`purge`),title:v(`delete_every_orphan`),type:`button`,children:m.jsx(ct,{size:16})}):m.jsx(ns,{disabled:dl||nf.length===0,onClick:()=>P(`empty`),title:v(`empty`),type:`button`,children:m.jsx(ct,{size:16})})]}),ri),iu&&m.jsxs(cc,{children:[m.jsx(rn,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),m.jsxs(lc,{children:[m.jsxs(uc,{children:[m.jsx(`span`,{children:v(iu===`purge`?`purging_orphaned_recycle_bin_records`:iu===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),E&&m.jsxs(dc,{children:[`${E.done} / ${E.total}`,cm?` · ${E.filesDone??0} / ${E.filesTotal??0}`:``]}),E?.name&&m.jsx(el,{children:E.name})]}),m.jsx(tl,{children:m.jsx(nl,{$indeterminate:um,$percent:lm})})]})]}),cl&&m.jsx(sc,{children:cl}),eu&&m.jsx(rl,{children:eu}),!eu&&m.jsxs(m.Fragment,{children:[m.jsx(oc,{ref:tf,children:od===`grid`?m.jsxs(r,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},children:[B.length>0&&m.jsxs(ce,{children:[m.jsx(t,{$checked:Y,$partial:!Y&&A.size>0,"aria-label":v(Y?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),Y?j(new Set):of()},title:v(Y?`select_none`:`select_all`),type:`button`,children:Y?m.jsx(d,{size:10}):A.size>0?m.jsx(u,{}):null}),m.jsx(`span`,{children:v(Y?`select_none`:`select_all`)}),m.jsx(oa,{descending:M.descending,onChange:e=>$(e),onToggle:()=>$(M.column),options:ua,sort:M.column})]}),!ll&&sd&&m.jsx(rl,{children:o?.open&&o.query.trim().length>0?v(`no_matching_items`):v(`the_recycle_bin_is_empty`)}),_?ud.map(e=>{let n=e.items.map(e=>e.id),r=cd(n);return m.jsxs(i,{children:[m.jsxs(et,{children:[m.jsx(t,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?v(`select_none`):v(`select_all`),onClick:()=>H(n),title:r.checked?v(`select_none`):v(`select_all`),type:`button`,children:r.checked?m.jsx(d,{size:10}):r.partial?m.jsx(u,{}):null}),v(e.label),m.jsx(cn,{children:e.items.length}),m.jsx(a,{})]}),m.jsx(rt,{$size:l,children:e.items.map(sm)})]},e.id)}):B.length>0&&m.jsx(rt,{$size:l,children:B.map(sm)})]}):m.jsxs(rs,{children:[m.jsxs(is,{$columns:ad,children:[m.jsx(t,{$checked:Y,$partial:!Y&&A.size>0,onClick:()=>Y?j(new Set):of(),title:v(Y?`select_none`:`select_all`),type:`button`,children:Y?m.jsx(d,{size:10}):A.size>0&&m.jsx(u,{})}),m.jsxs(g,{onClick:()=>$(`name`),type:`button`,children:[v(`name`),h(M,`name`)]}),s.includes(`original`)&&m.jsxs(g,{onClick:()=>$(`original`),type:`button`,children:[v(`original_location`),h(M,`original`)]}),s.includes(`deleted`)&&m.jsxs(g,{onClick:()=>$(`deleted`),type:`button`,children:[v(`date_deleted`),h(M,`deleted`)]}),s.includes(`size`)&&m.jsxs(g,{onClick:()=>$(`size`),type:`button`,children:[v(`size`),h(M,`size`)]}),s.includes(`type`)&&m.jsxs(g,{onClick:()=>$(`type`),type:`button`,children:[v(`type`),h(M,`type`)]}),m.jsx(`span`,{})]}),m.jsxs(as,{onScroll:e=>du(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&j(new Set)},ref:id,children:[!ll&&sd&&m.jsx(rl,{children:o?.open&&o.query.trim().length>0?v(`no_matching_items`):v(`the_recycle_bin_is_empty`)}),lp?m.jsx(os,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},style:{height:rm},children:m.jsx(ss,{style:{transform:`translateY(${nm}px)`},children:tm.map(e=>e.kind===`header`?om(e.group):am(e.entry))})}):tm.map(e=>e.kind===`header`?om(e.group):am(e.entry))]})]})}),U.mounted&&W.length>0&&m.jsxs(m.Fragment,{children:[m.jsx(oe,{$open:U.expanded,onDoubleClick:I.reset,onPointerDown:I.onPointerDown,onPointerMove:I.onPointerMove,onPointerUp:I.onPointerUp,title:v(`drag_to_resize_double_click_to_reset`)}),m.jsxs(se,{$dragging:I.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":I.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?I.height:0},children:[m.jsxs(ne,{children:[ef.length>0&&m.jsx(t,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?v(`select_none`):v(`select_all`),onClick:e=>{e.stopPropagation(),H(ef)},title:G.checked?v(`select_none`):v(`select_all`),type:`button`,children:G.checked?m.jsx(d,{size:10}):G.partial?m.jsx(u,{}):null}),v(`preview`),m.jsx(le,{children:W.length})]}),m.jsx(r,{children:dd.map(e=>{let n=e.items.map(e=>e.id),r=cd(n);return m.jsxs(i,{children:[m.jsxs(et,{children:[m.jsx(t,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?v(`select_none`):v(`select_all`),onClick:()=>H(n),title:r.checked?v(`select_none`):v(`select_all`),type:`button`,children:r.checked?m.jsx(d,{size:10}):r.partial?m.jsx(u,{}):null}),v(e.label),m.jsx(cn,{children:e.items.length}),m.jsx(a,{})]}),m.jsx(rt,{$size:l,children:e.items.map(sm)})]},e.id)})})]})]})]}),cu&&m.jsx(li,{items:ip,onClose:()=>lu(null),x:cu.x,y:cu.y}),m.jsx(ir,{confirmLabel:v(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?n(v,nf.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?n(v,rf.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):n(v,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?uf():N===`purge`?ep():lf()},open:N!==null,title:v(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){su(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return cr(`yafm.recycle.sort`,n),n})}}function io(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return oo(e)}}function ao(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?no.compare(String(e),String(t)):to.compare(String(e),String(t))}function h(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function oo(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function so({entry:e,size:t=18,near:n=!0}){let r=sr(n?e.originalPath:null,e.isDirectory,t>32);return m.jsx(ds,{$size:t,children:r?m.jsx(`img`,{alt:``,height:t,src:r,width:t}):e.isDirectory?m.jsx(sn,{size:t}):m.jsx(en,{size:t})})}function co(e){let[t,n]=p.useState(!1);return p.useEffect(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function lo({active:e}){let t=ot();return m.jsxs(st,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[m.jsx(rn,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function uo({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:a,onShow:ee,onMenu:te}){let ne=p.useRef(null),ie=co(ne),[ae,s]=p.useState(!1),oe=!e.isDirectory&&e.hasContent&&ie?e.contentPath||e.originalPath:null,c=ri(oe,192,e.deleted),se=c!==null&&!ae;return m.jsxs(o,{$busy:r&&!i,$current:i,$dim:!1,$image:se,$selected:n,"data-search-block":`true`,onClick:a,onContextMenu:te,onDoubleClick:ee,ref:ne,title:e.originalPath||e.name,children:[m.jsx(tr,{children:se?m.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>s(!0),src:c}):m.jsx(de,{children:m.jsx(so,{entry:e,near:ie,size:re(t)})})}),m.jsxs(v,{children:[m.jsx(nt,{children:e.name}),r&&m.jsx(lo,{active:i})]})]})}var es=l.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ts=l.div`
    display: flex;
    align-items: center;
    height: 100%;
`,ns=l(di)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,rs=l.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,is=l.div`
    display: grid;
    grid-template-columns: ${({$columns:e})=>e};
    gap: 14px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-muted);
`,g=l.button`
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    text-align: left;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
    }
`,as=l.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,os=l.div`
    position: relative;
`,ss=l.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,cs=l.div`
    display: grid;
    grid-template-columns: ${({$columns:e})=>e};
    gap: 14px;
    align-items: center;
    height: ${({$height:e})=>e}px;
    padding: 8px 12px;
    border: 1px solid ${({$active:e,$checked:t})=>e?`rgba(var(--accent-rgb), 0.55)`:t?`rgba(var(--accent-rgb), 0.38)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$active:e,$checked:t})=>e?`rgba(var(--accent-rgb), 0.14)`:t?`rgba(var(--accent-rgb), 0.1)`:`transparent`};
    box-shadow: ${({$active:e})=>e?`inset 3px 0 0 var(--accent-primary)`:`none`};
    font-size: 13px;
    color: var(--text-secondary);
    opacity: ${({$orphan:e,$busy:t,$active:n})=>n?1:t?.55:e?.72:1};
    cursor: default;
    user-select: none;
    box-sizing: border-box;
    transition: background 110ms ease, border-color 110ms ease, opacity 110ms ease, color 110ms ease, box-shadow 110ms ease;

    &:hover {
        border-color: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`var(--border-color)`};
        background: ${({$active:e,$checked:t})=>e?`rgba(var(--accent-rgb), 0.14)`:t?`rgba(var(--accent-rgb), 0.1)`:`var(--bg-card-hover)`};
        color: var(--text-primary);
        opacity: 1;
    }

    &:hover button {
        opacity: 1;
    }
`,ls=l(et)`
    flex: 0 0 ${eo}px;
    height: ${eo}px;
    box-sizing: border-box;
    margin: 0;
    padding: 0 12px;
`,_=l.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,us=l(_)`
    display: flex;
    align-items: center;
    gap: 9px;
`,v=l(s)`
    user-select: none;
`,ds=l.span`
    display: grid;
    place-items: center;
    width: ${({$size:e=18})=>e}px;
    height: ${({$size:e=18})=>e}px;
    flex-shrink: 0;

    svg {
        color: var(--text-muted);
    }

    img {
        display: block;
    }
`,ec=l(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,tc=l(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,nc=l(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,rc=l(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,ic=l.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,ac=l.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    opacity: 0;
    transition: opacity 120ms ease, background 120ms ease;

    svg {
        width: 13px;
        height: 13px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.7;
    }

    &:hover {
        background: ${({$danger:e})=>e?`rgba(248, 113, 113, 0.2)`:`rgba(148, 163, 184, 0.2)`};
        color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-primary)`};
    }
`,oc=l.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,sc=l.p`
    max-height: 140px;
    margin: 0;
    padding: 8px 22px;
    overflow: auto;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
    white-space: pre-wrap;
    word-break: break-all;
    user-select: text;
`,cc=l.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,lc=l.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,uc=l.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,dc=l.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,el=l.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tl=l.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,nl=l.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,rl=l.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{ro as RecycleView};