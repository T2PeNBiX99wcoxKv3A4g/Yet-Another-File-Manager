import{A as e,C as t,Mt as n,Nt as r,U as i,V as ee,W as a,_n as o,an as te,at as ne,ln as s,mn as c,on as l,ot as re,pn as u,q as ie,z as ae}from"./panel-CBwC6A6q.js";import{A as oe,B as se,C as ce,D as le,E as ue,Et as de,F as fe,I as d,Jt as pe,L as me,M as he,N as ge,O as f,Ot as _e,P as ve,S as ye,T as be,V as xe,j as Se,k as Ce,nt as we,w as Te,wt as Ee,x as p,y as De,z as Oe,zt as m}from"./scrollbars-D-H5wWkW.js";import{C as ke,M as Ae,O as je,T as Me,a as Ne,b as Pe,g as Fe,o as Ie,rt as Le,st as Re}from"./files-C-YTZMKl.js";import{C as ze,T as h,n as g,r as Be}from"./main-DOpZvkoz.js";import{a as Ve,c as He,i as Ue,l as We,n as Ge,r as Ke,s as qe,t as Je}from"./grouping-BUoF31dU.js";import{a as Ye,l as Xe,r as Ze}from"./storage-rO_BvJNO.js";import{t as Qe}from"./textSearch-BPDB-5Ar.js";var $e=pe(),_=o(c()),v=l(),et=e=>(0,v.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,v.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,v.jsx)(`path`,{d:`M4 4v6h6`})]}),tt=38;function nt({onOpenLocation:i,find:o,columns:c,mode:l,gridSize:u,iconSize:fe,showPreview:d,imageStripHeight:pe,onImageStripHeight:me,onSearchMatches:ve,selectMatchesToken:xe,onShowDetails:Oe,onPreviewChange:Le,platform:Re,toolbarSlot:nt,onStatusChange:at}){let S=te(),_t=Ve(`recycle`),vt=Re===`windows`,[C,Ot]=(0,_.useState)([]),[kt,At]=(0,_.useState)([]),[w,jt]=(0,_.useState)(!1),[Mt,T]=(0,_.useState)(null),[Nt,Pt]=(0,_.useState)(!0),[E,D]=(0,_.useState)(!1),[Ft,It]=(0,_.useState)(null),[O,Lt]=(0,_.useState)(!1),[k,A]=(0,_.useState)(()=>new Set),[Rt,zt]=(0,_.useState)(null),[j,Bt]=(0,_.useState)(()=>{let e=Ze(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[Vt,M]=(0,_.useState)(null),[N,P]=(0,_.useState)(null),[Ht,Ut]=(0,_.useState)(0),[Wt,Gt]=(0,_.useState)(600),F=De(pe,me),Kt=(0,_.useRef)(null),qt=(0,_.useRef)(null),Jt=(0,_.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...c.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...c.includes(`deleted`)?[`150px`]:[],...c.includes(`size`)?[`90px`]:[],...c.includes(`type`)?[`80px`]:[],`58px`].join(` `),[c]),I=(0,_.useCallback)(async()=>{Pt(!0),It(null);try{Ot(await Pe(O))}catch(e){It(Ee(e))}finally{Pt(!1)}},[O]),L=(0,_.useCallback)(async()=>{try{Ot(await Pe(O))}catch{}},[O]);(0,_.useEffect)(()=>{I()},[I]),(0,_.useEffect)(()=>{if(!s.available)return;let e=s.on(e=>{e.type===`recycle.changed`&&L()}),t=()=>void L();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[L]),(0,_.useEffect)(()=>{if(!s.available)return;let e=!0,t;return Me().then(n=>{e&&!n&&(t=window.setInterval(()=>void L(),3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[L]),(0,_.useEffect)(()=>{let e=qt.current;if(!e)return;let t=()=>Gt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,_.useEffect)(()=>{O||(At([]),jt(!1),T(null))},[O]),(0,_.useEffect)(()=>{A(e=>{let t=new Set(C.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[C]);let R=(0,_.useMemo)(()=>{let e=new Set(C.map(e=>e.id));return[...C,...kt.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))].sort((e,t)=>{let n=rt(e,t,j.column);return j.descending?-n:n})},[C,kt,j]),z=(0,_.useMemo)(()=>!o?.open||o.query.trim().length===0?R:R.filter(e=>Xe(e.name,o)||Xe(e.originalPath,o)),[R,o?.open,o?.query,o?.matchCase,o?.regex]),Yt=o?.open&&o.query.trim().length>0?z.length===0:R.length===0,B=(0,_.useCallback)(e=>{A(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),Xt=e=>{let t=e.reduce((e,t)=>e+ +!!k.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},V=(0,_.useMemo)(()=>d?R.filter(e=>!e.isDirectory&&e.hasContent&&We(e.name)):[],[R,d]),Zt=(0,_.useMemo)(()=>Ke(R,Je,e=>e),[R]),Qt=(0,_.useMemo)(()=>Ke(V,Ge,e=>e),[V]),$t=(0,_.useMemo)(()=>V.map(e=>e.id),[V]),H=Xt($t),en=(0,_.useRef)(null);Qe(en,o??null,`[data-search-block]`,ve??(()=>void 0),[R]),(0,_.useEffect)(()=>{A(new Set)},[o?.open,o?.query,o?.matchCase,o?.regex]),(0,_.useEffect)(()=>{xe&&A(new Set(z.map(e=>e.id)))},[xe]);let U=(0,_.useMemo)(()=>R.filter(e=>k.has(e.id)),[R,k]),W=U.filter(e=>e.removable&&!e.isOrphan),G=U.filter(e=>e.removable),tn=(e,t)=>{let n=t.ctrlKey||t.metaKey;A(r=>{if(t.shiftKey&&Rt){let t=R.findIndex(e=>e.id===Rt),i=R.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(R[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),zt(e.id)},K=(0,_.useCallback)(()=>A(new Set(z.map(e=>e.id))),[z]),q=z.length>0&&z.every(e=>k.has(e.id)),J=(0,_.useCallback)(async()=>{let e=W.map(e=>e.id);if(e.length!==0){D(!0);try{let t=await je(e);!t.ok&&!t.cancelled&&await h(m(S,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[I,W,S]),nn=(0,_.useCallback)(async()=>{let e=G.map(e=>e.id);if(P(null),e.length!==0){D(!0);try{let t=await Ne(e);!t.ok&&!t.cancelled&&await h(m(S,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[G,I,S]),rn=async()=>{P(null),D(!0);try{let e=await Ie(O);!e.ok&&e.failed&&await h(m(S,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),A(new Set),await I()}finally{D(!1)}},an=async()=>{D(!0),T(null);try{let e=await Fe();if(e.cancelled){T(`Elevation was declined — nothing was read.`);return}if(e.failed){T(`The elevated helper could not produce a report. Try again.`);return}At(e.entries),jt(!0)}finally{D(!1)}},on=async()=>{D(!0),P(null);try{await ke(),At([]),jt(!1),T(null),await I()}finally{D(!1)}},sn=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));i(t>0?e.originalPath.slice(0,t):e.originalPath)},cn=e=>{He(e.originalPath)},ln=(e,t)=>{e.preventDefault(),t&&!k.has(t.id)&&A(new Set([t.id])),M({x:e.clientX,y:e.clientY})};(0,_.useEffect)(()=>(Ue(`recycle`,k.size>0?(e,t)=>M({x:e,y:t}):null),()=>Ue(`recycle`,null)),[k]),(0,_.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),K()):e.key===`delete`?(e.preventDefault(),G.length>0&&P(`delete`)):e.key===`Enter`&&W.length>0?(e.preventDefault(),J()):e.key===`Escape`&&(A(new Set),M(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[G.length,W.length,J,K]);let un=[{label:S(`restore`),icon:(0,v.jsx)(et,{width:14,height:14}),disabled:W.length===0,onSelect:()=>void J()},{label:S(`delete_permanently`),icon:(0,v.jsx)(n,{size:14}),danger:!0,disabled:G.length===0,onSelect:()=>P(`delete`)},{label:S(`properties`),icon:(0,v.jsx)(ie,{size:14}),disabled:U.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=U;e&&Ae(e.id)}},{label:S(`open_original_location`),icon:(0,v.jsx)(a,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&sn(e)}},{label:S(`copy_original_path`),icon:(0,v.jsx)(e,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&cn(e)}},{label:S(`select_all`),separatorBefore:!0,onSelect:K}],Y=U.length>0?U[0]:null,X=Y?{name:Y.name,path:Y.contentPath||Y.originalPath,isDirectory:Y.isDirectory,size:Y.size,modified:Y.deleted,fields:[{label:S(`type`),value:S(b(Y))},{label:S(`original_location`),value:Y.originalPath||`—`},{label:S(`date_deleted`),value:_e(Y.deleted),time:Y.deleted},{label:S(`size`),value:Y.isDirectory?`—`:de(Y.size)},...Y.owner?[{label:S(`owner`),value:Y.owner}]:[],{label:S(`status`),value:Y.isOrphan?S(Y.hasContent?`record_missing`:`metadata_only`):Y.removable?S(`restorable`):S(`other_profile`)}]}:null,dn=U.length>1?m(S,U.length,`k_1_item_selected`,`count_items_selected`):void 0,fn=(0,_.useRef)(``);(0,_.useEffect)(()=>{let e=`${X?.path??``}|${X?.modified??0}|${dn??``}`;fn.current!==e&&(fn.current=e,Le?.(X,dn))},[X,dn,Le]);let pn=Nt?S(`reading`):m(S,R.length,`k_1_item`,`count_items`)+(k.size>0?` · ${S(`count_selected`,{count:k.size})}`:``);(0,_.useEffect)(()=>{at?.(pn)},[pn,at]);let Z=Math.max(tt,fe+20),mn=!(o?.open&&o.query.trim().length>0)&&R.length>80,hn=Math.max(1,Math.ceil(Math.max(Wt,Z*8)/Z)),Q=mn?Math.min(Math.max(0,Math.floor(Ht/Z)-4),Math.max(0,R.length-hn)):0,gn=mn?R.slice(Q,Math.min(R.length,Q+hn+8)):R,_n=e=>(0,v.jsxs)(ht,{$checked:k.has(e.id),$columns:Jt,$height:Z,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>tn(e,t),onContextMenu:t=>ln(t,e),onDoubleClick:()=>{A(new Set([e.id])),zt(e.id),Oe?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,v.jsx)(Ce,{$checked:k.has(e.id),onClick:t=>{t.stopPropagation(),B([e.id])},onDoubleClick:e=>e.stopPropagation(),title:k.has(e.id)?S(`deselect`):S(`select`),type:`button`,children:k.has(e.id)&&(0,v.jsx)(t,{size:10})}),(0,v.jsxs)(gt,{children:[(0,v.jsx)(it,{entry:e,size:fe}),(0,v.jsx)(`span`,{children:e.name}),e.isOrphan&&(0,v.jsx)(we,{tone:`amber`,children:S(e.hasContent?`record_missing`:`metadata_only`)}),e.owner&&(0,v.jsx)(we,{children:S(`other_profile`)})]}),c.includes(`original`)&&(0,v.jsx)(yt,{children:e.originalPath||`—`}),c.includes(`deleted`)&&(0,v.jsx)(bt,{children:_e(e.deleted)}),c.includes(`size`)&&(0,v.jsx)(xt,{children:e.isDirectory?`—`:de(e.size)}),c.includes(`type`)&&(0,v.jsx)(St,{children:S(b(e))}),(0,v.jsxs)(Ct,{children:[e.removable&&!e.isOrphan&&(0,v.jsx)(wt,{onClick:t=>{t.stopPropagation(),je([e.id]).then(I)},title:S(`restore_to_its_original_folder`),type:`button`,children:(0,v.jsx)(et,{})}),e.removable&&(0,v.jsx)(wt,{$danger:!0,onClick:t=>{t.stopPropagation(),A(new Set([e.id])),P(`delete`)},title:e.isOrphan&&!e.hasContent?S(`remove_the_leftover_record`):S(`delete_permanently`),type:`button`,children:(0,v.jsx)(n,{size:13})})]})]},e.id),vn=e=>(0,v.jsx)(ot,{entry:e,gridSize:u,onMenu:t=>ln(t,e),onSelect:t=>tn(e,t),onShow:()=>{A(new Set([e.id])),zt(e.id),Oe?.()},selected:k.has(e.id)},e.id);return(0,v.jsxs)(st,{ref:Kt,onContextMenu:e=>ln(e),children:[nt&&(0,$e.createPortal)((0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Be,{}),(0,v.jsx)(ct,{$on:O,onClick:()=>Lt(e=>!e),title:S(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,v.jsx)(ee,{size:16})}),O&&vt&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(g,{disabled:E||w,onClick:()=>void an(),title:S(w?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,v.jsx)(ne,{size:16})}),w&&kt.length>0&&(0,v.jsx)(lt,{disabled:E,onClick:()=>P(`purge`),title:S(`delete_every_orphan`),type:`button`,children:(0,v.jsx)(ae,{size:16})})]}),(0,v.jsx)(g,{disabled:E||W.length===0,onClick:()=>void J(),title:S(`restore`),type:`button`,children:(0,v.jsx)(et,{height:16,width:16})}),(0,v.jsx)(lt,{disabled:E||G.length===0,onClick:()=>P(`delete`),title:S(`delete`),type:`button`,children:(0,v.jsx)(n,{size:16})}),(0,v.jsx)(lt,{disabled:E||R.length===0,onClick:()=>P(`empty`),title:S(`empty`),type:`button`,children:(0,v.jsx)(r,{size:16})}),_t.available&&(0,v.jsx)(g,{onClick:e=>_t.open(e.clientX,e.clientY),title:S(`selection_menu`),type:`button`,children:(0,v.jsx)(re,{size:16})})]}),nt),Mt&&(0,v.jsx)(Et,{children:Mt}),Ft&&(0,v.jsx)(Dt,{children:Ft}),!Ft&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Tt,{ref:en,children:l===`grid`?(0,v.jsxs)(ye,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},children:[R.length>0&&(0,v.jsxs)(le,{children:[(0,v.jsx)(f,{$checked:q,$partial:!q&&k.size>0,"aria-label":S(q?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),q?A(new Set):K()},title:S(q?`select_none`:`select_all`),type:`button`,children:q?(0,v.jsx)(t,{size:10}):k.size>0?(0,v.jsx)(p,{}):null}),(0,v.jsx)(`span`,{children:S(q?`select_none`:`select_all`)})]}),!Nt&&Yt&&(0,v.jsx)(Dt,{children:o?.open&&o.query.trim().length>0?S(`no_matching_items`):S(`the_recycle_bin_is_empty`)}),Zt.map(e=>{let n=e.items.map(e=>e.id),r=Xt(n);return(0,v.jsxs)(ue,{children:[(0,v.jsxs)(Te,{children:[(0,v.jsx)(f,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?S(`select_none`):S(`select_all`),onClick:()=>B(n),title:r.checked?S(`select_none`):S(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(t,{size:10}):r.partial?(0,v.jsx)(p,{}):null}),S(e.label),(0,v.jsx)(ce,{children:e.items.length}),(0,v.jsx)(be,{})]}),(0,v.jsx)(se,{$size:u,children:e.items.map(vn)})]},e.id)})]}):(0,v.jsxs)(ut,{children:[(0,v.jsxs)(dt,{$columns:Jt,children:[(0,v.jsx)(f,{$checked:q,$partial:!q&&k.size>0,onClick:()=>q?A(new Set):K(),title:S(q?`select_none`:`select_all`),type:`button`,children:q?(0,v.jsx)(t,{size:10}):k.size>0&&(0,v.jsx)(p,{})}),(0,v.jsxs)(x,{onClick:()=>$(`name`),type:`button`,children:[S(`name`),y(j,`name`)]}),c.includes(`original`)&&(0,v.jsxs)(x,{onClick:()=>$(`original`),type:`button`,children:[S(`original_location`),y(j,`original`)]}),c.includes(`deleted`)&&(0,v.jsxs)(x,{onClick:()=>$(`deleted`),type:`button`,children:[S(`date_deleted`),y(j,`deleted`)]}),c.includes(`size`)&&(0,v.jsxs)(x,{onClick:()=>$(`size`),type:`button`,children:[S(`size`),y(j,`size`)]}),c.includes(`type`)&&(0,v.jsxs)(x,{onClick:()=>$(`type`),type:`button`,children:[S(`type`),y(j,`type`)]}),(0,v.jsx)(`span`,{})]}),(0,v.jsxs)(ft,{onScroll:e=>Ut(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&A(new Set)},ref:qt,children:[!Nt&&Yt&&(0,v.jsx)(Dt,{children:o?.open&&o.query.trim().length>0?S(`no_matching_items`):S(`the_recycle_bin_is_empty`)}),mn?(0,v.jsx)(pt,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},style:{height:R.length*Z},children:(0,v.jsx)(mt,{style:{transform:`translateY(${Q*Z}px)`},children:gn.map(_n)})}):gn.map(_n)]})]})}),d&&l===`list`&&V.length>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(oe,{onDoubleClick:F.reset,onPointerDown:F.onPointerDown,onPointerMove:F.onPointerMove,onPointerUp:F.onPointerUp,title:S(`drag_to_resize_double_click_to_reset`)}),(0,v.jsxs)(Se,{style:{height:F.height},children:[(0,v.jsxs)(ge,{children:[$t.length>0&&(0,v.jsx)(f,{$checked:H.checked,$partial:H.partial,"aria-label":H.checked?S(`select_none`):S(`select_all`),onClick:e=>{e.stopPropagation(),B($t)},title:H.checked?S(`select_none`):S(`select_all`),type:`button`,children:H.checked?(0,v.jsx)(t,{size:10}):H.partial?(0,v.jsx)(p,{}):null}),S(`preview`),(0,v.jsx)(he,{children:V.length})]}),(0,v.jsx)(ye,{children:Qt.map(e=>{let n=e.items.map(e=>e.id),r=Xt(n);return(0,v.jsxs)(ue,{children:[(0,v.jsxs)(Te,{children:[(0,v.jsx)(f,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?S(`select_none`):S(`select_all`),onClick:()=>B(n),title:r.checked?S(`select_none`):S(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(t,{size:10}):r.partial?(0,v.jsx)(p,{}):null}),S(e.label),(0,v.jsx)(ce,{children:e.items.length}),(0,v.jsx)(be,{})]}),(0,v.jsx)(se,{$size:u,children:e.items.map(vn)})]},e.id)})})]})]})]}),Vt&&(0,v.jsx)(qe,{items:un,onClose:()=>M(null),x:Vt.x,y:Vt.y}),(0,v.jsx)(ze,{confirmLabel:S(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?m(S,R.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?S(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):m(S,G.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?rn():N===`purge`?on():nn()},open:N!==null,title:S(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){Bt(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return Ye(`yafm.recycle.sort`,n),n})}}function rt(e,t,n){switch(n){case`name`:return e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`});case`original`:return e.originalPath.localeCompare(t.originalPath,void 0,{numeric:!0,sensitivity:`base`});case`deleted`:return e.deleted-t.deleted;case`size`:return e.size-t.size;case`type`:return b(e).localeCompare(b(t),void 0,{sensitivity:`base`})}}function y(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function b(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function it({entry:e,size:t=18}){let n=Le(e.originalPath,e.isDirectory,t>32);return(0,v.jsx)(vt,{$size:t,children:n?(0,v.jsx)(`img`,{alt:``,height:t,src:n,width:t}):e.isDirectory?(0,v.jsx)(a,{size:t}):(0,v.jsx)(i,{size:t})})}function at(e){let[t,n]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function ot({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:ee}){let a=(0,_.useRef)(null),o=at(a),[te,ne]=(0,_.useState)(!1),s=!e.isDirectory&&e.hasContent&&o?e.contentPath||e.originalPath:null,c=Re(s,192,e.deleted),l=c!==null&&!te;return(0,v.jsxs)(ve,{$busy:!1,$current:!1,$dim:!1,$image:l,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:ee,onDoubleClick:i,ref:a,title:e.originalPath||e.name,children:[(0,v.jsx)(me,{children:l?(0,v.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ne(!0),src:c}):(0,v.jsx)(d,{children:(0,v.jsx)(it,{entry:e,size:xe(t)})})}),(0,v.jsx)(_t,{children:(0,v.jsx)(Oe,{children:e.name})})]})}var st=u.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ct=u(g)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,lt=u(g)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,ut=u.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,dt=u.div`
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
`,x=u.button`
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
`,ft=u.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,pt=u.div`
    position: relative;
`,mt=u.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,ht=u.div`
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
`,S=u.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gt=u(S)`
    display: flex;
    align-items: center;
    gap: 9px;
`,_t=u(fe)`
    user-select: none;
`,vt=u.span`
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
`,yt=u(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,bt=u(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,xt=u(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,St=u(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Ct=u.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,wt=u.button`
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
`,Tt=u.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Et=u.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,Dt=u.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{nt as RecycleView};