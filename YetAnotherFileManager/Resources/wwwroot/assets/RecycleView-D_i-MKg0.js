import{A as e,An as t,C as n,D as r,E as i,Ei as a,Er as o,F as ee,G as s,Gr as c,I as l,Ii as te,K as ne,L as u,Li as re,M as ie,N as ae,Ni as d,O as oe,P as se,R as ce,S as f,T as le,Ti as ue,V as de,W as et,Y as tt,_n as nt,_r as rt,dn as it,en as at,gt as ot,ir as st,j as ct,jr as lt,ki as ut,kn as dt,kr as en,mn as tn,mt as nn,pn as rn,q as an,qr as on,qt as p,rr as sn,vt as cn,w as ln,z as un,zi as dn}from"./scrollbars-D52j5MTj.js";import{$ as er,At as m,Ct as tr,Dn as nr,Gn as rr,Jn as ir,Nt as ar,Ot as or,Pt as sr,Q as cr,Rt as lr,Sn as ur,Tn as dr,Zt as ei,a as ti,dn as ni,et as ri,hn as ii,i as ai,kn as oi,kt as si,mn as ci,n as li,nt as ui,r as di,tt as ea,un as ta,wn as na,xn as ra,xt as ia}from"./main-DdNz3Q6G.js";import{t as aa}from"./textSearch-BIEn5f6f.js";var oa=te();re();var h=dn(re(),1),g=a(),sa=e=>g.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[g.jsx(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),g.jsx(`path`,{d:`M4 4v6h6`})]}),ca=[{id:`name`,label:`name`},{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],la=38,ua=32,da=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),eo=new Intl.Collator(void 0,{sensitivity:`base`});function to({onOpenLocation:a,find:s,columns:l,mode:te,gridSize:u,iconSize:re,showPreview:d,listPreviews:ce=!0,imageStripHeight:de,onImageStripHeight:ot,onSearchMatches:rn,selectMatchesToken:un,onShowDetails:dn,onPreviewChange:rr,platform:ir,toolbarSlot:da,onStatusChange:eo,showHidden:to=!1,dotfilesHidden:oo=!1,showListCategories:v=!1,showGridCategories:us=!0}){let y=ue(),ds=ui(`recycle`),b=ir===`windows`,[il,al]=h.useState([]),[ol,x]=h.useState([]),[sl,S]=h.useState(!1),[cl,C]=h.useState(null),[ll,ul]=h.useState(!0),[dl,w]=h.useState(!1),[eu,tu]=h.useState(null),[T,nu]=h.useState(`current`),[ru,E]=h.useState(()=>new Set),[D,O]=h.useState(null),[iu,k]=h.useState(null),A=h.useRef(null),[j,M]=h.useState(()=>new Set),[au,ou]=h.useState(null),[N,su]=h.useState(()=>{let e=ar(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[cu,lu]=h.useState(null),[P,F]=h.useState(null),[uu,du]=h.useState(0),[ed,td]=h.useState(600),I=h.useRef(T);I.current=T;let nd=h.useRef(0),L=ne(de,ot),rd=h.useRef(null),id=h.useRef(null),ad=h.useMemo(()=>[`24px`,`minmax(0, 1.2fr)`,...l.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...l.includes(`deleted`)?[`150px`]:[],...l.includes(`size`)?[`90px`]:[],...l.includes(`type`)?[`80px`]:[],`58px`].join(` `),[l]),R=h.useCallback(async()=>{let e=T,t=++nd.current;ul(!0),tu(null);try{let n=await ra(e);t===nd.current&&I.current===e&&al(n)}catch(n){t===nd.current&&I.current===e&&tu(o(n))}finally{t===nd.current&&I.current===e&&ul(!1)}},[T]),z=h.useCallback(async()=>{let e=T;try{let t=await ra(e);I.current===e&&al(t)}catch{}},[T]);h.useEffect(()=>{R()},[R]),h.useEffect(()=>{if(!ut.available)return;let e=ut.on(e=>{e.type===`recycle.changed`&&z()}),t=()=>void z();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[z]),h.useEffect(()=>rt(`fs.recycle.progress`,e=>{A.current!==null&&O({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),h.useEffect(()=>{if(!ut.available)return;let e=!0,t;return dr().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||z()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[z]),h.useEffect(()=>{let e=id.current;if(!e)return;let t=()=>td(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),h.useEffect(()=>{M(new Set),x([]),S(!1),C(null)},[T]),h.useEffect(()=>{M(e=>{let t=new Set(il.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[il]);let B=h.useMemo(()=>{let e=new Set(il.map(e=>e.id)),t=[...il,...ol.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,no(e,N.column));return t.sort((e,t)=>{let r=ro(n.get(e),n.get(t),N.column);return N.descending?-r:r})},[il,ol,N]),V=h.useMemo(()=>to?B:B.filter(e=>!e.isHidden&&!(oo&&e.name.startsWith(`.`))),[B,oo,to]),od=ta(te,V);h.useEffect(()=>{M(e=>{let t=new Set(V.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[V]);let H=h.useMemo(()=>!s?.open||s.query.trim().length===0?V:V.filter(e=>lr(e.name,s)||lr(e.originalPath,s)),[V,s?.open,s?.query,s?.matchCase,s?.regex]),sd=s?.open&&s.query.trim().length>0?H.length===0:V.length===0,cd=h.useCallback(e=>{M(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),ld=e=>{let t=e.reduce((e,t)=>e+ +!!j.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},ud=h.useMemo(()=>V.some(e=>!e.isDirectory&&e.hasContent&&ni(e.name)),[V]),U=an(d&&od===`list`&&ud),W=h.useMemo(()=>d||U.mounted?V.filter(e=>!e.isDirectory&&e.hasContent&&ni(e.name)):[],[V,d,U.mounted]),dd=h.useMemo(()=>ri(V,cr,e=>e),[V]),ef=h.useMemo(()=>ri(W,er,e=>e),[W]),tf=h.useMemo(()=>W.map(e=>e.id),[W]),G=ld(tf),nf=h.useRef(null);aa(nf,s??null,`[data-search-block]`,rn??(()=>void 0),[V,od,v]),h.useEffect(()=>{M(new Set)},[s?.open,s?.query,s?.matchCase,s?.regex]),h.useEffect(()=>{un&&M(new Set(H.map(e=>e.id)))},[un]);let K=h.useMemo(()=>V.filter(e=>j.has(e.id)),[V,j]),rf=h.useMemo(()=>ti(T,V,B),[B,V,T]),af=h.useMemo(()=>ai(T===`orphans`?V:[]),[V,T]),q=K.filter(e=>T!==`orphans`&&!e.isOrphan&&e.hasContent&&(T===`all`||e.removable)),J=K.filter(e=>T===`orphans`?e.isOrphan:!e.isOrphan&&(T===`all`||e.removable)),of=(e,t)=>{let n=t.ctrlKey||t.metaKey;M(r=>{if(t.shiftKey&&au){let t=V.findIndex(e=>e.id===au),i=V.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),o=Math.max(t,i);for(let t=a;t<=o;t++)e.add(V[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),ou(e.id)},sf=h.useCallback(()=>M(new Set(H.map(e=>e.id))),[H]),Y=H.length>0&&H.every(e=>j.has(e.id)),cf=h.useCallback(async e=>{if(e.length!==0){w(!0),C(null);try{let t=B.filter(t=>e.includes(t.id)).map(e=>e.originalPath),n=await nr(e),r=(n.restoredTo??[]).filter(e=>!t.some(t=>on(t,e)));r.length>0&&C(y(`restored_to_a_different_location`,{paths:r.join(`
`)})),!n.ok&&!n.cancelled&&await m(c(y,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:n.done,total:e.length})),M(new Set),n.ok?x(t=>t.filter(t=>!e.includes(t.id))):!n.cancelled&&T!==`current`&&(x([]),S(!1)),await R()}finally{w(!1)}}},[B,R,y,T]),lf=h.useCallback(async()=>{await cf(q.map(e=>e.id))},[q,cf]),uf=h.useCallback(async()=>{let e=J.map(e=>e.id);if(F(null),e.length!==0){A.current=`delete`,k(`delete`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await ci(e);!t.ok&&!t.cancelled&&await m(c(y,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),M(new Set),t.ok?x(t=>t.filter(t=>!e.includes(t.id))):!t.cancelled&&T!==`current`&&(x([]),S(!1)),await R()}catch(e){await m(o(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},[J,R,y,T]),df=async()=>{F(null);let e=rf.map(e=>e.id);if(e.length!==0){A.current=`empty`,k(`empty`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{if(T===`all`){let t=await ii(!1,e),n=t.remaining??[];if(t.cancelled)C(y(`cancelled`));else if(t.ok)x([]),S(!1),C(null);else{let e=new Set(n.map(e=>e.id));x(t=>t.filter(t=>e.has(t.id))),S(t=>t&&ol.some(t=>e.has(t.id))),C(n.length>0?`${y(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:y(`some_items_could_not_be_deleted`))}}else{let e=await ii(),t=e.remaining??[];!e.ok&&e.failed&&await m(c(y,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),t.length>0?C(`${y(`some_items_could_not_be_deleted`)}
${t.map(e=>e.originalPath||e.id).join(`
`)}`):e.ok&&C(null)}M(new Set),await R()}catch(e){await m(o(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},ep=async()=>{if(!b||T===`current`)return;let e=T;w(!0),C(null);try{let t=await ur(e===`all`?`all`:`orphans`);if(I.current!==e)return;if(t.cancelled){C(y(`elevation_was_declined_protected_items_were_not_read`));return}if(t.failed){C(y(`the_elevated_helper_could_not_produce_a_report_try_again`));return}x(t.entries),S(!0)}finally{w(!1)}},tp=async()=>{if(F(null),!b)return;let e=af.map(e=>e.id);if(e.length!==0){A.current=`purge`,k(`purge`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await na(e),n=t.remaining??[];if(t.cancelled)C(y(`cancelled`));else if(t.ok)x([]),S(!1),C(null);else{let e=new Set(n.map(e=>e.id));x(t=>t.filter(t=>e.has(t.id))),S(t=>t&&ol.some(t=>e.has(t.id))),C(n.length>0?`${y(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:y(`some_items_could_not_be_deleted`))}M(new Set),await R()}catch(e){C(o(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},np=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));a(t>0?e.originalPath.slice(0,t):e.originalPath)},rp=e=>{si(e.originalPath)},ip=(e,t)=>{e.preventDefault(),t&&!j.has(t.id)&&M(new Set([t.id])),lu({x:e.clientX,y:e.clientY})};h.useEffect(()=>(ea(`recycle`,j.size>0?(e,t)=>lu({x:e,y:t}):null),()=>ea(`recycle`,null)),[j]),h.useEffect(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),sf()):e.key===`delete`?(e.preventDefault(),J.length>0&&F(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),lf()):e.key===`Escape`&&(M(new Set),lu(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,lf,sf]);let ap=[...T===`orphans`?[]:[{label:y(`restore`),icon:g.jsx(sa,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void lf()}],{label:y(`delete_permanently`),icon:g.jsx(sn,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>F(`delete`)},{label:y(`properties`),icon:g.jsx(nt,{size:14}),disabled:K.length!==1||!b&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(b?oi(e.id):ei([e.contentPath]))}},{label:y(`open_original_location`),icon:g.jsx(tn,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&np(e)}},{label:y(`copy_original_path`),icon:g.jsx(at,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&rp(e)}},{label:y(`select_all`),separatorBefore:!0,onSelect:sf}],X=K.length>0?K[0]:null,op=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:y(`type`),value:y(io(X))},{label:y(`original_location`),value:X.originalPath||`—`},{label:y(`date_deleted`),value:lt(X.deleted),time:X.deleted},{label:y(`size`),value:X.isDirectory?`—`:en(X.size)},...X.ownerName||X.owner?[{label:y(`owner`),value:X.ownerName??X.owner??``}]:[],{label:y(`status`),value:X.isOrphan?y(X.hasContent?`record_missing`:`metadata_only`):X.hasContent?y(`restorable`):y(`other_profile`)}]}:null,sp=K.length>1?c(y,K.length,`k_1_item_selected`,`count_items_selected`):void 0,cp=h.useRef(``);h.useEffect(()=>{let e=`${op?.path??``}|${op?.modified??0}|${sp??``}`;cp.current!==e&&(cp.current=e,rr?.(op,sp))},[op,sp,rr]);let lp=ll?y(`reading`):c(y,V.length,`k_1_item`,`count_items`)+(j.size>0?` · ${y(`count_selected`,{count:j.size})}`:``);h.useEffect(()=>{eo?.(lp)},[lp,eo]);let Z=Math.max(la,re+20),up=!(s?.open&&s.query.trim().length>0)&&V.length>80,dp=od===`list`&&v,Q=h.useMemo(()=>{if(!dp)return V.map(e=>({kind:`row`,entry:e}));let e=[];for(let t of dd){e.push({kind:`header`,group:t});for(let n of t.items)e.push({kind:`row`,entry:n})}return e},[dp,dd,V]),em=h.useMemo(()=>{if(!dp)return null;let e=Array(Q.length+1);e[0]=0;for(let t=0;t<Q.length;t++)e[t+1]=e[t]+(Q[t].kind===`header`?ua:Z);return e},[dp,Q,Z]),tm=Math.max(1,Math.ceil(Math.max(ed,Z*8)/Z)),nm,rm,im;if(dp&&em){im=em[Q.length];let e=0,t=Q.length;if(up){let n=0,r=Q.length;for(;n<r;){let e=Math.floor((n+r)/2);em[e+1]<=uu?n=e+1:r=e}for(e=Math.max(0,n-4),t=e;t<Q.length&&em[t]<uu+ed+Z*4;)t++}nm=Q.slice(e,t),rm=em[e]}else{let e=up?Math.min(Math.max(0,Math.floor(uu/Z)-4),Math.max(0,V.length-tm)):0,t=up?V.slice(e,Math.min(V.length,e+tm+8)):V;im=V.length*Z,nm=t.map(e=>({kind:`row`,entry:e})),rm=e*Z}let am=D?.id??null,om=e=>{let t=ru.has(e.id),n=t&&am===e.id;return g.jsxs(ss,{$active:n,$busy:t,$checked:j.has(e.id),$columns:ad,$height:Z,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>of(e,t),onContextMenu:t=>ip(t,e),onDoubleClick:()=>{M(new Set([e.id])),ou(e.id),dn?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[g.jsx(ct,{$checked:j.has(e.id),onClick:t=>{t.stopPropagation(),cd([e.id])},onDoubleClick:e=>e.stopPropagation(),title:j.has(e.id)?y(`deselect`):y(`select`),type:`button`,children:j.has(e.id)&&g.jsx(p,{size:10})}),g.jsxs(ls,{children:[g.jsx(ao,{entry:e,preview:ce,size:re}),g.jsx(`span`,{children:e.name}),t&&g.jsx(so,{active:n}),e.isOrphan&&g.jsx(nn,{tone:`amber`,children:y(e.hasContent?`record_missing`:`metadata_only`)}),T===`all`&&(e.ownerName||e.owner)&&g.jsx(nn,{title:e.owner??void 0,children:e.ownerName??e.owner}),T!==`all`&&e.owner&&g.jsx(nn,{title:e.owner,children:e.ownerName??y(`other_profile`)})]}),l.includes(`original`)&&g.jsx(ec,{children:e.originalPath||`—`}),l.includes(`deleted`)&&g.jsx(tc,{children:lt(e.deleted)}),l.includes(`size`)&&g.jsx(nc,{children:e.isDirectory?`—`:en(e.size)}),l.includes(`type`)&&g.jsx(rc,{children:y(io(e))}),g.jsxs(ic,{children:[T!==`orphans`&&!e.isOrphan&&e.hasContent&&(T===`all`||e.removable)&&g.jsx(ac,{onClick:t=>{t.stopPropagation(),cf([e.id])},title:y(`restore_to_its_original_folder`),type:`button`,children:g.jsx(sa,{})}),(T===`orphans`?e.isOrphan:!e.isOrphan&&(T===`all`||e.removable))&&g.jsx(ac,{$danger:!0,onClick:t=>{t.stopPropagation(),M(new Set([e.id])),F(`delete`)},title:e.isOrphan&&!e.hasContent?y(`remove_the_leftover_record`):y(`delete_permanently`),type:`button`,children:g.jsx(sn,{size:13})})]})]},e.id)},sm=t=>{let n=t.items.map(e=>e.id),r=ld(n);return g.jsxs(cs,{children:[g.jsx(e,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?y(`select_none`):y(`select_all`),onClick:()=>cd(n),title:r.checked?y(`select_none`):y(`select_all`),type:`button`,children:r.checked?g.jsx(p,{size:10}):r.partial?g.jsx(f,{}):null}),y(t.label),g.jsx(ln,{children:t.items.length}),g.jsx(i,{})]},`group:${t.id}`)},cm=e=>{let t=ru.has(e.id);return g.jsx(co,{active:t&&am===e.id,deleting:t,entry:e,gridSize:u,onMenu:t=>ip(t,e),onSelect:t=>of(e,t),onShow:()=>{M(new Set([e.id])),ou(e.id),dn?.()},selected:j.has(e.id)},e.id)},lm=!!(D&&D.filesTotal&&D.filesTotal>0),um=lm?Math.min(100,(D?.filesDone??0)/(D?.filesTotal??1)*100):D&&D.total>0?Math.min(100,D.done/D.total*100):0,dm=!D||!lm&&D.total===0;return g.jsxs(lo,{ref:rd,onContextMenu:e=>ip(e),children:[da&&oa.createPortal(g.jsxs(g.Fragment,{children:[ds.available&&g.jsx(li,{onClick:e=>ds.open(e.clientX,e.clientY),title:y(`selection_menu`),type:`button`,children:g.jsx(t,{size:16})}),g.jsx(di,{}),g.jsx(uo,{children:g.jsx(tt,{icon:g.jsx(it,{size:16}),onChange:e=>nu(e===`all`?`all`:e===`orphans`?`orphans`:`current`),options:[{value:`current`,label:y(`recycle_view_current`)},{value:`all`,label:y(`recycle_view_all`)},{value:`orphans`,label:y(`recycle_view_orphans`)}],tooltip:y(T===`current`?`recycle_view_current`:T===`all`?`recycle_view_all`:`recycle_view_orphans`),value:T})}),b&&T!==`current`&&g.jsx(li,{disabled:dl||sl,onClick:()=>void ep(),title:y(sl?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:g.jsx(dt,{size:16})}),T!==`orphans`&&g.jsx(li,{disabled:dl||q.length===0,onClick:()=>void lf(),title:y(`restore`),type:`button`,children:g.jsx(sa,{height:16,width:16})}),g.jsx(es,{disabled:dl||J.length===0,onClick:()=>F(`delete`),title:y(`delete`),type:`button`,children:g.jsx(sn,{size:16})}),T===`orphans`?b&&g.jsx(es,{disabled:dl||af.length===0,onClick:()=>F(`purge`),title:y(`delete_every_orphan`),type:`button`,children:g.jsx(st,{size:16})}):g.jsx(es,{disabled:dl||rf.length===0,onClick:()=>F(`empty`),title:y(`empty`),type:`button`,children:g.jsx(st,{size:16})})]}),da),iu&&g.jsxs(cc,{children:[g.jsx(cn,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),g.jsxs(lc,{children:[g.jsxs(uc,{children:[g.jsx(`span`,{children:y(iu===`purge`?`purging_orphaned_recycle_bin_records`:iu===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),D&&g.jsxs(dc,{children:[`${D.done} / ${D.total}`,lm?` · ${D.filesDone??0} / ${D.filesTotal??0}`:``]}),D?.name&&g.jsx(el,{children:D.name})]}),g.jsx(tl,{children:g.jsx(nl,{$indeterminate:dm,$percent:um})})]})]}),cl&&g.jsx(sc,{children:cl}),eu&&g.jsx(rl,{children:eu}),!eu&&g.jsxs(g.Fragment,{children:[g.jsx(oc,{ref:nf,children:od===`grid`?g.jsxs(n,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},children:[V.length>0&&g.jsxs(oe,{children:[g.jsx(e,{$checked:Y,$partial:!Y&&j.size>0,"aria-label":y(Y?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),Y?M(new Set):sf()},title:y(Y?`select_none`:`select_all`),type:`button`,children:Y?g.jsx(p,{size:10}):j.size>0?g.jsx(f,{}):null}),g.jsx(`span`,{children:y(Y?`select_none`:`select_all`)}),g.jsx(ia,{descending:N.descending,onChange:e=>$(e),onToggle:()=>$(N.column),options:ca,sort:N.column})]}),!ll&&sd&&g.jsx(rl,{children:s?.open&&s.query.trim().length>0?y(`no_matching_items`):y(`the_recycle_bin_is_empty`)}),us?dd.map(t=>{let n=t.items.map(e=>e.id),a=ld(n);return g.jsxs(r,{children:[g.jsxs(le,{children:[g.jsx(e,{$checked:a.checked,$partial:a.partial,"aria-label":a.checked?y(`select_none`):y(`select_all`),onClick:()=>cd(n),title:a.checked?y(`select_none`):y(`select_all`),type:`button`,children:a.checked?g.jsx(p,{size:10}):a.partial?g.jsx(f,{}):null}),y(t.label),g.jsx(ln,{children:t.items.length}),g.jsx(i,{})]}),g.jsx(et,{$size:u,children:t.items.map(cm)})]},t.id)}):V.length>0&&g.jsx(et,{$size:u,children:V.map(cm)})]}):g.jsxs(ts,{children:[g.jsxs(ns,{$columns:ad,children:[g.jsx(e,{$checked:Y,$partial:!Y&&j.size>0,onClick:()=>Y?M(new Set):sf(),title:y(Y?`select_none`:`select_all`),type:`button`,children:Y?g.jsx(p,{size:10}):j.size>0&&g.jsx(f,{})}),g.jsxs(rs,{onClick:()=>$(`name`),type:`button`,children:[y(`name`),_(N,`name`)]}),l.includes(`original`)&&g.jsxs(rs,{onClick:()=>$(`original`),type:`button`,children:[y(`original_location`),_(N,`original`)]}),l.includes(`deleted`)&&g.jsxs(rs,{onClick:()=>$(`deleted`),type:`button`,children:[y(`date_deleted`),_(N,`deleted`)]}),l.includes(`size`)&&g.jsxs(rs,{onClick:()=>$(`size`),type:`button`,children:[y(`size`),_(N,`size`)]}),l.includes(`type`)&&g.jsxs(rs,{onClick:()=>$(`type`),type:`button`,children:[y(`type`),_(N,`type`)]}),g.jsx(`span`,{})]}),g.jsxs(is,{onScroll:e=>du(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&M(new Set)},ref:id,children:[!ll&&sd&&g.jsx(rl,{children:s?.open&&s.query.trim().length>0?y(`no_matching_items`):y(`the_recycle_bin_is_empty`)}),up?g.jsx(as,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},style:{height:im},children:g.jsx(os,{style:{transform:`translateY(${rm}px)`},children:nm.map(e=>e.kind===`header`?sm(e.group):om(e.entry))})}):nm.map(e=>e.kind===`header`?sm(e.group):om(e.entry))]})]})}),U.mounted&&W.length>0&&g.jsxs(g.Fragment,{children:[g.jsx(ie,{$open:U.expanded,onDoubleClick:L.reset,onPointerDown:L.onPointerDown,onPointerMove:L.onPointerMove,onPointerUp:L.onPointerUp,title:y(`drag_to_resize_double_click_to_reset`)}),g.jsxs(ae,{$dragging:L.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":L.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?L.height:0},children:[g.jsxs(ee,{children:[tf.length>0&&g.jsx(e,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?y(`select_none`):y(`select_all`),onClick:e=>{e.stopPropagation(),cd(tf)},title:G.checked?y(`select_none`):y(`select_all`),type:`button`,children:G.checked?g.jsx(p,{size:10}):G.partial?g.jsx(f,{}):null}),y(`preview`),g.jsx(se,{children:W.length})]}),g.jsx(n,{children:ef.map(t=>{let n=t.items.map(e=>e.id),a=ld(n);return g.jsxs(r,{children:[g.jsxs(le,{children:[g.jsx(e,{$checked:a.checked,$partial:a.partial,"aria-label":a.checked?y(`select_none`):y(`select_all`),onClick:()=>cd(n),title:a.checked?y(`select_none`):y(`select_all`),type:`button`,children:a.checked?g.jsx(p,{size:10}):a.partial?g.jsx(f,{}):null}),y(t.label),g.jsx(ln,{children:t.items.length}),g.jsx(i,{})]}),g.jsx(et,{$size:u,children:t.items.map(cm)})]},t.id)})})]})]})]}),cu&&g.jsx(or,{items:ap,onClose:()=>lu(null),x:cu.x,y:cu.y}),g.jsx(tr,{confirmLabel:y(P===`empty`?`empty_the_bin`:P===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:P===`empty`?c(y,rf.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):P===`purge`?c(y,af.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):c(y,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>F(null),onConfirm:()=>{P===`empty`?df():P===`purge`?tp():uf()},open:P!==null,title:y(P===`empty`?`empty_the_recycle_bin`:P===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){su(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return sr(`yafm.recycle.sort`,n),n})}}function no(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return io(e)}}function ro(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?eo.compare(String(e),String(t)):da.compare(String(e),String(t))}function _(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function io(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function ao({entry:e,size:t=18,near:n=!0,preview:r=!1}){let i=rr(n?e.originalPath:null,e.isDirectory,t>32),a=r&&n&&!e.isDirectory&&e.hasContent&&ni(e.name),o=ir(a?e.contentPath||e.originalPath:null,Math.min(256,Math.max(48,Math.ceil(t*2))),e.deleted),[ee,s]=h.useState(null),c=o!==null&&ee!==o?o:null;return g.jsx(ds,{$size:t,children:c?g.jsx(y,{alt:``,decoding:`async`,onError:()=>s(c),src:c}):i?g.jsx(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?g.jsx(tn,{size:t}):g.jsx(rn,{size:t})})}function oo(e){let[t,n]=h.useState(!1);return h.useEffect(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function so({active:e}){let t=ue();return g.jsxs(ot,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[g.jsx(cn,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function co({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:a,onShow:o,onMenu:ee}){let c=h.useRef(null),te=oo(c),[ne,u]=h.useState(!1),re=!e.isDirectory&&e.hasContent&&te?e.contentPath||e.originalPath:null,ie=ir(re,192,e.deleted),ae=ie!==null&&!ne;return g.jsxs(l,{$busy:r&&!i,$current:i,$dim:!1,$image:ae,$selected:n,"data-search-block":`true`,onClick:a,onContextMenu:ee,onDoubleClick:o,ref:c,title:e.originalPath||e.name,children:[g.jsx(un,{children:ae?g.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>u(!0),src:ie}):g.jsx(ce,{children:g.jsx(ao,{entry:e,near:te,size:s(t)})})}),g.jsxs(us,{children:[g.jsx(de,{children:e.name}),r&&g.jsx(so,{active:i})]})]})}var lo=d.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,uo=d.div`
    display: flex;
    align-items: center;
    height: 100%;
`,es=d(li)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,ts=d.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ns=d.div`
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
`,rs=d.button`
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
`,is=d.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,as=d.div`
    position: relative;
`,os=d.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,ss=d.div`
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
`,cs=d(le)`
    flex: 0 0 ${ua}px;
    height: ${ua}px;
    box-sizing: border-box;
    margin: 0;
    padding: 0 12px;
`,v=d.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ls=d(v)`
    display: flex;
    align-items: center;
    gap: 9px;
`,us=d(u)`
    user-select: none;
`,y=d.img`
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: var(--radius-sm);
`,ds=d.span`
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
`,ec=d(v)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,tc=d(v)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,nc=d(v)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,rc=d(v)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,ic=d.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,ac=d.button`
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
`,oc=d.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,sc=d.p`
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
`,cc=d.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,lc=d.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,uc=d.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,dc=d.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,el=d.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tl=d.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,nl=d.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,rl=d.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{to as RecycleView};