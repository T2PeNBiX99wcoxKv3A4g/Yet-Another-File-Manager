import{D as e,G as t,It as n,J as r,Lt as i,P as ee,U as a,Z as te,_n as o,ln as ne,lt as re,pn as s,q as c,un as l,ut as ie,vn as ae,xn as u}from"./panel-AAnf0LTj.js";import{A as oe,B as se,Bt as d,C as ce,D as le,Dt as ue,E as de,F as f,H as fe,I as pe,L as me,M as he,N as ge,O as _e,P as ve,R as ye,S as p,T as be,Tt as xe,V as Se,Yt as Ce,b as we,j as Te,k as m,kt as Ee,rt as De,w as Oe}from"./scrollbars-BSfqfeHm.js";import{A as ke,D as Ae,P as je,S as Me,T as Ne,a as Pe,o as Fe,ot as h,ut as Ie,v as Le}from"./files-BA5w9dDB.js";import{C as Re,T as ze,n as g,r as Be}from"./main-CLwWTO9-.js";import{a as Ve,c as He,i as Ue,l as We,n as Ge,r as Ke,s as qe,t as Je}from"./grouping-GyRZwLOA.js";import{a as Ye,l as Xe,r as Ze}from"./storage-CKM9shyT.js";import{t as Qe}from"./textSearch-DBinxMzq.js";var $e=Ce(),_=u(ae()),v=l(),et=e=>(0,v.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,v.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,v.jsx)(`path`,{d:`M4 4v6h6`})]}),tt=38;function nt({onOpenLocation:o,find:c,columns:l,mode:ae,gridSize:u,iconSize:se,showPreview:f,imageStripHeight:fe,onImageStripHeight:pe,onSearchMatches:me,selectMatchesToken:ye,onShowDetails:Ce,onPreviewChange:h,platform:Ie,toolbarSlot:nt,onStatusChange:x}){let C=ne(),gt=Ve(`recycle`),_t=Ie===`windows`,[w,Dt]=(0,_.useState)([]),[Ot,T]=(0,_.useState)([]),[kt,At]=(0,_.useState)(!1),[jt,E]=(0,_.useState)(null),[Mt,Nt]=(0,_.useState)(!0),[D,O]=(0,_.useState)(!1),[Pt,Ft]=(0,_.useState)(null),[k,It]=(0,_.useState)(!1),[A,j]=(0,_.useState)(()=>new Set),[Lt,Rt]=(0,_.useState)(null),[M,zt]=(0,_.useState)(()=>{let e=Ze(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[Bt,N]=(0,_.useState)(null),[P,F]=(0,_.useState)(null),[Vt,Ht]=(0,_.useState)(0),[Ut,Wt]=(0,_.useState)(600),I=we(fe,pe),Gt=(0,_.useRef)(null),Kt=(0,_.useRef)(null),qt=(0,_.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...l.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...l.includes(`deleted`)?[`150px`]:[],...l.includes(`size`)?[`90px`]:[],...l.includes(`type`)?[`80px`]:[],`58px`].join(` `),[l]),L=(0,_.useCallback)(async()=>{Nt(!0),Ft(null);try{Dt(await Me(k))}catch(e){Ft(xe(e))}finally{Nt(!1)}},[k]),R=(0,_.useCallback)(async()=>{try{Dt(await Me(k))}catch{}},[k]);(0,_.useEffect)(()=>{L()},[L]),(0,_.useEffect)(()=>{if(!s.available)return;let e=s.on(e=>{e.type===`recycle.changed`&&R()}),t=()=>void R();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[R]),(0,_.useEffect)(()=>{if(!s.available)return;let e=!0,t;return Ae().then(n=>{e&&!n&&(t=window.setInterval(()=>void R(),3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[R]),(0,_.useEffect)(()=>{let e=Kt.current;if(!e)return;let t=()=>Wt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,_.useEffect)(()=>{k||(T([]),At(!1),E(null))},[k]),(0,_.useEffect)(()=>{j(e=>{let t=new Set(w.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[w]);let z=(0,_.useMemo)(()=>{let e=new Set(w.map(e=>e.id));return[...w,...Ot.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))].sort((e,t)=>{let n=rt(e,t,M.column);return M.descending?-n:n})},[w,Ot,M]),B=(0,_.useMemo)(()=>!c?.open||c.query.trim().length===0?z:z.filter(e=>Xe(e.name,c)||Xe(e.originalPath,c)),[z,c?.open,c?.query,c?.matchCase,c?.regex]),Jt=c?.open&&c.query.trim().length>0?B.length===0:z.length===0,V=(0,_.useCallback)(e=>{j(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),Yt=e=>{let t=e.reduce((e,t)=>e+ +!!A.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},H=(0,_.useMemo)(()=>f?z.filter(e=>!e.isDirectory&&e.hasContent&&We(e.name)):[],[z,f]),Xt=(0,_.useMemo)(()=>Ke(z,Je,e=>e),[z]),Zt=(0,_.useMemo)(()=>Ke(H,Ge,e=>e),[H]),Qt=(0,_.useMemo)(()=>H.map(e=>e.id),[H]),U=Yt(Qt),$t=(0,_.useRef)(null);Qe($t,c??null,`[data-search-block]`,me??(()=>void 0),[z]),(0,_.useEffect)(()=>{j(new Set)},[c?.open,c?.query,c?.matchCase,c?.regex]),(0,_.useEffect)(()=>{ye&&j(new Set(B.map(e=>e.id)))},[ye]);let W=(0,_.useMemo)(()=>z.filter(e=>A.has(e.id)),[z,A]),G=W.filter(e=>e.removable&&!e.isOrphan),K=W.filter(e=>e.removable),en=(e,t)=>{let n=t.ctrlKey||t.metaKey;j(r=>{if(t.shiftKey&&Lt){let t=z.findIndex(e=>e.id===Lt),i=z.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(z[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),Rt(e.id)},q=(0,_.useCallback)(()=>j(new Set(B.map(e=>e.id))),[B]),J=B.length>0&&B.every(e=>A.has(e.id)),Y=(0,_.useCallback)(async()=>{let e=G.map(e=>e.id);if(e.length!==0){O(!0);try{let t=await ke(e);!t.ok&&!t.cancelled&&await ze(d(C,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),await L()}finally{O(!1)}}},[L,G,C]),tn=(0,_.useCallback)(async()=>{let e=K.map(e=>e.id);if(F(null),e.length!==0){O(!0);try{let t=await Pe(e);!t.ok&&!t.cancelled&&await ze(d(C,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),await L()}finally{O(!1)}}},[K,L,C]),nn=async()=>{F(null),O(!0);try{let e=await Fe(k);!e.ok&&e.failed&&await ze(d(C,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),j(new Set),await L()}finally{O(!1)}},rn=async()=>{O(!0),E(null);try{let e=await Le();if(e.cancelled){E(`Elevation was declined — nothing was read.`);return}if(e.failed){E(`The elevated helper could not produce a report. Try again.`);return}T(e.entries),At(!0)}finally{O(!1)}},an=async()=>{O(!0),F(null);try{await Ne(),T([]),At(!1),E(null),await L()}finally{O(!1)}},on=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));o(t>0?e.originalPath.slice(0,t):e.originalPath)},sn=e=>{He(e.originalPath)},cn=(e,t)=>{e.preventDefault(),t&&!A.has(t.id)&&j(new Set([t.id])),N({x:e.clientX,y:e.clientY})};(0,_.useEffect)(()=>(Ue(`recycle`,A.size>0?(e,t)=>N({x:e,y:t}):null),()=>Ue(`recycle`,null)),[A]),(0,_.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),q()):e.key===`delete`?(e.preventDefault(),K.length>0&&F(`delete`)):e.key===`Enter`&&G.length>0?(e.preventDefault(),Y()):e.key===`Escape`&&(j(new Set),N(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[K.length,G.length,Y,q]);let ln=[{label:C(`restore`),icon:(0,v.jsx)(et,{width:14,height:14}),disabled:G.length===0,onSelect:()=>void Y()},{label:C(`delete_permanently`),icon:(0,v.jsx)(n,{size:14}),danger:!0,disabled:K.length===0,onSelect:()=>F(`delete`)},{label:C(`properties`),icon:(0,v.jsx)(te,{size:14}),disabled:W.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=W;e&&je(e.id)}},{label:C(`open_original_location`),icon:(0,v.jsx)(r,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&on(e)}},{label:C(`copy_original_path`),icon:(0,v.jsx)(ee,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&sn(e)}},{label:C(`select_all`),separatorBefore:!0,onSelect:q}],X=W.length>0?W[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:C(`type`),value:C(b(X))},{label:C(`original_location`),value:X.originalPath||`—`},{label:C(`date_deleted`),value:Ee(X.deleted),time:X.deleted},{label:C(`size`),value:X.isDirectory?`—`:ue(X.size)},...X.owner?[{label:C(`owner`),value:X.owner}]:[],{label:C(`status`),value:X.isOrphan?C(X.hasContent?`record_missing`:`metadata_only`):X.removable?C(`restorable`):C(`other_profile`)}]}:null,un=W.length>1?d(C,W.length,`k_1_item_selected`,`count_items_selected`):void 0,dn=(0,_.useRef)(``);(0,_.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${un??``}`;dn.current!==e&&(dn.current=e,h?.(Z,un))},[Z,un,h]);let fn=Mt?C(`reading`):d(C,z.length,`k_1_item`,`count_items`)+(A.size>0?` · ${C(`count_selected`,{count:A.size})}`:``);(0,_.useEffect)(()=>{x?.(fn)},[fn,x]);let Q=Math.max(tt,se+20),pn=!(c?.open&&c.query.trim().length>0)&&z.length>80,mn=Math.max(1,Math.ceil(Math.max(Ut,Q*8)/Q)),hn=pn?Math.min(Math.max(0,Math.floor(Vt/Q)-4),Math.max(0,z.length-mn)):0,gn=pn?z.slice(hn,Math.min(z.length,hn+mn+8)):z,_n=t=>(0,v.jsxs)(mt,{$checked:A.has(t.id),$columns:qt,$height:Q,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>en(t,e),onContextMenu:e=>cn(e,t),onDoubleClick:()=>{j(new Set([t.id])),Rt(t.id),Ce?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[(0,v.jsx)(oe,{$checked:A.has(t.id),onClick:e=>{e.stopPropagation(),V([t.id])},onDoubleClick:e=>e.stopPropagation(),title:A.has(t.id)?C(`deselect`):C(`select`),type:`button`,children:A.has(t.id)&&(0,v.jsx)(e,{size:10})}),(0,v.jsxs)(ht,{children:[(0,v.jsx)(it,{entry:t,size:se}),(0,v.jsx)(`span`,{children:t.name}),t.isOrphan&&(0,v.jsx)(De,{tone:`amber`,children:C(t.hasContent?`record_missing`:`metadata_only`)}),t.owner&&(0,v.jsx)(De,{children:C(`other_profile`)})]}),l.includes(`original`)&&(0,v.jsx)(vt,{children:t.originalPath||`—`}),l.includes(`deleted`)&&(0,v.jsx)(yt,{children:Ee(t.deleted)}),l.includes(`size`)&&(0,v.jsx)(bt,{children:t.isDirectory?`—`:ue(t.size)}),l.includes(`type`)&&(0,v.jsx)(xt,{children:C(b(t))}),(0,v.jsxs)(St,{children:[t.removable&&!t.isOrphan&&(0,v.jsx)(Ct,{onClick:e=>{e.stopPropagation(),ke([t.id]).then(L)},title:C(`restore_to_its_original_folder`),type:`button`,children:(0,v.jsx)(et,{})}),t.removable&&(0,v.jsx)(Ct,{$danger:!0,onClick:e=>{e.stopPropagation(),j(new Set([t.id])),F(`delete`)},title:t.isOrphan&&!t.hasContent?C(`remove_the_leftover_record`):C(`delete_permanently`),type:`button`,children:(0,v.jsx)(n,{size:13})})]})]},t.id),vn=e=>(0,v.jsx)(at,{entry:e,gridSize:u,onMenu:t=>cn(t,e),onSelect:t=>en(e,t),onShow:()=>{j(new Set([e.id])),Rt(e.id),Ce?.()},selected:A.has(e.id)},e.id);return(0,v.jsxs)(ot,{ref:Gt,onContextMenu:e=>cn(e),children:[nt&&(0,$e.createPortal)((0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Be,{}),(0,v.jsx)(st,{$on:k,onClick:()=>It(e=>!e),title:C(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,v.jsx)(t,{size:16})}),k&&_t&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(g,{disabled:D||kt,onClick:()=>void rn(),title:C(kt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,v.jsx)(re,{size:16})}),kt&&Ot.length>0&&(0,v.jsx)(ct,{disabled:D,onClick:()=>F(`purge`),title:C(`delete_every_orphan`),type:`button`,children:(0,v.jsx)(a,{size:16})})]}),(0,v.jsx)(g,{disabled:D||G.length===0,onClick:()=>void Y(),title:C(`restore`),type:`button`,children:(0,v.jsx)(et,{height:16,width:16})}),(0,v.jsx)(ct,{disabled:D||K.length===0,onClick:()=>F(`delete`),title:C(`delete`),type:`button`,children:(0,v.jsx)(n,{size:16})}),(0,v.jsx)(ct,{disabled:D||z.length===0,onClick:()=>F(`empty`),title:C(`empty`),type:`button`,children:(0,v.jsx)(i,{size:16})}),gt.available&&(0,v.jsx)(g,{onClick:e=>gt.open(e.clientX,e.clientY),title:C(`selection_menu`),type:`button`,children:(0,v.jsx)(ie,{size:16})})]}),nt),jt&&(0,v.jsx)(Tt,{children:jt}),Pt&&(0,v.jsx)(Et,{children:Pt}),!Pt&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(wt,{ref:$t,children:ae===`grid`?(0,v.jsxs)(ce,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},children:[z.length>0&&(0,v.jsxs)(_e,{children:[(0,v.jsx)(m,{$checked:J,$partial:!J&&A.size>0,"aria-label":C(J?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),J?j(new Set):q()},title:C(J?`select_none`:`select_all`),type:`button`,children:J?(0,v.jsx)(e,{size:10}):A.size>0?(0,v.jsx)(p,{}):null}),(0,v.jsx)(`span`,{children:C(J?`select_none`:`select_all`)})]}),!Mt&&Jt&&(0,v.jsx)(Et,{children:c?.open&&c.query.trim().length>0?C(`no_matching_items`):C(`the_recycle_bin_is_empty`)}),Xt.map(t=>{let n=t.items.map(e=>e.id),r=Yt(n);return(0,v.jsxs)(le,{children:[(0,v.jsxs)(be,{children:[(0,v.jsx)(m,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?C(`select_none`):C(`select_all`),onClick:()=>V(n),title:r.checked?C(`select_none`):C(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(e,{size:10}):r.partial?(0,v.jsx)(p,{}):null}),C(t.label),(0,v.jsx)(Oe,{children:t.items.length}),(0,v.jsx)(de,{})]}),(0,v.jsx)(Se,{$size:u,children:t.items.map(vn)})]},t.id)})]}):(0,v.jsxs)(lt,{children:[(0,v.jsxs)(ut,{$columns:qt,children:[(0,v.jsx)(m,{$checked:J,$partial:!J&&A.size>0,onClick:()=>J?j(new Set):q(),title:C(J?`select_none`:`select_all`),type:`button`,children:J?(0,v.jsx)(e,{size:10}):A.size>0&&(0,v.jsx)(p,{})}),(0,v.jsxs)(S,{onClick:()=>$(`name`),type:`button`,children:[C(`name`),y(M,`name`)]}),l.includes(`original`)&&(0,v.jsxs)(S,{onClick:()=>$(`original`),type:`button`,children:[C(`original_location`),y(M,`original`)]}),l.includes(`deleted`)&&(0,v.jsxs)(S,{onClick:()=>$(`deleted`),type:`button`,children:[C(`date_deleted`),y(M,`deleted`)]}),l.includes(`size`)&&(0,v.jsxs)(S,{onClick:()=>$(`size`),type:`button`,children:[C(`size`),y(M,`size`)]}),l.includes(`type`)&&(0,v.jsxs)(S,{onClick:()=>$(`type`),type:`button`,children:[C(`type`),y(M,`type`)]}),(0,v.jsx)(`span`,{})]}),(0,v.jsxs)(dt,{onScroll:e=>Ht(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&j(new Set)},ref:Kt,children:[!Mt&&Jt&&(0,v.jsx)(Et,{children:c?.open&&c.query.trim().length>0?C(`no_matching_items`):C(`the_recycle_bin_is_empty`)}),pn?(0,v.jsx)(ft,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},style:{height:z.length*Q},children:(0,v.jsx)(pt,{style:{transform:`translateY(${hn*Q}px)`},children:gn.map(_n)})}):gn.map(_n)]})]})}),f&&ae===`list`&&H.length>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Te,{onDoubleClick:I.reset,onPointerDown:I.onPointerDown,onPointerMove:I.onPointerMove,onPointerUp:I.onPointerUp,title:C(`drag_to_resize_double_click_to_reset`)}),(0,v.jsxs)(he,{style:{height:I.height},children:[(0,v.jsxs)(ve,{children:[Qt.length>0&&(0,v.jsx)(m,{$checked:U.checked,$partial:U.partial,"aria-label":U.checked?C(`select_none`):C(`select_all`),onClick:e=>{e.stopPropagation(),V(Qt)},title:U.checked?C(`select_none`):C(`select_all`),type:`button`,children:U.checked?(0,v.jsx)(e,{size:10}):U.partial?(0,v.jsx)(p,{}):null}),C(`preview`),(0,v.jsx)(ge,{children:H.length})]}),(0,v.jsx)(ce,{children:Zt.map(t=>{let n=t.items.map(e=>e.id),r=Yt(n);return(0,v.jsxs)(le,{children:[(0,v.jsxs)(be,{children:[(0,v.jsx)(m,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?C(`select_none`):C(`select_all`),onClick:()=>V(n),title:r.checked?C(`select_none`):C(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(e,{size:10}):r.partial?(0,v.jsx)(p,{}):null}),C(t.label),(0,v.jsx)(Oe,{children:t.items.length}),(0,v.jsx)(de,{})]}),(0,v.jsx)(Se,{$size:u,children:t.items.map(vn)})]},t.id)})})]})]})]}),Bt&&(0,v.jsx)(qe,{items:ln,onClose:()=>N(null),x:Bt.x,y:Bt.y}),(0,v.jsx)(Re,{confirmLabel:C(P===`empty`?`empty_the_bin`:P===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:P===`empty`?d(C,z.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):P===`purge`?C(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):d(C,K.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>F(null),onConfirm:()=>{P===`empty`?nn():P===`purge`?an():tn()},open:P!==null,title:C(P===`empty`?`empty_the_recycle_bin`:P===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){zt(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return Ye(`yafm.recycle.sort`,n),n})}}function rt(e,t,n){switch(n){case`name`:return e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`});case`original`:return e.originalPath.localeCompare(t.originalPath,void 0,{numeric:!0,sensitivity:`base`});case`deleted`:return e.deleted-t.deleted;case`size`:return e.size-t.size;case`type`:return b(e).localeCompare(b(t),void 0,{sensitivity:`base`})}}function y(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function b(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function it({entry:e,size:t=18,near:n=!0}){let i=h(n?e.originalPath:null,e.isDirectory,t>32);return(0,v.jsx)(_t,{$size:t,children:i?(0,v.jsx)(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?(0,v.jsx)(r,{size:t}):(0,v.jsx)(c,{size:t})})}function x(e){let[t,n]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function at({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:ee}){let a=(0,_.useRef)(null),te=x(a),[o,ne]=(0,_.useState)(!1),re=!e.isDirectory&&e.hasContent&&te?e.contentPath||e.originalPath:null,s=Ie(re,192,e.deleted),c=s!==null&&!o;return(0,v.jsxs)(f,{$busy:!1,$current:!1,$dim:!1,$image:c,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:ee,onDoubleClick:i,ref:a,title:e.originalPath||e.name,children:[(0,v.jsx)(ye,{children:c?(0,v.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ne(!0),src:s}):(0,v.jsx)(me,{children:(0,v.jsx)(it,{entry:e,near:te,size:fe(t)})})}),(0,v.jsx)(gt,{children:(0,v.jsx)(se,{children:e.name})})]})}var ot=o.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,st=o(g)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,ct=o(g)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,lt=o.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ut=o.div`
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
`,dt=o.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,ft=o.div`
    position: relative;
`,pt=o.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,mt=o.div`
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
`,ht=o(C)`
    display: flex;
    align-items: center;
    gap: 9px;
`,gt=o(pe)`
    user-select: none;
`,_t=o.span`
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
`,vt=o(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,yt=o(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,bt=o(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,xt=o(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,St=o.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Ct=o.button`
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
`,wt=o.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Tt=o.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,Et=o.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{nt as RecycleView};