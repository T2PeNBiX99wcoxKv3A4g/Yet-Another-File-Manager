import{$n as e,A as t,C as n,D as r,Dr as i,E as a,En as o,F as ee,Fi as te,G as s,I as c,K as ne,L as re,M as ie,Mi as l,N as ae,Ni as u,O as oe,P as se,R as ce,S as d,Si as le,Sr as ue,T as de,Ti as et,Tn as tt,Tr as nt,Ur as rt,Ut as f,V as it,Vr as p,W as at,Xt as ot,Y as st,dt as ct,er as lt,j as ut,ki as m,ln as dt,lt as en,pn as tn,pr as nn,pt as rn,q as an,sn as on,un as sn,w as cn,xi as ln,z as un}from"./scrollbars-B5KxxwHV.js";import{$ as dn,An as er,Ct as tr,Dn as nr,It as rr,Jn as ir,Lt as ar,Mn as or,Mt as sr,Nt as cr,On as lr,Q as ur,Tn as dr,Vt as ei,Zn as ti,_n as ni,a as ri,en as ii,et as ai,i as oi,jt as si,mn as ci,n as li,nt as ui,pn as di,r as ea,tt as ta,vn as na,wn as ra,xt as ia}from"./main-N4zF32Sb.js";import{t as aa}from"./textSearch-B1hf0w0f.js";var oa=l();u();var h=te(u(),1),g=le(),sa=e=>g.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[g.jsx(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),g.jsx(`path`,{d:`M4 4v6h6`})]}),ca=[{id:`name`,label:`name`},{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],la=38,ua=32,da=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),eo=new Intl.Collator(void 0,{sensitivity:`base`});function to({onOpenLocation:te,find:s,columns:c,mode:re,gridSize:l,iconSize:u,showPreview:ce,listPreviews:le=!0,imageStripHeight:it,onImageStripHeight:ct,onSearchMatches:m,selectMatchesToken:dt,onShowDetails:un,onPreviewChange:ir,platform:ti,toolbarSlot:da,onStatusChange:eo,showHidden:to=!1,dotfilesHidden:so=!1,showListCategories:v=!1,showGridCategories:us=!0}){let y=ln(),ds=ui(`recycle`),b=ti===`windows`,[il,al]=h.useState([]),[ol,x]=h.useState([]),[sl,S]=h.useState(!1),[cl,C]=h.useState(null),[ll,ul]=h.useState(!0),[dl,w]=h.useState(!1),[eu,tu]=h.useState(null),[T,nu]=h.useState(`current`),[ru,E]=h.useState(()=>new Set),[D,O]=h.useState(null),[iu,k]=h.useState(null),A=h.useRef(null),[j,M]=h.useState(()=>new Set),[au,ou]=h.useState(null),[N,su]=h.useState(()=>{let e=rr(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[cu,lu]=h.useState(null),[P,F]=h.useState(null),[uu,du]=h.useState(0),[ed,td]=h.useState(600),I=h.useRef(T);I.current=T;let nd=h.useRef(0),L=ne(it,ct),rd=h.useRef(null),id=h.useRef(null),ad=h.useMemo(()=>[`24px`,`minmax(0, 1.2fr)`,...c.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...c.includes(`deleted`)?[`150px`]:[],...c.includes(`size`)?[`90px`]:[],...c.includes(`type`)?[`80px`]:[],`58px`].join(` `),[c]),R=h.useCallback(async()=>{let e=T,t=++nd.current;ul(!0),tu(null);try{let n=await ra(e);t===nd.current&&I.current===e&&al(n)}catch(n){t===nd.current&&I.current===e&&tu(ue(n))}finally{t===nd.current&&I.current===e&&ul(!1)}},[T]),od=h.useCallback(async()=>{let e=T;try{let t=await ra(e);I.current===e&&al(t)}catch{}},[T]);h.useEffect(()=>{R()},[R]),h.useEffect(()=>{if(!et.available)return;let e=et.on(e=>{e.type===`recycle.changed`&&od()}),t=()=>void od();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[od]),h.useEffect(()=>nn(`fs.recycle.progress`,e=>{A.current!==null&&O({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),h.useEffect(()=>{if(!et.available)return;let e=!0,t;return lr().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||od()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[od]),h.useEffect(()=>{let e=id.current;if(!e)return;let t=()=>td(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),h.useEffect(()=>{M(new Set),x([]),S(!1),C(null)},[T]),h.useEffect(()=>{M(e=>{let t=new Set(il.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[il]);let z=h.useMemo(()=>{let e=new Set(il.map(e=>e.id)),t=[...il,...ol.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,no(e,N.column));return t.sort((e,t)=>{let r=ro(n.get(e),n.get(t),N.column);return N.descending?-r:r})},[il,ol,N]),B=h.useMemo(()=>to?z:z.filter(e=>!e.isHidden&&!(so&&e.name.startsWith(`.`))),[z,so,to]),sd=di(re,B);h.useEffect(()=>{M(e=>{let t=new Set(B.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[B]);let V=h.useMemo(()=>!s?.open||s.query.trim().length===0?B:B.filter(e=>ei(e.name,s)||ei(e.originalPath,s)),[B,s?.open,s?.query,s?.matchCase,s?.regex]),cd=s?.open&&s.query.trim().length>0?V.length===0:B.length===0,ld=h.useCallback(e=>{M(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),ud=e=>{let t=e.reduce((e,t)=>e+ +!!j.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},dd=h.useMemo(()=>B.some(e=>!e.isDirectory&&e.hasContent&&ci(e.name)),[B]),H=an(ce&&sd===`list`&&dd),U=h.useMemo(()=>ce||H.mounted?B.filter(e=>!e.isDirectory&&e.hasContent&&ci(e.name)):[],[B,ce,H.mounted]),ef=h.useMemo(()=>ai(B,ur,e=>e),[B]),tf=h.useMemo(()=>ai(U,dn,e=>e),[U]),nf=h.useMemo(()=>U.map(e=>e.id),[U]),W=ud(nf),rf=h.useRef(null);aa(rf,s??null,`[data-search-block]`,m??(()=>void 0),[B,sd,v]),h.useEffect(()=>{M(new Set)},[s?.open,s?.query,s?.matchCase,s?.regex]),h.useEffect(()=>{dt&&M(new Set(V.map(e=>e.id)))},[dt]);let G=h.useMemo(()=>B.filter(e=>j.has(e.id)),[B,j]),af=h.useMemo(()=>ri(T,B,z),[z,B,T]),of=h.useMemo(()=>oi(T===`orphans`?B:[]),[B,T]),K=G.filter(e=>T!==`orphans`&&!e.isOrphan&&e.hasContent&&(T===`all`||e.removable)),q=G.filter(e=>T===`orphans`?e.isOrphan:!e.isOrphan&&(T===`all`||e.removable)),sf=(e,t)=>{let n=t.ctrlKey||t.metaKey;M(r=>{if(t.shiftKey&&au){let t=B.findIndex(e=>e.id===au),i=B.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),o=Math.max(t,i);for(let t=a;t<=o;t++)e.add(B[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),ou(e.id)},J=h.useCallback(()=>M(new Set(V.map(e=>e.id))),[V]),Y=V.length>0&&V.every(e=>j.has(e.id)),cf=h.useCallback(async e=>{if(e.length!==0){w(!0),C(null);try{let t=z.filter(t=>e.includes(t.id)).map(e=>e.originalPath),n=await er(e),r=(n.restoredTo??[]).filter(e=>!t.some(t=>rt(t,e)));r.length>0&&C(y(`restored_to_a_different_location`,{paths:r.join(`
`)})),!n.ok&&!n.cancelled&&await cr(p(y,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:n.done,total:e.length})),M(new Set),n.ok?x(t=>t.filter(t=>!e.includes(t.id))):!n.cancelled&&T!==`current`&&(x([]),S(!1)),await R()}finally{w(!1)}}},[z,R,y,T]),lf=h.useCallback(async()=>{await cf(K.map(e=>e.id))},[K,cf]),uf=h.useCallback(async()=>{let e=q.map(e=>e.id);if(F(null),e.length!==0){A.current=`delete`,k(`delete`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await ni(e);!t.ok&&!t.cancelled&&await cr(p(y,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),M(new Set),t.ok?x(t=>t.filter(t=>!e.includes(t.id))):!t.cancelled&&T!==`current`&&(x([]),S(!1)),await R()}catch(e){await cr(ue(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},[q,R,y,T]),df=async()=>{F(null);let e=af.map(e=>e.id);if(e.length!==0){A.current=`empty`,k(`empty`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{if(T===`all`){let t=await na(!1,e),n=t.remaining??[];if(t.cancelled)C(y(`cancelled`));else if(t.ok)x([]),S(!1),C(null);else{let e=new Set(n.map(e=>e.id));x(t=>t.filter(t=>e.has(t.id))),S(t=>t&&ol.some(t=>e.has(t.id))),C(n.length>0?`${y(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:y(`some_items_could_not_be_deleted`))}}else{let e=await na(),t=e.remaining??[];!e.ok&&e.failed&&await cr(p(y,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),t.length>0?C(`${y(`some_items_could_not_be_deleted`)}
${t.map(e=>e.originalPath||e.id).join(`
`)}`):e.ok&&C(null)}M(new Set),await R()}catch(e){await cr(ue(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},ep=async()=>{if(!b||T===`current`)return;let e=T;w(!0),C(null);try{let t=await dr(e===`all`?`all`:`orphans`);if(I.current!==e)return;if(t.cancelled){C(y(`elevation_was_declined_protected_items_were_not_read`));return}if(t.failed){C(y(`the_elevated_helper_could_not_produce_a_report_try_again`));return}x(t.entries),S(!0)}finally{w(!1)}},tp=async()=>{if(F(null),!b)return;let e=of.map(e=>e.id);if(e.length!==0){A.current=`purge`,k(`purge`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await nr(e),n=t.remaining??[];if(t.cancelled)C(y(`cancelled`));else if(t.ok)x([]),S(!1),C(null);else{let e=new Set(n.map(e=>e.id));x(t=>t.filter(t=>e.has(t.id))),S(t=>t&&ol.some(t=>e.has(t.id))),C(n.length>0?`${y(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:y(`some_items_could_not_be_deleted`))}M(new Set),await R()}catch(e){C(ue(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},np=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));te(t>0?e.originalPath.slice(0,t):e.originalPath)},rp=e=>{sr(e.originalPath)},ip=(e,t)=>{e.preventDefault(),t&&!j.has(t.id)&&M(new Set([t.id])),lu({x:e.clientX,y:e.clientY})};h.useEffect(()=>(ta(`recycle`,j.size>0?(e,t)=>lu({x:e,y:t}):null),()=>ta(`recycle`,null)),[j]),h.useEffect(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),J()):e.key===`delete`?(e.preventDefault(),q.length>0&&F(`delete`)):e.key===`Enter`&&K.length>0?(e.preventDefault(),lf()):e.key===`Escape`&&(M(new Set),lu(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[q.length,K.length,lf,J]);let ap=[...T===`orphans`?[]:[{label:y(`restore`),icon:g.jsx(sa,{width:14,height:14}),disabled:K.length===0,onSelect:()=>void lf()}],{label:y(`delete_permanently`),icon:g.jsx(e,{size:14}),danger:!0,disabled:q.length===0,onSelect:()=>F(`delete`)},{label:y(`properties`),icon:g.jsx(tn,{size:14}),disabled:G.length!==1||!b&&!G[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=G;e&&(b?or(e.id):ii([e.contentPath]))}},{label:y(`open_original_location`),icon:g.jsx(sn,{size:14}),disabled:G.length!==1,onSelect:()=>{let[e]=G;e&&np(e)}},{label:y(`copy_original_path`),icon:g.jsx(ot,{size:14}),disabled:G.length!==1,onSelect:()=>{let[e]=G;e&&rp(e)}},{label:y(`select_all`),separatorBefore:!0,onSelect:J}],X=G.length>0?G[0]:null,op=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:y(`type`),value:y(ao(X))},{label:y(`original_location`),value:X.originalPath||`—`},{label:y(`date_deleted`),value:i(X.deleted),time:X.deleted},{label:y(`size`),value:X.isDirectory?`—`:nt(X.size)},...X.ownerName||X.owner?[{label:y(`owner`),value:X.ownerName??X.owner??``}]:[],{label:y(`status`),value:X.isOrphan?y(X.hasContent?`record_missing`:`metadata_only`):X.hasContent?y(`restorable`):y(`other_profile`)}]}:null,sp=G.length>1?p(y,G.length,`k_1_item_selected`,`count_items_selected`):void 0,cp=h.useRef(``);h.useEffect(()=>{let e=`${op?.path??``}|${op?.modified??0}|${sp??``}`;cp.current!==e&&(cp.current=e,ir?.(op,sp))},[op,sp,ir]);let lp=ll?y(`reading`):p(y,B.length,`k_1_item`,`count_items`)+(j.size>0?` · ${y(`count_selected`,{count:j.size})}`:``);h.useEffect(()=>{eo?.(lp)},[lp,eo]);let Z=Math.max(la,u+20),up=!(s?.open&&s.query.trim().length>0)&&B.length>80,dp=sd===`list`&&v,Q=h.useMemo(()=>{if(!dp)return B.map(e=>({kind:`row`,entry:e}));let e=[];for(let t of ef){e.push({kind:`header`,group:t});for(let n of t.items)e.push({kind:`row`,entry:n})}return e},[dp,ef,B]),em=h.useMemo(()=>{if(!dp)return null;let e=Array(Q.length+1);e[0]=0;for(let t=0;t<Q.length;t++)e[t+1]=e[t]+(Q[t].kind===`header`?ua:Z);return e},[dp,Q,Z]),tm=Math.max(1,Math.ceil(Math.max(ed,Z*8)/Z)),nm,rm,im;if(dp&&em){im=em[Q.length];let e=0,t=Q.length;if(up){let n=0,r=Q.length;for(;n<r;){let e=Math.floor((n+r)/2);em[e+1]<=uu?n=e+1:r=e}for(e=Math.max(0,n-4),t=e;t<Q.length&&em[t]<uu+ed+Z*4;)t++}nm=Q.slice(e,t),rm=em[e]}else{let e=up?Math.min(Math.max(0,Math.floor(uu/Z)-4),Math.max(0,B.length-tm)):0,t=up?B.slice(e,Math.min(B.length,e+tm+8)):B;im=B.length*Z,nm=t.map(e=>({kind:`row`,entry:e})),rm=e*Z}let am=D?.id??null,om=t=>{let n=ru.has(t.id),r=n&&am===t.id;return g.jsxs(ss,{$active:r,$busy:n,$checked:j.has(t.id),$columns:ad,$height:Z,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>sf(t,e),onContextMenu:e=>ip(e,t),onDoubleClick:()=>{M(new Set([t.id])),ou(t.id),un?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[g.jsx(ut,{$checked:j.has(t.id),onClick:e=>{e.stopPropagation(),ld([t.id])},onDoubleClick:e=>e.stopPropagation(),title:j.has(t.id)?y(`deselect`):y(`select`),type:`button`,children:j.has(t.id)&&g.jsx(f,{size:10})}),g.jsxs(ls,{children:[g.jsx(oo,{entry:t,preview:le,size:u}),g.jsx(`span`,{children:t.name}),n&&g.jsx(co,{active:r}),t.isOrphan&&g.jsx(en,{tone:`amber`,children:y(t.hasContent?`record_missing`:`metadata_only`)}),T===`all`&&(t.ownerName||t.owner)&&g.jsx(en,{title:t.owner??void 0,children:t.ownerName??t.owner}),T!==`all`&&t.owner&&g.jsx(en,{title:t.owner,children:t.ownerName??y(`other_profile`)})]}),c.includes(`original`)&&g.jsx(ec,{children:t.originalPath||`—`}),c.includes(`deleted`)&&g.jsx(tc,{children:i(t.deleted)}),c.includes(`size`)&&g.jsx(nc,{children:t.isDirectory?`—`:nt(t.size)}),c.includes(`type`)&&g.jsx(rc,{children:y(ao(t))}),g.jsxs(ic,{children:[T!==`orphans`&&!t.isOrphan&&t.hasContent&&(T===`all`||t.removable)&&g.jsx(ac,{onClick:e=>{e.stopPropagation(),cf([t.id])},title:y(`restore_to_its_original_folder`),type:`button`,children:g.jsx(sa,{})}),(T===`orphans`?t.isOrphan:!t.isOrphan&&(T===`all`||t.removable))&&g.jsx(ac,{$danger:!0,onClick:e=>{e.stopPropagation(),M(new Set([t.id])),F(`delete`)},title:t.isOrphan&&!t.hasContent?y(`remove_the_leftover_record`):y(`delete_permanently`),type:`button`,children:g.jsx(e,{size:13})})]})]},t.id)},sm=e=>{let n=e.items.map(e=>e.id),r=ud(n);return g.jsxs(cs,{children:[g.jsx(t,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?y(`select_none`):y(`select_all`),onClick:()=>ld(n),title:r.checked?y(`select_none`):y(`select_all`),type:`button`,children:r.checked?g.jsx(f,{size:10}):r.partial?g.jsx(d,{}):null}),y(e.label),g.jsx(cn,{children:e.items.length}),g.jsx(a,{})]},`group:${e.id}`)},cm=e=>{let t=ru.has(e.id);return g.jsx(lo,{active:t&&am===e.id,deleting:t,entry:e,gridSize:l,onMenu:t=>ip(t,e),onSelect:t=>sf(e,t),onShow:()=>{M(new Set([e.id])),ou(e.id),un?.()},selected:j.has(e.id)},e.id)},lm=!!(D&&D.filesTotal&&D.filesTotal>0),um=lm?Math.min(100,(D?.filesDone??0)/(D?.filesTotal??1)*100):D&&D.total>0?Math.min(100,D.done/D.total*100):0,dm=!D||!lm&&D.total===0;return g.jsxs(uo,{ref:rd,onContextMenu:e=>ip(e),children:[da&&oa.createPortal(g.jsxs(g.Fragment,{children:[ds.available&&g.jsx(li,{onClick:e=>ds.open(e.clientX,e.clientY),title:y(`selection_menu`),type:`button`,children:g.jsx(o,{size:16})}),g.jsx(ea,{}),g.jsx(es,{children:g.jsx(st,{icon:g.jsx(on,{size:16}),onChange:e=>nu(e===`all`?`all`:e===`orphans`?`orphans`:`current`),options:[{value:`current`,label:y(`recycle_view_current`)},{value:`all`,label:y(`recycle_view_all`)},{value:`orphans`,label:y(`recycle_view_orphans`)}],tooltip:y(T===`current`?`recycle_view_current`:T===`all`?`recycle_view_all`:`recycle_view_orphans`),value:T})}),b&&T!==`current`&&g.jsx(li,{disabled:dl||sl,onClick:()=>void ep(),title:y(sl?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:g.jsx(tt,{size:16})}),T!==`orphans`&&g.jsx(li,{disabled:dl||K.length===0,onClick:()=>void lf(),title:y(`restore`),type:`button`,children:g.jsx(sa,{height:16,width:16})}),g.jsx(ts,{disabled:dl||q.length===0,onClick:()=>F(`delete`),title:y(`delete`),type:`button`,children:g.jsx(e,{size:16})}),T===`orphans`?b&&g.jsx(ts,{disabled:dl||of.length===0,onClick:()=>F(`purge`),title:y(`delete_every_orphan`),type:`button`,children:g.jsx(lt,{size:16})}):g.jsx(ts,{disabled:dl||af.length===0,onClick:()=>F(`empty`),title:y(`empty`),type:`button`,children:g.jsx(lt,{size:16})})]}),da),iu&&g.jsxs(cc,{children:[g.jsx(rn,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),g.jsxs(lc,{children:[g.jsxs(uc,{children:[g.jsx(`span`,{children:y(iu===`purge`?`purging_orphaned_recycle_bin_records`:iu===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),D&&g.jsxs(dc,{children:[`${D.done} / ${D.total}`,lm?` · ${D.filesDone??0} / ${D.filesTotal??0}`:``]}),D?.name&&g.jsx(el,{children:D.name})]}),g.jsx(tl,{children:g.jsx(nl,{$indeterminate:dm,$percent:um})})]})]}),cl&&g.jsx(sc,{children:cl}),eu&&g.jsx(rl,{children:eu}),!eu&&g.jsxs(g.Fragment,{children:[g.jsx(oc,{ref:rf,children:sd===`grid`?g.jsxs(n,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},children:[B.length>0&&g.jsxs(oe,{children:[g.jsx(t,{$checked:Y,$partial:!Y&&j.size>0,"aria-label":y(Y?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),Y?M(new Set):J()},title:y(Y?`select_none`:`select_all`),type:`button`,children:Y?g.jsx(f,{size:10}):j.size>0?g.jsx(d,{}):null}),g.jsx(`span`,{children:y(Y?`select_none`:`select_all`)}),g.jsx(ia,{descending:N.descending,onChange:e=>$(e),onToggle:()=>$(N.column),options:ca,sort:N.column})]}),!ll&&cd&&g.jsx(rl,{children:s?.open&&s.query.trim().length>0?y(`no_matching_items`):y(`the_recycle_bin_is_empty`)}),us?ef.map(e=>{let n=e.items.map(e=>e.id),i=ud(n);return g.jsxs(r,{children:[g.jsxs(de,{children:[g.jsx(t,{$checked:i.checked,$partial:i.partial,"aria-label":i.checked?y(`select_none`):y(`select_all`),onClick:()=>ld(n),title:i.checked?y(`select_none`):y(`select_all`),type:`button`,children:i.checked?g.jsx(f,{size:10}):i.partial?g.jsx(d,{}):null}),y(e.label),g.jsx(cn,{children:e.items.length}),g.jsx(a,{})]}),g.jsx(at,{$size:l,children:e.items.map(cm)})]},e.id)}):B.length>0&&g.jsx(at,{$size:l,children:B.map(cm)})]}):g.jsxs(ns,{children:[g.jsxs(rs,{$columns:ad,children:[g.jsx(t,{$checked:Y,$partial:!Y&&j.size>0,onClick:()=>Y?M(new Set):J(),title:y(Y?`select_none`:`select_all`),type:`button`,children:Y?g.jsx(f,{size:10}):j.size>0&&g.jsx(d,{})}),g.jsxs(_,{onClick:()=>$(`name`),type:`button`,children:[y(`name`),io(N,`name`)]}),c.includes(`original`)&&g.jsxs(_,{onClick:()=>$(`original`),type:`button`,children:[y(`original_location`),io(N,`original`)]}),c.includes(`deleted`)&&g.jsxs(_,{onClick:()=>$(`deleted`),type:`button`,children:[y(`date_deleted`),io(N,`deleted`)]}),c.includes(`size`)&&g.jsxs(_,{onClick:()=>$(`size`),type:`button`,children:[y(`size`),io(N,`size`)]}),c.includes(`type`)&&g.jsxs(_,{onClick:()=>$(`type`),type:`button`,children:[y(`type`),io(N,`type`)]}),g.jsx(`span`,{})]}),g.jsxs(is,{onScroll:e=>du(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&M(new Set)},ref:id,children:[!ll&&cd&&g.jsx(rl,{children:s?.open&&s.query.trim().length>0?y(`no_matching_items`):y(`the_recycle_bin_is_empty`)}),up?g.jsx(as,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},style:{height:im},children:g.jsx(os,{style:{transform:`translateY(${rm}px)`},children:nm.map(e=>e.kind===`header`?sm(e.group):om(e.entry))})}):nm.map(e=>e.kind===`header`?sm(e.group):om(e.entry))]})]})}),H.mounted&&U.length>0&&g.jsxs(g.Fragment,{children:[g.jsx(ie,{$open:H.expanded,onDoubleClick:L.reset,onPointerDown:L.onPointerDown,onPointerMove:L.onPointerMove,onPointerUp:L.onPointerUp,title:y(`drag_to_resize_double_click_to_reset`)}),g.jsxs(ae,{$dragging:L.dragging,$open:H.expanded,"data-preview-strip":``,"data-strip-dragging":L.dragging?``:void 0,"data-strip-motion":H.animating?``:void 0,onTransitionEnd:H.onTransitionEnd,style:{height:H.expanded?L.height:0},children:[g.jsxs(ee,{children:[nf.length>0&&g.jsx(t,{$checked:W.checked,$partial:W.partial,"aria-label":W.checked?y(`select_none`):y(`select_all`),onClick:e=>{e.stopPropagation(),ld(nf)},title:W.checked?y(`select_none`):y(`select_all`),type:`button`,children:W.checked?g.jsx(f,{size:10}):W.partial?g.jsx(d,{}):null}),y(`preview`),g.jsx(se,{children:U.length})]}),g.jsx(n,{children:tf.map(e=>{let n=e.items.map(e=>e.id),i=ud(n);return g.jsxs(r,{children:[g.jsxs(de,{children:[g.jsx(t,{$checked:i.checked,$partial:i.partial,"aria-label":i.checked?y(`select_none`):y(`select_all`),onClick:()=>ld(n),title:i.checked?y(`select_none`):y(`select_all`),type:`button`,children:i.checked?g.jsx(f,{size:10}):i.partial?g.jsx(d,{}):null}),y(e.label),g.jsx(cn,{children:e.items.length}),g.jsx(a,{})]}),g.jsx(at,{$size:l,children:e.items.map(cm)})]},e.id)})})]})]})]}),cu&&g.jsx(si,{items:ap,onClose:()=>lu(null),x:cu.x,y:cu.y}),g.jsx(tr,{confirmLabel:y(P===`empty`?`empty_the_bin`:P===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:P===`empty`?p(y,af.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):P===`purge`?p(y,of.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):p(y,q.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>F(null),onConfirm:()=>{P===`empty`?df():P===`purge`?tp():uf()},open:P!==null,title:y(P===`empty`?`empty_the_recycle_bin`:P===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){su(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return ar(`yafm.recycle.sort`,n),n})}}function no(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return ao(e)}}function ro(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?eo.compare(String(e),String(t)):da.compare(String(e),String(t))}function io(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function ao(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function oo({entry:e,size:t=18,near:n=!0,preview:r=!1}){let i=ir(n?e.originalPath:null,e.isDirectory,t>32),a=r&&n&&!e.isDirectory&&e.hasContent&&ci(e.name),o=ti(a?e.contentPath||e.originalPath:null,Math.min(256,Math.max(48,Math.ceil(t*2))),e.deleted),[ee,te]=h.useState(null),s=o!==null&&ee!==o?o:null;return g.jsx(ds,{$size:t,children:s?g.jsx(y,{alt:``,decoding:`async`,onError:()=>te(s),src:s}):i?g.jsx(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?g.jsx(sn,{size:t}):g.jsx(dt,{size:t})})}function so(e){let[t,n]=h.useState(!1);return h.useEffect(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function co({active:e}){let t=ln();return g.jsxs(ct,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[g.jsx(rn,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function lo({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:a,onShow:o,onMenu:ee}){let te=h.useRef(null),ne=so(te),[re,ie]=h.useState(!1),l=!e.isDirectory&&e.hasContent&&ne?e.contentPath||e.originalPath:null,ae=ti(l,192,e.deleted),u=ae!==null&&!re;return g.jsxs(c,{$busy:r&&!i,$current:i,$dim:!1,$image:u,$selected:n,"data-search-block":`true`,onClick:a,onContextMenu:ee,onDoubleClick:o,ref:te,title:e.originalPath||e.name,children:[g.jsx(un,{children:u?g.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ie(!0),src:ae}):g.jsx(ce,{children:g.jsx(oo,{entry:e,near:ne,size:s(t)})})}),g.jsxs(us,{children:[g.jsx(it,{children:e.name}),r&&g.jsx(co,{active:i})]})]})}var uo=m.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,es=m.div`
    display: flex;
    align-items: center;
    height: 100%;
`,ts=m(li)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,ns=m.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,rs=m.div`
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
`,_=m.button`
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
`,is=m.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,as=m.div`
    position: relative;
`,os=m.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,ss=m.div`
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
`,cs=m(de)`
    flex: 0 0 ${ua}px;
    height: ${ua}px;
    box-sizing: border-box;
    margin: 0;
    padding: 0 12px;
`,v=m.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ls=m(v)`
    display: flex;
    align-items: center;
    gap: 9px;
`,us=m(re)`
    user-select: none;
`,y=m.img`
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: var(--radius-sm);
`,ds=m.span`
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
`,ec=m(v)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,tc=m(v)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,nc=m(v)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,rc=m(v)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,ic=m.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,ac=m.button`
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
`,oc=m.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,sc=m.p`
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
`,cc=m.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,lc=m.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,uc=m.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,dc=m.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,el=m.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tl=m.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,nl=m.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,rl=m.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{to as RecycleView};