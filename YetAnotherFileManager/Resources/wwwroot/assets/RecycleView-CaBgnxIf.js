import{D as e,G as t,It as n,J as r,Lt as i,P as ee,U as a,Z as te,_n as o,ln as ne,lt as re,pn as s,q as c,un as l,ut as ie,vn as ae,xn as u}from"./panel-D5xGElg4.js";import{A as d,C as f,D as oe,Dt as se,E as ce,F as le,Ht as p,I as ue,L as m,M as de,N as fe,O as pe,P as me,R as he,T as ge,U as _e,V as ve,W as ye,Zt as be,at as xe,j as Se,jt as Ce,k as we,kt as Te,w as Ee,x as De,z as Oe}from"./scrollbars-B2Js2pWY.js";import{E as ke,F as Ae,O as je,S as Me,a as Ne,dt as Pe,j as Fe,o as Ie,st as Le,v as Re}from"./files-BNjdyJr9.js";import{A as ze,i as h}from"./dialogs-Dg2btBti.js";import{a as Be,c as Ve,i as He,l as Ue,n as We,r as Ge,s as Ke,t as qe}from"./grouping-lVbCb8XG.js";import{a as Je,l as Ye,r as Xe}from"./storage-DQOfUNUN.js";import{t as Ze}from"./textSearch-_1fXWtDW.js";import{C as Qe,n as g,r as $e}from"./main-BWmbtQC-.js";var et=be(),_=u(ae()),v=l(),tt=e=>(0,v.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,v.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,v.jsx)(`path`,{d:`M4 4v6h6`})]}),nt=38,rt=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),it=new Intl.Collator(void 0,{sensitivity:`base`});function y({onOpenLocation:o,find:c,columns:l,mode:ae,gridSize:u,iconSize:ue,showPreview:m,imageStripHeight:he,onImageStripHeight:ve,onSearchMatches:ye,selectMatchesToken:be,onShowDetails:Oe,onPreviewChange:Pe,platform:Le,toolbarSlot:rt,onStatusChange:it}){let y=ne(),lt=Be(`recycle`),C=Le===`windows`,[w,bt]=(0,_.useState)([]),[At,jt]=(0,_.useState)([]),[Mt,Nt]=(0,_.useState)(!1),[Pt,T]=(0,_.useState)(null),[Ft,It]=(0,_.useState)(!0),[E,D]=(0,_.useState)(!1),[Lt,Rt]=(0,_.useState)(null),[O,zt]=(0,_.useState)(!1),[k,A]=(0,_.useState)(()=>new Set),[Bt,Vt]=(0,_.useState)(null),[j,Ht]=(0,_.useState)(()=>{let e=Xe(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[Ut,M]=(0,_.useState)(null),[N,P]=(0,_.useState)(null),[Wt,Gt]=(0,_.useState)(0),[Kt,qt]=(0,_.useState)(600),F=De(he,ve),Jt=(0,_.useRef)(null),Yt=(0,_.useRef)(null),Xt=(0,_.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...l.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...l.includes(`deleted`)?[`150px`]:[],...l.includes(`size`)?[`90px`]:[],...l.includes(`type`)?[`80px`]:[],`58px`].join(` `),[l]),I=(0,_.useCallback)(async()=>{It(!0),Rt(null);try{bt(await Me(O))}catch(e){Rt(se(e))}finally{It(!1)}},[O]),L=(0,_.useCallback)(async()=>{try{bt(await Me(O))}catch{}},[O]);(0,_.useEffect)(()=>{I()},[I]),(0,_.useEffect)(()=>{if(!s.available)return;let e=s.on(e=>{e.type===`recycle.changed`&&L()}),t=()=>void L();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[L]),(0,_.useEffect)(()=>{if(!s.available)return;let e=!0,t;return je().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||L()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[L]),(0,_.useEffect)(()=>{let e=Yt.current;if(!e)return;let t=()=>qt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,_.useEffect)(()=>{O||(jt([]),Nt(!1),T(null))},[O]),(0,_.useEffect)(()=>{A(e=>{let t=new Set(w.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[w]);let R=(0,_.useMemo)(()=>{let e=new Set(w.map(e=>e.id)),t=[...w,...At.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,at(e,j.column));return t.sort((e,t)=>{let r=ot(n.get(e),n.get(t),j.column);return j.descending?-r:r})},[w,At,j]),z=(0,_.useMemo)(()=>!c?.open||c.query.trim().length===0?R:R.filter(e=>Ye(e.name,c)||Ye(e.originalPath,c)),[R,c?.open,c?.query,c?.matchCase,c?.regex]),Zt=c?.open&&c.query.trim().length>0?z.length===0:R.length===0,B=(0,_.useCallback)(e=>{A(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),Qt=e=>{let t=e.reduce((e,t)=>e+ +!!k.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},V=(0,_.useMemo)(()=>m?R.filter(e=>!e.isDirectory&&e.hasContent&&Ue(e.name)):[],[R,m]),$t=(0,_.useMemo)(()=>Ge(R,qe,e=>e),[R]),en=(0,_.useMemo)(()=>Ge(V,We,e=>e),[V]),tn=(0,_.useMemo)(()=>V.map(e=>e.id),[V]),H=Qt(tn),nn=(0,_.useRef)(null);Ze(nn,c??null,`[data-search-block]`,ye??(()=>void 0),[R]),(0,_.useEffect)(()=>{A(new Set)},[c?.open,c?.query,c?.matchCase,c?.regex]),(0,_.useEffect)(()=>{be&&A(new Set(z.map(e=>e.id)))},[be]);let U=(0,_.useMemo)(()=>R.filter(e=>k.has(e.id)),[R,k]),W=U.filter(e=>e.removable&&!e.isOrphan),G=U.filter(e=>e.removable),rn=(e,t)=>{let n=t.ctrlKey||t.metaKey;A(r=>{if(t.shiftKey&&Bt){let t=R.findIndex(e=>e.id===Bt),i=R.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(R[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),Vt(e.id)},K=(0,_.useCallback)(()=>A(new Set(z.map(e=>e.id))),[z]),q=z.length>0&&z.every(e=>k.has(e.id)),J=(0,_.useCallback)(async()=>{let e=W.map(e=>e.id);if(e.length!==0){D(!0);try{let t=await Fe(e);!t.ok&&!t.cancelled&&await h(p(y,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[I,W,y]),an=(0,_.useCallback)(async()=>{let e=G.map(e=>e.id);if(P(null),e.length!==0){D(!0);try{let t=await Ne(e);!t.ok&&!t.cancelled&&await h(p(y,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[G,I,y]),on=async()=>{P(null),D(!0);try{let e=await Ie(O);!e.ok&&e.failed&&await h(p(y,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),A(new Set),await I()}finally{D(!1)}},sn=async()=>{if(C){D(!0),T(null);try{let e=await Re();if(e.cancelled){T(`Elevation was declined — nothing was read.`);return}if(e.failed){T(`The elevated helper could not produce a report. Try again.`);return}jt(e.entries),Nt(!0)}finally{D(!1)}}},cn=async()=>{if(C){D(!0),P(null);try{await ke(),jt([]),Nt(!1),T(null),await I()}finally{D(!1)}}},ln=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));o(t>0?e.originalPath.slice(0,t):e.originalPath)},un=e=>{Ve(e.originalPath)},dn=(e,t)=>{e.preventDefault(),t&&!k.has(t.id)&&A(new Set([t.id])),M({x:e.clientX,y:e.clientY})};(0,_.useEffect)(()=>(He(`recycle`,k.size>0?(e,t)=>M({x:e,y:t}):null),()=>He(`recycle`,null)),[k]),(0,_.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),K()):e.key===`delete`?(e.preventDefault(),G.length>0&&P(`delete`)):e.key===`Enter`&&W.length>0?(e.preventDefault(),J()):e.key===`Escape`&&(A(new Set),M(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[G.length,W.length,J,K]);let fn=[{label:y(`restore`),icon:(0,v.jsx)(tt,{width:14,height:14}),disabled:W.length===0,onSelect:()=>void J()},{label:y(`delete_permanently`),icon:(0,v.jsx)(n,{size:14}),danger:!0,disabled:G.length===0,onSelect:()=>P(`delete`)},{label:y(`properties`),icon:(0,v.jsx)(te,{size:14}),disabled:U.length!==1||!C&&!U[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=U;e&&(C?Ae(e.id):ze([e.contentPath]))}},{label:y(`open_original_location`),icon:(0,v.jsx)(r,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&ln(e)}},{label:y(`copy_original_path`),icon:(0,v.jsx)(ee,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&un(e)}},{label:y(`select_all`),separatorBefore:!0,onSelect:K}],Y=U.length>0?U[0]:null,X=Y?{name:Y.name,path:Y.contentPath||Y.originalPath,isDirectory:Y.isDirectory,size:Y.size,modified:Y.deleted,fields:[{label:y(`type`),value:y(st(Y))},{label:y(`original_location`),value:Y.originalPath||`—`},{label:y(`date_deleted`),value:Ce(Y.deleted),time:Y.deleted},{label:y(`size`),value:Y.isDirectory?`—`:Te(Y.size)},...Y.owner?[{label:y(`owner`),value:Y.owner}]:[],{label:y(`status`),value:Y.isOrphan?y(Y.hasContent?`record_missing`:`metadata_only`):Y.removable?y(`restorable`):y(`other_profile`)}]}:null,pn=U.length>1?p(y,U.length,`k_1_item_selected`,`count_items_selected`):void 0,mn=(0,_.useRef)(``);(0,_.useEffect)(()=>{let e=`${X?.path??``}|${X?.modified??0}|${pn??``}`;mn.current!==e&&(mn.current=e,Pe?.(X,pn))},[X,pn,Pe]);let hn=Ft?y(`reading`):p(y,R.length,`k_1_item`,`count_items`)+(k.size>0?` · ${y(`count_selected`,{count:k.size})}`:``);(0,_.useEffect)(()=>{it?.(hn)},[hn,it]);let Z=Math.max(nt,ue+20),gn=!(c?.open&&c.query.trim().length>0)&&R.length>80,_n=Math.max(1,Math.ceil(Math.max(Kt,Z*8)/Z)),Q=gn?Math.min(Math.max(0,Math.floor(Wt/Z)-4),Math.max(0,R.length-_n)):0,vn=gn?R.slice(Q,Math.min(R.length,Q+_n+8)):R,yn=t=>(0,v.jsxs)(vt,{$checked:k.has(t.id),$columns:Xt,$height:Z,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>rn(t,e),onContextMenu:e=>dn(e,t),onDoubleClick:()=>{A(new Set([t.id])),Vt(t.id),Oe?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[(0,v.jsx)(Se,{$checked:k.has(t.id),onClick:e=>{e.stopPropagation(),B([t.id])},onDoubleClick:e=>e.stopPropagation(),title:k.has(t.id)?y(`deselect`):y(`select`),type:`button`,children:k.has(t.id)&&(0,v.jsx)(e,{size:10})}),(0,v.jsxs)(yt,{children:[(0,v.jsx)(ct,{entry:t,size:ue}),(0,v.jsx)(`span`,{children:t.name}),t.isOrphan&&(0,v.jsx)(xe,{tone:`amber`,children:y(t.hasContent?`record_missing`:`metadata_only`)}),t.owner&&(0,v.jsx)(xe,{children:y(`other_profile`)})]}),l.includes(`original`)&&(0,v.jsx)(xt,{children:t.originalPath||`—`}),l.includes(`deleted`)&&(0,v.jsx)(St,{children:Ce(t.deleted)}),l.includes(`size`)&&(0,v.jsx)(Ct,{children:t.isDirectory?`—`:Te(t.size)}),l.includes(`type`)&&(0,v.jsx)(wt,{children:y(st(t))}),(0,v.jsxs)(Tt,{children:[t.removable&&!t.isOrphan&&(0,v.jsx)(Et,{onClick:e=>{e.stopPropagation(),Fe([t.id]).then(I)},title:y(`restore_to_its_original_folder`),type:`button`,children:(0,v.jsx)(tt,{})}),t.removable&&(0,v.jsx)(Et,{$danger:!0,onClick:e=>{e.stopPropagation(),A(new Set([t.id])),P(`delete`)},title:t.isOrphan&&!t.hasContent?y(`remove_the_leftover_record`):y(`delete_permanently`),type:`button`,children:(0,v.jsx)(n,{size:13})})]})]},t.id),bn=e=>(0,v.jsx)(ut,{entry:e,gridSize:u,onMenu:t=>dn(t,e),onSelect:t=>rn(e,t),onShow:()=>{A(new Set([e.id])),Vt(e.id),Oe?.()},selected:k.has(e.id)},e.id);return(0,v.jsxs)(dt,{ref:Jt,onContextMenu:e=>dn(e),children:[rt&&(0,et.createPortal)((0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)($e,{}),(0,v.jsx)(ft,{$on:O,onClick:()=>zt(e=>!e),title:y(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,v.jsx)(t,{size:16})}),O&&C&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(g,{disabled:E||Mt,onClick:()=>void sn(),title:y(Mt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,v.jsx)(re,{size:16})}),Mt&&At.length>0&&(0,v.jsx)(x,{disabled:E,onClick:()=>P(`purge`),title:y(`delete_every_orphan`),type:`button`,children:(0,v.jsx)(a,{size:16})})]}),(0,v.jsx)(g,{disabled:E||W.length===0,onClick:()=>void J(),title:y(`restore`),type:`button`,children:(0,v.jsx)(tt,{height:16,width:16})}),(0,v.jsx)(x,{disabled:E||G.length===0,onClick:()=>P(`delete`),title:y(`delete`),type:`button`,children:(0,v.jsx)(n,{size:16})}),(0,v.jsx)(x,{disabled:E||R.length===0,onClick:()=>P(`empty`),title:y(`empty`),type:`button`,children:(0,v.jsx)(i,{size:16})}),lt.available&&(0,v.jsx)(g,{onClick:e=>lt.open(e.clientX,e.clientY),title:y(`selection_menu`),type:`button`,children:(0,v.jsx)(ie,{size:16})})]}),rt),Pt&&(0,v.jsx)(Ot,{children:Pt}),Lt&&(0,v.jsx)(kt,{children:Lt}),!Lt&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Dt,{ref:nn,children:ae===`grid`?(0,v.jsxs)(Ee,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},children:[R.length>0&&(0,v.jsxs)(we,{children:[(0,v.jsx)(d,{$checked:q,$partial:!q&&k.size>0,"aria-label":y(q?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),q?A(new Set):K()},title:y(q?`select_none`:`select_all`),type:`button`,children:q?(0,v.jsx)(e,{size:10}):k.size>0?(0,v.jsx)(f,{}):null}),(0,v.jsx)(`span`,{children:y(q?`select_none`:`select_all`)})]}),!Ft&&Zt&&(0,v.jsx)(kt,{children:c?.open&&c.query.trim().length>0?y(`no_matching_items`):y(`the_recycle_bin_is_empty`)}),$t.map(t=>{let n=t.items.map(e=>e.id),r=Qt(n);return(0,v.jsxs)(pe,{children:[(0,v.jsxs)(ce,{children:[(0,v.jsx)(d,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?y(`select_none`):y(`select_all`),onClick:()=>B(n),title:r.checked?y(`select_none`):y(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(e,{size:10}):r.partial?(0,v.jsx)(f,{}):null}),y(t.label),(0,v.jsx)(ge,{children:t.items.length}),(0,v.jsx)(oe,{})]}),(0,v.jsx)(_e,{$size:u,children:t.items.map(bn)})]},t.id)})]}):(0,v.jsxs)(pt,{children:[(0,v.jsxs)(mt,{$columns:Xt,children:[(0,v.jsx)(d,{$checked:q,$partial:!q&&k.size>0,onClick:()=>q?A(new Set):K(),title:y(q?`select_none`:`select_all`),type:`button`,children:q?(0,v.jsx)(e,{size:10}):k.size>0&&(0,v.jsx)(f,{})}),(0,v.jsxs)(S,{onClick:()=>$(`name`),type:`button`,children:[y(`name`),b(j,`name`)]}),l.includes(`original`)&&(0,v.jsxs)(S,{onClick:()=>$(`original`),type:`button`,children:[y(`original_location`),b(j,`original`)]}),l.includes(`deleted`)&&(0,v.jsxs)(S,{onClick:()=>$(`deleted`),type:`button`,children:[y(`date_deleted`),b(j,`deleted`)]}),l.includes(`size`)&&(0,v.jsxs)(S,{onClick:()=>$(`size`),type:`button`,children:[y(`size`),b(j,`size`)]}),l.includes(`type`)&&(0,v.jsxs)(S,{onClick:()=>$(`type`),type:`button`,children:[y(`type`),b(j,`type`)]}),(0,v.jsx)(`span`,{})]}),(0,v.jsxs)(ht,{onScroll:e=>Gt(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&A(new Set)},ref:Yt,children:[!Ft&&Zt&&(0,v.jsx)(kt,{children:c?.open&&c.query.trim().length>0?y(`no_matching_items`):y(`the_recycle_bin_is_empty`)}),gn?(0,v.jsx)(gt,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},style:{height:R.length*Z},children:(0,v.jsx)(_t,{style:{transform:`translateY(${Q*Z}px)`},children:vn.map(yn)})}):vn.map(yn)]})]})}),m&&ae===`list`&&V.length>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(de,{onDoubleClick:F.reset,onPointerDown:F.onPointerDown,onPointerMove:F.onPointerMove,onPointerUp:F.onPointerUp,title:y(`drag_to_resize_double_click_to_reset`)}),(0,v.jsxs)(fe,{style:{height:F.height},children:[(0,v.jsxs)(le,{children:[tn.length>0&&(0,v.jsx)(d,{$checked:H.checked,$partial:H.partial,"aria-label":H.checked?y(`select_none`):y(`select_all`),onClick:e=>{e.stopPropagation(),B(tn)},title:H.checked?y(`select_none`):y(`select_all`),type:`button`,children:H.checked?(0,v.jsx)(e,{size:10}):H.partial?(0,v.jsx)(f,{}):null}),y(`preview`),(0,v.jsx)(me,{children:V.length})]}),(0,v.jsx)(Ee,{children:en.map(t=>{let n=t.items.map(e=>e.id),r=Qt(n);return(0,v.jsxs)(pe,{children:[(0,v.jsxs)(ce,{children:[(0,v.jsx)(d,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?y(`select_none`):y(`select_all`),onClick:()=>B(n),title:r.checked?y(`select_none`):y(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(e,{size:10}):r.partial?(0,v.jsx)(f,{}):null}),y(t.label),(0,v.jsx)(ge,{children:t.items.length}),(0,v.jsx)(oe,{})]}),(0,v.jsx)(_e,{$size:u,children:t.items.map(bn)})]},t.id)})})]})]})]}),Ut&&(0,v.jsx)(Ke,{items:fn,onClose:()=>M(null),x:Ut.x,y:Ut.y}),(0,v.jsx)(Qe,{confirmLabel:y(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?p(y,R.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?y(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):p(y,G.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?on():N===`purge`?cn():an()},open:N!==null,title:y(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){Ht(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return Je(`yafm.recycle.sort`,n),n})}}function at(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return st(e)}}function ot(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?it.compare(String(e),String(t)):rt.compare(String(e),String(t))}function b(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function st(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function ct({entry:e,size:t=18,near:n=!0}){let i=Le(n?e.originalPath:null,e.isDirectory,t>32);return(0,v.jsx)(bt,{$size:t,children:i?(0,v.jsx)(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?(0,v.jsx)(r,{size:t}):(0,v.jsx)(c,{size:t})})}function lt(e){let[t,n]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function ut({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:ee}){let a=(0,_.useRef)(null),te=lt(a),[o,ne]=(0,_.useState)(!1),re=!e.isDirectory&&e.hasContent&&te?e.contentPath||e.originalPath:null,s=Pe(re,192,e.deleted),c=s!==null&&!o;return(0,v.jsxs)(ue,{$busy:!1,$current:!1,$dim:!1,$image:c,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:ee,onDoubleClick:i,ref:a,title:e.originalPath||e.name,children:[(0,v.jsx)(Oe,{children:c?(0,v.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ne(!0),src:s}):(0,v.jsx)(he,{children:(0,v.jsx)(ct,{entry:e,near:te,size:ye(t)})})}),(0,v.jsx)(w,{children:(0,v.jsx)(ve,{children:e.name})})]})}var dt=o.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ft=o(g)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,x=o(g)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,pt=o.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,mt=o.div`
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
`,S=o.button`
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
`,ht=o.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,gt=o.div`
    position: relative;
`,_t=o.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,vt=o.div`
    display: grid;
    grid-template-columns: ${({$columns:e})=>e};
    gap: 14px;
    align-items: center;
    height: ${({$height:e})=>e}px;
    padding: 8px 12px;
    border: 1px solid ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.38)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.1)`:`transparent`};
    font-size: 13px;
    color: var(--text-secondary);
    opacity: ${({$orphan:e})=>e?.72:1};
    cursor: default;
    user-select: none;
    box-sizing: border-box;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
        opacity: 1;
    }

    &:hover button {
        opacity: 1;
    }
`,C=o.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yt=o(C)`
    display: flex;
    align-items: center;
    gap: 9px;
`,w=o(m)`
    user-select: none;
`,bt=o.span`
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
`,xt=o(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,St=o(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Ct=o(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,wt=o(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Tt=o.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Et=o.button`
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
`,Dt=o.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Ot=o.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,kt=o.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{y as RecycleView};