import{$n as e,A as t,C as n,D as r,Dr as i,E as ee,En as te,F as ne,Fi as re,G as a,I as o,K as ie,L as ae,M as oe,Mi as s,N as se,Ni as c,O as ce,P as le,R as ue,S as l,Si as de,Sr as et,T as tt,Ti as nt,Tn as rt,Tr as it,Ur as at,Ut as u,V as ot,Vr as d,W as st,Xt as ct,Y as lt,dt as ut,er as dt,j as en,ki as f,ln as tn,lt as nn,pn as rn,pr as an,pt as on,q as sn,sn as cn,un as ln,w as un,xi as dn,z as er}from"./scrollbars-DN2XvVuq.js";import{$ as tr,An as nr,Ct as rr,Dn as ir,It as ar,Jn as or,Lt as sr,Mn as cr,Mt as lr,Nt as ur,On as dr,Q as ei,Tn as ti,Vt as ni,Zn as ri,_n as ii,a as ai,en as oi,et as si,i as ci,jt as li,mn as ui,n as di,nt as ea,pn as ta,r as na,tt as ra,vn as ia,wn as aa,xt as oa}from"./main-CS90akRO.js";import{t as sa}from"./textSearch-CCdV_8jT.js";var ca=s();c();var p=re(c(),1),m=de(),la=e=>m.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[m.jsx(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),m.jsx(`path`,{d:`M4 4v6h6`})]}),ua=[{id:`name`,label:`name`},{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],da=38,eo=32,to=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),no=new Intl.Collator(void 0,{sensitivity:`base`});function ro({onOpenLocation:re,find:a,columns:o,mode:ae,gridSize:s,iconSize:c,showPreview:ue,imageStripHeight:de,onImageStripHeight:ot,onSearchMatches:ut,selectMatchesToken:f,onShowDetails:tn,onPreviewChange:er,platform:or,toolbarSlot:ri,onStatusChange:to,showHidden:no=!1,dotfilesHidden:ro=!1,showListCategories:lo=!1,showGridCategories:g=!0}){let _=dn(),ec=ea(`recycle`),v=or===`windows`,[y,al]=p.useState([]),[ol,b]=p.useState([]),[sl,x]=p.useState(!1),[cl,S]=p.useState(null),[ll,ul]=p.useState(!0),[dl,C]=p.useState(!1),[eu,tu]=p.useState(null),[w,nu]=p.useState(`current`),[ru,T]=p.useState(()=>new Set),[E,D]=p.useState(null),[iu,O]=p.useState(null),k=p.useRef(null),[A,j]=p.useState(()=>new Set),[au,ou]=p.useState(null),[M,su]=p.useState(()=>{let e=ar(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[cu,lu]=p.useState(null),[N,P]=p.useState(null),[uu,du]=p.useState(0),[ed,td]=p.useState(600),F=p.useRef(w);F.current=w;let nd=p.useRef(0),I=ie(de,ot),rd=p.useRef(null),id=p.useRef(null),ad=p.useMemo(()=>[`24px`,`minmax(0, 1.2fr)`,...o.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...o.includes(`deleted`)?[`150px`]:[],...o.includes(`size`)?[`90px`]:[],...o.includes(`type`)?[`80px`]:[],`58px`].join(` `),[o]),L=p.useCallback(async()=>{let e=w,t=++nd.current;ul(!0),tu(null);try{let n=await aa(e);t===nd.current&&F.current===e&&al(n)}catch(n){t===nd.current&&F.current===e&&tu(et(n))}finally{t===nd.current&&F.current===e&&ul(!1)}},[w]),R=p.useCallback(async()=>{let e=w;try{let t=await aa(e);F.current===e&&al(t)}catch{}},[w]);p.useEffect(()=>{L()},[L]),p.useEffect(()=>{if(!nt.available)return;let e=nt.on(e=>{e.type===`recycle.changed`&&R()}),t=()=>void R();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[R]),p.useEffect(()=>an(`fs.recycle.progress`,e=>{k.current!==null&&D({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),p.useEffect(()=>{if(!nt.available)return;let e=!0,t;return dr().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||R()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[R]),p.useEffect(()=>{let e=id.current;if(!e)return;let t=()=>td(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),p.useEffect(()=>{j(new Set),b([]),x(!1),S(null)},[w]),p.useEffect(()=>{j(e=>{let t=new Set(y.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[y]);let z=p.useMemo(()=>{let e=new Set(y.map(e=>e.id)),t=[...y,...ol.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,io(e,M.column));return t.sort((e,t)=>{let r=ao(n.get(e),n.get(t),M.column);return M.descending?-r:r})},[y,ol,M]),B=p.useMemo(()=>no?z:z.filter(e=>!e.isHidden&&!(ro&&e.name.startsWith(`.`))),[z,ro,no]),od=ta(ae,B);p.useEffect(()=>{j(e=>{let t=new Set(B.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[B]);let V=p.useMemo(()=>!a?.open||a.query.trim().length===0?B:B.filter(e=>ni(e.name,a)||ni(e.originalPath,a)),[B,a?.open,a?.query,a?.matchCase,a?.regex]),sd=a?.open&&a.query.trim().length>0?V.length===0:B.length===0,H=p.useCallback(e=>{j(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),cd=e=>{let t=e.reduce((e,t)=>e+ +!!A.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},ld=p.useMemo(()=>B.some(e=>!e.isDirectory&&e.hasContent&&ui(e.name)),[B]),U=sn(ue&&od===`list`&&ld),W=p.useMemo(()=>ue||U.mounted?B.filter(e=>!e.isDirectory&&e.hasContent&&ui(e.name)):[],[B,ue,U.mounted]),ud=p.useMemo(()=>si(B,ei,e=>e),[B]),dd=p.useMemo(()=>si(W,tr,e=>e),[W]),ef=p.useMemo(()=>W.map(e=>e.id),[W]),G=cd(ef),tf=p.useRef(null);sa(tf,a??null,`[data-search-block]`,ut??(()=>void 0),[B,od,lo]),p.useEffect(()=>{j(new Set)},[a?.open,a?.query,a?.matchCase,a?.regex]),p.useEffect(()=>{f&&j(new Set(V.map(e=>e.id)))},[f]);let K=p.useMemo(()=>B.filter(e=>A.has(e.id)),[B,A]),nf=p.useMemo(()=>ai(w,B,z),[z,B,w]),rf=p.useMemo(()=>ci(w===`orphans`?B:[]),[B,w]),q=K.filter(e=>w!==`orphans`&&!e.isOrphan&&e.hasContent&&(w===`all`||e.removable)),J=K.filter(e=>w===`orphans`?e.isOrphan:!e.isOrphan&&(w===`all`||e.removable)),af=(e,t)=>{let n=t.ctrlKey||t.metaKey;j(r=>{if(t.shiftKey&&au){let t=B.findIndex(e=>e.id===au),i=B.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),te=Math.max(t,i);for(let t=ee;t<=te;t++)e.add(B[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),ou(e.id)},of=p.useCallback(()=>j(new Set(V.map(e=>e.id))),[V]),Y=V.length>0&&V.every(e=>A.has(e.id)),sf=p.useCallback(async e=>{if(e.length!==0){C(!0),S(null);try{let t=z.filter(t=>e.includes(t.id)).map(e=>e.originalPath),n=await nr(e),r=(n.restoredTo??[]).filter(e=>!t.some(t=>at(t,e)));r.length>0&&S(_(`restored_to_a_different_location`,{paths:r.join(`
`)})),!n.ok&&!n.cancelled&&await ur(d(_,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:n.done,total:e.length})),j(new Set),n.ok?b(t=>t.filter(t=>!e.includes(t.id))):!n.cancelled&&w!==`current`&&(b([]),x(!1)),await L()}finally{C(!1)}}},[z,L,_,w]),cf=p.useCallback(async()=>{await sf(q.map(e=>e.id))},[q,sf]),lf=p.useCallback(async()=>{let e=J.map(e=>e.id);if(P(null),e.length!==0){k.current=`delete`,O(`delete`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{let t=await ii(e);!t.ok&&!t.cancelled&&await ur(d(_,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),t.ok?b(t=>t.filter(t=>!e.includes(t.id))):!t.cancelled&&w!==`current`&&(b([]),x(!1)),await L()}catch(e){await ur(et(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},[J,L,_,w]),uf=async()=>{P(null);let e=nf.map(e=>e.id);if(e.length!==0){k.current=`empty`,O(`empty`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{if(w===`all`){let t=await ia(!1,e),n=t.remaining??[];if(t.cancelled)S(_(`cancelled`));else if(t.ok)b([]),x(!1),S(null);else{let e=new Set(n.map(e=>e.id));b(t=>t.filter(t=>e.has(t.id))),x(t=>t&&ol.some(t=>e.has(t.id))),S(n.length>0?`${_(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:_(`some_items_could_not_be_deleted`))}}else{let e=await ia(),t=e.remaining??[];!e.ok&&e.failed&&await ur(d(_,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),t.length>0?S(`${_(`some_items_could_not_be_deleted`)}
${t.map(e=>e.originalPath||e.id).join(`
`)}`):e.ok&&S(null)}j(new Set),await L()}catch(e){await ur(et(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},df=async()=>{if(!v||w===`current`)return;let e=w;C(!0),S(null);try{let t=await ti(e===`all`?`all`:`orphans`);if(F.current!==e)return;if(t.cancelled){S(_(`elevation_was_declined_protected_items_were_not_read`));return}if(t.failed){S(_(`the_elevated_helper_could_not_produce_a_report_try_again`));return}b(t.entries),x(!0)}finally{C(!1)}},ep=async()=>{if(P(null),!v)return;let e=rf.map(e=>e.id);if(e.length!==0){k.current=`purge`,O(`purge`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{let t=await ir(e),n=t.remaining??[];if(t.cancelled)S(_(`cancelled`));else if(t.ok)b([]),x(!1),S(null);else{let e=new Set(n.map(e=>e.id));b(t=>t.filter(t=>e.has(t.id))),x(t=>t&&ol.some(t=>e.has(t.id))),S(n.length>0?`${_(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:_(`some_items_could_not_be_deleted`))}j(new Set),await L()}catch(e){S(et(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},tp=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));re(t>0?e.originalPath.slice(0,t):e.originalPath)},np=e=>{lr(e.originalPath)},rp=(e,t)=>{e.preventDefault(),t&&!A.has(t.id)&&j(new Set([t.id])),lu({x:e.clientX,y:e.clientY})};p.useEffect(()=>(ra(`recycle`,A.size>0?(e,t)=>lu({x:e,y:t}):null),()=>ra(`recycle`,null)),[A]),p.useEffect(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),of()):e.key===`delete`?(e.preventDefault(),J.length>0&&P(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),cf()):e.key===`Escape`&&(j(new Set),lu(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,cf,of]);let ip=[...w===`orphans`?[]:[{label:_(`restore`),icon:m.jsx(la,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void cf()}],{label:_(`delete_permanently`),icon:m.jsx(e,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>P(`delete`)},{label:_(`properties`),icon:m.jsx(rn,{size:14}),disabled:K.length!==1||!v&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(v?cr(e.id):oi([e.contentPath]))}},{label:_(`open_original_location`),icon:m.jsx(ln,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&tp(e)}},{label:_(`copy_original_path`),icon:m.jsx(ct,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&np(e)}},{label:_(`select_all`),separatorBefore:!0,onSelect:of}],X=K.length>0?K[0]:null,ap=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:_(`type`),value:_(so(X))},{label:_(`original_location`),value:X.originalPath||`—`},{label:_(`date_deleted`),value:i(X.deleted),time:X.deleted},{label:_(`size`),value:X.isDirectory?`—`:it(X.size)},...X.ownerName||X.owner?[{label:_(`owner`),value:X.ownerName??X.owner??``}]:[],{label:_(`status`),value:X.isOrphan?_(X.hasContent?`record_missing`:`metadata_only`):X.hasContent?_(`restorable`):_(`other_profile`)}]}:null,op=K.length>1?d(_,K.length,`k_1_item_selected`,`count_items_selected`):void 0,sp=p.useRef(``);p.useEffect(()=>{let e=`${ap?.path??``}|${ap?.modified??0}|${op??``}`;sp.current!==e&&(sp.current=e,er?.(ap,op))},[ap,op,er]);let cp=ll?_(`reading`):d(_,B.length,`k_1_item`,`count_items`)+(A.size>0?` · ${_(`count_selected`,{count:A.size})}`:``);p.useEffect(()=>{to?.(cp)},[cp,to]);let Z=Math.max(da,c+20),lp=!(a?.open&&a.query.trim().length>0)&&B.length>80,up=od===`list`&&lo,Q=p.useMemo(()=>{if(!up)return B.map(e=>({kind:`row`,entry:e}));let e=[];for(let t of ud){e.push({kind:`header`,group:t});for(let n of t.items)e.push({kind:`row`,entry:n})}return e},[up,ud,B]),dp=p.useMemo(()=>{if(!up)return null;let e=Array(Q.length+1);e[0]=0;for(let t=0;t<Q.length;t++)e[t+1]=e[t]+(Q[t].kind===`header`?eo:Z);return e},[up,Q,Z]),em=Math.max(1,Math.ceil(Math.max(ed,Z*8)/Z)),tm,nm,rm;if(up&&dp){rm=dp[Q.length];let e=0,t=Q.length;if(lp){let n=0,r=Q.length;for(;n<r;){let e=Math.floor((n+r)/2);dp[e+1]<=uu?n=e+1:r=e}for(e=Math.max(0,n-4),t=e;t<Q.length&&dp[t]<uu+ed+Z*4;)t++}tm=Q.slice(e,t),nm=dp[e]}else{let e=lp?Math.min(Math.max(0,Math.floor(uu/Z)-4),Math.max(0,B.length-em)):0,t=lp?B.slice(e,Math.min(B.length,e+em+8)):B;rm=B.length*Z,tm=t.map(e=>({kind:`row`,entry:e})),nm=e*Z}let im=E?.id??null,am=t=>{let n=ru.has(t.id),r=n&&im===t.id;return m.jsxs(ls,{$active:r,$busy:n,$checked:A.has(t.id),$columns:ad,$height:Z,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>af(t,e),onContextMenu:e=>rp(e,t),onDoubleClick:()=>{j(new Set([t.id])),ou(t.id),tn?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[m.jsx(en,{$checked:A.has(t.id),onClick:e=>{e.stopPropagation(),H([t.id])},onDoubleClick:e=>e.stopPropagation(),title:A.has(t.id)?_(`deselect`):_(`select`),type:`button`,children:A.has(t.id)&&m.jsx(u,{size:10})}),m.jsxs(ds,{children:[m.jsx(co,{entry:t,size:c}),m.jsx(`span`,{children:t.name}),n&&m.jsx(uo,{active:r}),t.isOrphan&&m.jsx(nn,{tone:`amber`,children:_(t.hasContent?`record_missing`:`metadata_only`)}),w===`all`&&(t.ownerName||t.owner)&&m.jsx(nn,{title:t.owner??void 0,children:t.ownerName??t.owner}),w!==`all`&&t.owner&&m.jsx(nn,{title:t.owner,children:t.ownerName??_(`other_profile`)})]}),o.includes(`original`)&&m.jsx(tc,{children:t.originalPath||`—`}),o.includes(`deleted`)&&m.jsx(nc,{children:i(t.deleted)}),o.includes(`size`)&&m.jsx(rc,{children:t.isDirectory?`—`:it(t.size)}),o.includes(`type`)&&m.jsx(ic,{children:_(so(t))}),m.jsxs(ac,{children:[w!==`orphans`&&!t.isOrphan&&t.hasContent&&(w===`all`||t.removable)&&m.jsx(oc,{onClick:e=>{e.stopPropagation(),sf([t.id])},title:_(`restore_to_its_original_folder`),type:`button`,children:m.jsx(la,{})}),(w===`orphans`?t.isOrphan:!t.isOrphan&&(w===`all`||t.removable))&&m.jsx(oc,{$danger:!0,onClick:e=>{e.stopPropagation(),j(new Set([t.id])),P(`delete`)},title:t.isOrphan&&!t.hasContent?_(`remove_the_leftover_record`):_(`delete_permanently`),type:`button`,children:m.jsx(e,{size:13})})]})]},t.id)},om=e=>{let n=e.items.map(e=>e.id),r=cd(n);return m.jsxs(us,{children:[m.jsx(t,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?_(`select_none`):_(`select_all`),onClick:()=>H(n),title:r.checked?_(`select_none`):_(`select_all`),type:`button`,children:r.checked?m.jsx(u,{size:10}):r.partial?m.jsx(l,{}):null}),_(e.label),m.jsx(un,{children:e.items.length}),m.jsx(ee,{})]},`group:${e.id}`)},sm=e=>{let t=ru.has(e.id);return m.jsx(es,{active:t&&im===e.id,deleting:t,entry:e,gridSize:s,onMenu:t=>rp(t,e),onSelect:t=>af(e,t),onShow:()=>{j(new Set([e.id])),ou(e.id),tn?.()},selected:A.has(e.id)},e.id)},cm=!!(E&&E.filesTotal&&E.filesTotal>0),lm=cm?Math.min(100,(E?.filesDone??0)/(E?.filesTotal??1)*100):E&&E.total>0?Math.min(100,E.done/E.total*100):0,um=!E||!cm&&E.total===0;return m.jsxs(ts,{ref:rd,onContextMenu:e=>rp(e),children:[ri&&ca.createPortal(m.jsxs(m.Fragment,{children:[ec.available&&m.jsx(di,{onClick:e=>ec.open(e.clientX,e.clientY),title:_(`selection_menu`),type:`button`,children:m.jsx(te,{size:16})}),m.jsx(na,{}),m.jsx(ns,{children:m.jsx(lt,{icon:m.jsx(cn,{size:16}),onChange:e=>nu(e===`all`?`all`:e===`orphans`?`orphans`:`current`),options:[{value:`current`,label:_(`recycle_view_current`)},{value:`all`,label:_(`recycle_view_all`)},{value:`orphans`,label:_(`recycle_view_orphans`)}],tooltip:_(w===`current`?`recycle_view_current`:w===`all`?`recycle_view_all`:`recycle_view_orphans`),value:w})}),v&&w!==`current`&&m.jsx(di,{disabled:dl||sl,onClick:()=>void df(),title:_(sl?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:m.jsx(rt,{size:16})}),w!==`orphans`&&m.jsx(di,{disabled:dl||q.length===0,onClick:()=>void cf(),title:_(`restore`),type:`button`,children:m.jsx(la,{height:16,width:16})}),m.jsx(rs,{disabled:dl||J.length===0,onClick:()=>P(`delete`),title:_(`delete`),type:`button`,children:m.jsx(e,{size:16})}),w===`orphans`?v&&m.jsx(rs,{disabled:dl||rf.length===0,onClick:()=>P(`purge`),title:_(`delete_every_orphan`),type:`button`,children:m.jsx(dt,{size:16})}):m.jsx(rs,{disabled:dl||nf.length===0,onClick:()=>P(`empty`),title:_(`empty`),type:`button`,children:m.jsx(dt,{size:16})})]}),ri),iu&&m.jsxs(lc,{children:[m.jsx(on,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),m.jsxs(uc,{children:[m.jsxs(dc,{children:[m.jsx(`span`,{children:_(iu===`purge`?`purging_orphaned_recycle_bin_records`:iu===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),E&&m.jsxs(el,{children:[`${E.done} / ${E.total}`,cm?` · ${E.filesDone??0} / ${E.filesTotal??0}`:``]}),E?.name&&m.jsx(tl,{children:E.name})]}),m.jsx(nl,{children:m.jsx(rl,{$indeterminate:um,$percent:lm})})]})]}),cl&&m.jsx(cc,{children:cl}),eu&&m.jsx(il,{children:eu}),!eu&&m.jsxs(m.Fragment,{children:[m.jsx(sc,{ref:tf,children:od===`grid`?m.jsxs(n,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},children:[B.length>0&&m.jsxs(ce,{children:[m.jsx(t,{$checked:Y,$partial:!Y&&A.size>0,"aria-label":_(Y?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),Y?j(new Set):of()},title:_(Y?`select_none`:`select_all`),type:`button`,children:Y?m.jsx(u,{size:10}):A.size>0?m.jsx(l,{}):null}),m.jsx(`span`,{children:_(Y?`select_none`:`select_all`)}),m.jsx(oa,{descending:M.descending,onChange:e=>$(e),onToggle:()=>$(M.column),options:ua,sort:M.column})]}),!ll&&sd&&m.jsx(il,{children:a?.open&&a.query.trim().length>0?_(`no_matching_items`):_(`the_recycle_bin_is_empty`)}),g?ud.map(e=>{let n=e.items.map(e=>e.id),i=cd(n);return m.jsxs(r,{children:[m.jsxs(tt,{children:[m.jsx(t,{$checked:i.checked,$partial:i.partial,"aria-label":i.checked?_(`select_none`):_(`select_all`),onClick:()=>H(n),title:i.checked?_(`select_none`):_(`select_all`),type:`button`,children:i.checked?m.jsx(u,{size:10}):i.partial?m.jsx(l,{}):null}),_(e.label),m.jsx(un,{children:e.items.length}),m.jsx(ee,{})]}),m.jsx(st,{$size:s,children:e.items.map(sm)})]},e.id)}):B.length>0&&m.jsx(st,{$size:s,children:B.map(sm)})]}):m.jsxs(is,{children:[m.jsxs(as,{$columns:ad,children:[m.jsx(t,{$checked:Y,$partial:!Y&&A.size>0,onClick:()=>Y?j(new Set):of(),title:_(Y?`select_none`:`select_all`),type:`button`,children:Y?m.jsx(u,{size:10}):A.size>0&&m.jsx(l,{})}),m.jsxs(h,{onClick:()=>$(`name`),type:`button`,children:[_(`name`),oo(M,`name`)]}),o.includes(`original`)&&m.jsxs(h,{onClick:()=>$(`original`),type:`button`,children:[_(`original_location`),oo(M,`original`)]}),o.includes(`deleted`)&&m.jsxs(h,{onClick:()=>$(`deleted`),type:`button`,children:[_(`date_deleted`),oo(M,`deleted`)]}),o.includes(`size`)&&m.jsxs(h,{onClick:()=>$(`size`),type:`button`,children:[_(`size`),oo(M,`size`)]}),o.includes(`type`)&&m.jsxs(h,{onClick:()=>$(`type`),type:`button`,children:[_(`type`),oo(M,`type`)]}),m.jsx(`span`,{})]}),m.jsxs(os,{onScroll:e=>du(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&j(new Set)},ref:id,children:[!ll&&sd&&m.jsx(il,{children:a?.open&&a.query.trim().length>0?_(`no_matching_items`):_(`the_recycle_bin_is_empty`)}),lp?m.jsx(ss,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},style:{height:rm},children:m.jsx(cs,{style:{transform:`translateY(${nm}px)`},children:tm.map(e=>e.kind===`header`?om(e.group):am(e.entry))})}):tm.map(e=>e.kind===`header`?om(e.group):am(e.entry))]})]})}),U.mounted&&W.length>0&&m.jsxs(m.Fragment,{children:[m.jsx(oe,{$open:U.expanded,onDoubleClick:I.reset,onPointerDown:I.onPointerDown,onPointerMove:I.onPointerMove,onPointerUp:I.onPointerUp,title:_(`drag_to_resize_double_click_to_reset`)}),m.jsxs(se,{$dragging:I.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":I.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?I.height:0},children:[m.jsxs(ne,{children:[ef.length>0&&m.jsx(t,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?_(`select_none`):_(`select_all`),onClick:e=>{e.stopPropagation(),H(ef)},title:G.checked?_(`select_none`):_(`select_all`),type:`button`,children:G.checked?m.jsx(u,{size:10}):G.partial?m.jsx(l,{}):null}),_(`preview`),m.jsx(le,{children:W.length})]}),m.jsx(n,{children:dd.map(e=>{let n=e.items.map(e=>e.id),i=cd(n);return m.jsxs(r,{children:[m.jsxs(tt,{children:[m.jsx(t,{$checked:i.checked,$partial:i.partial,"aria-label":i.checked?_(`select_none`):_(`select_all`),onClick:()=>H(n),title:i.checked?_(`select_none`):_(`select_all`),type:`button`,children:i.checked?m.jsx(u,{size:10}):i.partial?m.jsx(l,{}):null}),_(e.label),m.jsx(un,{children:e.items.length}),m.jsx(ee,{})]}),m.jsx(st,{$size:s,children:e.items.map(sm)})]},e.id)})})]})]})]}),cu&&m.jsx(li,{items:ip,onClose:()=>lu(null),x:cu.x,y:cu.y}),m.jsx(rr,{confirmLabel:_(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?d(_,nf.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?d(_,rf.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):d(_,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?uf():N===`purge`?ep():lf()},open:N!==null,title:_(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){su(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return sr(`yafm.recycle.sort`,n),n})}}function io(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return so(e)}}function ao(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?no.compare(String(e),String(t)):to.compare(String(e),String(t))}function oo(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function so(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function co({entry:e,size:t=18,near:n=!0}){let r=or(n?e.originalPath:null,e.isDirectory,t>32);return m.jsx(ec,{$size:t,children:r?m.jsx(`img`,{alt:``,height:t,src:r,width:t}):e.isDirectory?m.jsx(ln,{size:t}):m.jsx(tn,{size:t})})}function lo(e){let[t,n]=p.useState(!1);return p.useEffect(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function uo({active:e}){let t=dn();return m.jsxs(ut,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[m.jsx(on,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function es({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:ee,onShow:te,onMenu:ne}){let re=p.useRef(null),ie=lo(re),[ae,oe]=p.useState(!1),s=!e.isDirectory&&e.hasContent&&ie?e.contentPath||e.originalPath:null,se=ri(s,192,e.deleted),c=se!==null&&!ae;return m.jsxs(o,{$busy:r&&!i,$current:i,$dim:!1,$image:c,$selected:n,"data-search-block":`true`,onClick:ee,onContextMenu:ne,onDoubleClick:te,ref:re,title:e.originalPath||e.name,children:[m.jsx(er,{children:c?m.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>oe(!0),src:se}):m.jsx(ue,{children:m.jsx(co,{entry:e,near:ie,size:a(t)})})}),m.jsxs(_,{children:[m.jsx(ot,{children:e.name}),r&&m.jsx(uo,{active:i})]})]})}var ts=f.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ns=f.div`
    display: flex;
    align-items: center;
    height: 100%;
`,rs=f(di)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,is=f.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,as=f.div`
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
`,h=f.button`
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
`,os=f.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,ss=f.div`
    position: relative;
`,cs=f.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,ls=f.div`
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
`,us=f(tt)`
    flex: 0 0 ${eo}px;
    height: ${eo}px;
    box-sizing: border-box;
    margin: 0;
    padding: 0 12px;
`,g=f.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ds=f(g)`
    display: flex;
    align-items: center;
    gap: 9px;
`,_=f(ae)`
    user-select: none;
`,ec=f.span`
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
`,tc=f(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,nc=f(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,rc=f(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,ic=f(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,ac=f.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,oc=f.button`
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
`,sc=f.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,cc=f.p`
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
`,lc=f.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,uc=f.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,dc=f.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,el=f.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,tl=f.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nl=f.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,rl=f.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,il=f.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{ro as RecycleView};