import{D as e,G as t,It as n,J as r,Lt as i,P as a,U as o,Z as ee,_n as s,bn as c,cn as te,fn as l,gn as u,ln as ne,lt as re,q as d,ut as ie}from"./panel-BdA7hLwv.js";import{A as f,C as p,D as ae,Dt as oe,E as se,F as ce,Ht as m,I as le,L as h,M as ue,N as de,O as fe,P as pe,R as me,T as he,U as ge,V as _e,W as ve,Zt as ye,at as be,j as xe,jt as Se,k as Ce,kt as we,w as Te,x as Ee,z as De}from"./scrollbars-JKhAsM6z.js";import{E as Oe,F as ke,O as Ae,S as je,a as Me,dt as Ne,j as Pe,o as Fe,st as Ie,v as Le}from"./files-aw3-tA8Y.js";import{A as Re,i as g}from"./dialogs-yusAbUL1.js";import{a as ze,c as Be,i as Ve,l as He,n as Ue,r as We,s as Ge,t as Ke}from"./grouping-D4BK_zYi.js";import{a as qe,l as Je,r as Ye}from"./storage-BjM9bpSD.js";import{t as Xe}from"./textSearch-DRrkhTD1.js";import{C as Ze,n as _,r as Qe}from"./main-B9ouAcPn.js";var $e=ye(),v=c(s()),y=ne(),et=e=>(0,y.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,y.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,y.jsx)(`path`,{d:`M4 4v6h6`})]}),tt=38,nt=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),rt=new Intl.Collator(void 0,{sensitivity:`base`});function b({onOpenLocation:s,find:c,columns:u,mode:ne,gridSize:d,iconSize:le,showPreview:h,imageStripHeight:me,onImageStripHeight:_e,onSearchMatches:ve,selectMatchesToken:ye,onShowDetails:De,onPreviewChange:Ne,platform:Ie,toolbarSlot:nt,onStatusChange:rt}){let b=te(),ct=ze(`recycle`),C=Ie===`windows`,[w,bt]=(0,v.useState)([]),[At,jt]=(0,v.useState)([]),[Mt,Nt]=(0,v.useState)(!1),[Pt,T]=(0,v.useState)(null),[Ft,It]=(0,v.useState)(!0),[E,D]=(0,v.useState)(!1),[Lt,Rt]=(0,v.useState)(null),[O,zt]=(0,v.useState)(!1),[k,A]=(0,v.useState)(()=>new Set),[Bt,Vt]=(0,v.useState)(null),[j,Ht]=(0,v.useState)(()=>{let e=Ye(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[Ut,M]=(0,v.useState)(null),[N,P]=(0,v.useState)(null),[Wt,Gt]=(0,v.useState)(0),[Kt,qt]=(0,v.useState)(600),F=Ee(me,_e),Jt=(0,v.useRef)(null),Yt=(0,v.useRef)(null),Xt=(0,v.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...u.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...u.includes(`deleted`)?[`150px`]:[],...u.includes(`size`)?[`90px`]:[],...u.includes(`type`)?[`80px`]:[],`58px`].join(` `),[u]),I=(0,v.useCallback)(async()=>{It(!0),Rt(null);try{bt(await je(O))}catch(e){Rt(oe(e))}finally{It(!1)}},[O]),L=(0,v.useCallback)(async()=>{try{bt(await je(O))}catch{}},[O]);(0,v.useEffect)(()=>{I()},[I]),(0,v.useEffect)(()=>{if(!l.available)return;let e=l.on(e=>{e.type===`recycle.changed`&&L()}),t=()=>void L();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[L]),(0,v.useEffect)(()=>{if(!l.available)return;let e=!0,t;return Ae().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||L()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[L]),(0,v.useEffect)(()=>{let e=Yt.current;if(!e)return;let t=()=>qt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,v.useEffect)(()=>{O||(jt([]),Nt(!1),T(null))},[O]),(0,v.useEffect)(()=>{A(e=>{let t=new Set(w.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[w]);let R=(0,v.useMemo)(()=>{let e=new Set(w.map(e=>e.id)),t=[...w,...At.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,it(e,j.column));return t.sort((e,t)=>{let r=at(n.get(e),n.get(t),j.column);return j.descending?-r:r})},[w,At,j]),z=(0,v.useMemo)(()=>!c?.open||c.query.trim().length===0?R:R.filter(e=>Je(e.name,c)||Je(e.originalPath,c)),[R,c?.open,c?.query,c?.matchCase,c?.regex]),Zt=c?.open&&c.query.trim().length>0?z.length===0:R.length===0,B=(0,v.useCallback)(e=>{A(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),Qt=e=>{let t=e.reduce((e,t)=>e+ +!!k.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},V=(0,v.useMemo)(()=>h?R.filter(e=>!e.isDirectory&&e.hasContent&&He(e.name)):[],[R,h]),$t=(0,v.useMemo)(()=>We(R,Ke,e=>e),[R]),en=(0,v.useMemo)(()=>We(V,Ue,e=>e),[V]),tn=(0,v.useMemo)(()=>V.map(e=>e.id),[V]),H=Qt(tn),nn=(0,v.useRef)(null);Xe(nn,c??null,`[data-search-block]`,ve??(()=>void 0),[R]),(0,v.useEffect)(()=>{A(new Set)},[c?.open,c?.query,c?.matchCase,c?.regex]),(0,v.useEffect)(()=>{ye&&A(new Set(z.map(e=>e.id)))},[ye]);let U=(0,v.useMemo)(()=>R.filter(e=>k.has(e.id)),[R,k]),W=U.filter(e=>e.removable&&!e.isOrphan),G=U.filter(e=>e.removable),rn=(e,t)=>{let n=t.ctrlKey||t.metaKey;A(r=>{if(t.shiftKey&&Bt){let t=R.findIndex(e=>e.id===Bt),i=R.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),o=Math.max(t,i);for(let t=a;t<=o;t++)e.add(R[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),Vt(e.id)},K=(0,v.useCallback)(()=>A(new Set(z.map(e=>e.id))),[z]),q=z.length>0&&z.every(e=>k.has(e.id)),J=(0,v.useCallback)(async()=>{let e=W.map(e=>e.id);if(e.length!==0){D(!0);try{let t=await Pe(e);!t.ok&&!t.cancelled&&await g(m(b,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[I,W,b]),an=(0,v.useCallback)(async()=>{let e=G.map(e=>e.id);if(P(null),e.length!==0){D(!0);try{let t=await Me(e);!t.ok&&!t.cancelled&&await g(m(b,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[G,I,b]),on=async()=>{P(null),D(!0);try{let e=await Fe(O);!e.ok&&e.failed&&await g(m(b,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),A(new Set),await I()}finally{D(!1)}},sn=async()=>{if(C){D(!0),T(null);try{let e=await Le();if(e.cancelled){T(`Elevation was declined — nothing was read.`);return}if(e.failed){T(`The elevated helper could not produce a report. Try again.`);return}jt(e.entries),Nt(!0)}finally{D(!1)}}},cn=async()=>{if(C){D(!0),P(null);try{await Oe(),jt([]),Nt(!1),T(null),await I()}finally{D(!1)}}},ln=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));s(t>0?e.originalPath.slice(0,t):e.originalPath)},un=e=>{Be(e.originalPath)},dn=(e,t)=>{e.preventDefault(),t&&!k.has(t.id)&&A(new Set([t.id])),M({x:e.clientX,y:e.clientY})};(0,v.useEffect)(()=>(Ve(`recycle`,k.size>0?(e,t)=>M({x:e,y:t}):null),()=>Ve(`recycle`,null)),[k]),(0,v.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),K()):e.key===`delete`?(e.preventDefault(),G.length>0&&P(`delete`)):e.key===`Enter`&&W.length>0?(e.preventDefault(),J()):e.key===`Escape`&&(A(new Set),M(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[G.length,W.length,J,K]);let fn=[{label:b(`restore`),icon:(0,y.jsx)(et,{width:14,height:14}),disabled:W.length===0,onSelect:()=>void J()},{label:b(`delete_permanently`),icon:(0,y.jsx)(n,{size:14}),danger:!0,disabled:G.length===0,onSelect:()=>P(`delete`)},{label:b(`properties`),icon:(0,y.jsx)(ee,{size:14}),disabled:U.length!==1||!C&&!U[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=U;e&&(C?ke(e.id):Re([e.contentPath]))}},{label:b(`open_original_location`),icon:(0,y.jsx)(r,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&ln(e)}},{label:b(`copy_original_path`),icon:(0,y.jsx)(a,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&un(e)}},{label:b(`select_all`),separatorBefore:!0,onSelect:K}],Y=U.length>0?U[0]:null,X=Y?{name:Y.name,path:Y.contentPath||Y.originalPath,isDirectory:Y.isDirectory,size:Y.size,modified:Y.deleted,fields:[{label:b(`type`),value:b(ot(Y))},{label:b(`original_location`),value:Y.originalPath||`—`},{label:b(`date_deleted`),value:Se(Y.deleted),time:Y.deleted},{label:b(`size`),value:Y.isDirectory?`—`:we(Y.size)},...Y.owner?[{label:b(`owner`),value:Y.owner}]:[],{label:b(`status`),value:Y.isOrphan?b(Y.hasContent?`record_missing`:`metadata_only`):Y.removable?b(`restorable`):b(`other_profile`)}]}:null,pn=U.length>1?m(b,U.length,`k_1_item_selected`,`count_items_selected`):void 0,mn=(0,v.useRef)(``);(0,v.useEffect)(()=>{let e=`${X?.path??``}|${X?.modified??0}|${pn??``}`;mn.current!==e&&(mn.current=e,Ne?.(X,pn))},[X,pn,Ne]);let hn=Ft?b(`reading`):m(b,R.length,`k_1_item`,`count_items`)+(k.size>0?` · ${b(`count_selected`,{count:k.size})}`:``);(0,v.useEffect)(()=>{rt?.(hn)},[hn,rt]);let Z=Math.max(tt,le+20),gn=!(c?.open&&c.query.trim().length>0)&&R.length>80,_n=Math.max(1,Math.ceil(Math.max(Kt,Z*8)/Z)),Q=gn?Math.min(Math.max(0,Math.floor(Wt/Z)-4),Math.max(0,R.length-_n)):0,vn=gn?R.slice(Q,Math.min(R.length,Q+_n+8)):R,yn=t=>(0,y.jsxs)(vt,{$checked:k.has(t.id),$columns:Xt,$height:Z,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>rn(t,e),onContextMenu:e=>dn(e,t),onDoubleClick:()=>{A(new Set([t.id])),Vt(t.id),De?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[(0,y.jsx)(xe,{$checked:k.has(t.id),onClick:e=>{e.stopPropagation(),B([t.id])},onDoubleClick:e=>e.stopPropagation(),title:k.has(t.id)?b(`deselect`):b(`select`),type:`button`,children:k.has(t.id)&&(0,y.jsx)(e,{size:10})}),(0,y.jsxs)(yt,{children:[(0,y.jsx)(st,{entry:t,size:le}),(0,y.jsx)(`span`,{children:t.name}),t.isOrphan&&(0,y.jsx)(be,{tone:`amber`,children:b(t.hasContent?`record_missing`:`metadata_only`)}),t.owner&&(0,y.jsx)(be,{children:b(`other_profile`)})]}),u.includes(`original`)&&(0,y.jsx)(xt,{children:t.originalPath||`—`}),u.includes(`deleted`)&&(0,y.jsx)(St,{children:Se(t.deleted)}),u.includes(`size`)&&(0,y.jsx)(Ct,{children:t.isDirectory?`—`:we(t.size)}),u.includes(`type`)&&(0,y.jsx)(wt,{children:b(ot(t))}),(0,y.jsxs)(Tt,{children:[t.removable&&!t.isOrphan&&(0,y.jsx)(Et,{onClick:e=>{e.stopPropagation(),Pe([t.id]).then(I)},title:b(`restore_to_its_original_folder`),type:`button`,children:(0,y.jsx)(et,{})}),t.removable&&(0,y.jsx)(Et,{$danger:!0,onClick:e=>{e.stopPropagation(),A(new Set([t.id])),P(`delete`)},title:t.isOrphan&&!t.hasContent?b(`remove_the_leftover_record`):b(`delete_permanently`),type:`button`,children:(0,y.jsx)(n,{size:13})})]})]},t.id),bn=e=>(0,y.jsx)(lt,{entry:e,gridSize:d,onMenu:t=>dn(t,e),onSelect:t=>rn(e,t),onShow:()=>{A(new Set([e.id])),Vt(e.id),De?.()},selected:k.has(e.id)},e.id);return(0,y.jsxs)(ut,{ref:Jt,onContextMenu:e=>dn(e),children:[nt&&(0,$e.createPortal)((0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(Qe,{}),(0,y.jsx)(dt,{$on:O,onClick:()=>zt(e=>!e),title:b(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,y.jsx)(t,{size:16})}),O&&C&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(_,{disabled:E||Mt,onClick:()=>void sn(),title:b(Mt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,y.jsx)(re,{size:16})}),Mt&&At.length>0&&(0,y.jsx)(ft,{disabled:E,onClick:()=>P(`purge`),title:b(`delete_every_orphan`),type:`button`,children:(0,y.jsx)(o,{size:16})})]}),(0,y.jsx)(_,{disabled:E||W.length===0,onClick:()=>void J(),title:b(`restore`),type:`button`,children:(0,y.jsx)(et,{height:16,width:16})}),(0,y.jsx)(ft,{disabled:E||G.length===0,onClick:()=>P(`delete`),title:b(`delete`),type:`button`,children:(0,y.jsx)(n,{size:16})}),(0,y.jsx)(ft,{disabled:E||R.length===0,onClick:()=>P(`empty`),title:b(`empty`),type:`button`,children:(0,y.jsx)(i,{size:16})}),ct.available&&(0,y.jsx)(_,{onClick:e=>ct.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,y.jsx)(ie,{size:16})})]}),nt),Pt&&(0,y.jsx)(Ot,{children:Pt}),Lt&&(0,y.jsx)(kt,{children:Lt}),!Lt&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(Dt,{ref:nn,children:ne===`grid`?(0,y.jsxs)(Te,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},children:[R.length>0&&(0,y.jsxs)(Ce,{children:[(0,y.jsx)(f,{$checked:q,$partial:!q&&k.size>0,"aria-label":b(q?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),q?A(new Set):K()},title:b(q?`select_none`:`select_all`),type:`button`,children:q?(0,y.jsx)(e,{size:10}):k.size>0?(0,y.jsx)(p,{}):null}),(0,y.jsx)(`span`,{children:b(q?`select_none`:`select_all`)})]}),!Ft&&Zt&&(0,y.jsx)(kt,{children:c?.open&&c.query.trim().length>0?b(`no_matching_items`):b(`the_recycle_bin_is_empty`)}),$t.map(t=>{let n=t.items.map(e=>e.id),r=Qt(n);return(0,y.jsxs)(fe,{children:[(0,y.jsxs)(se,{children:[(0,y.jsx)(f,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?b(`select_none`):b(`select_all`),onClick:()=>B(n),title:r.checked?b(`select_none`):b(`select_all`),type:`button`,children:r.checked?(0,y.jsx)(e,{size:10}):r.partial?(0,y.jsx)(p,{}):null}),b(t.label),(0,y.jsx)(he,{children:t.items.length}),(0,y.jsx)(ae,{})]}),(0,y.jsx)(ge,{$size:d,children:t.items.map(bn)})]},t.id)})]}):(0,y.jsxs)(pt,{children:[(0,y.jsxs)(mt,{$columns:Xt,children:[(0,y.jsx)(f,{$checked:q,$partial:!q&&k.size>0,onClick:()=>q?A(new Set):K(),title:b(q?`select_none`:`select_all`),type:`button`,children:q?(0,y.jsx)(e,{size:10}):k.size>0&&(0,y.jsx)(p,{})}),(0,y.jsxs)(S,{onClick:()=>$(`name`),type:`button`,children:[b(`name`),x(j,`name`)]}),u.includes(`original`)&&(0,y.jsxs)(S,{onClick:()=>$(`original`),type:`button`,children:[b(`original_location`),x(j,`original`)]}),u.includes(`deleted`)&&(0,y.jsxs)(S,{onClick:()=>$(`deleted`),type:`button`,children:[b(`date_deleted`),x(j,`deleted`)]}),u.includes(`size`)&&(0,y.jsxs)(S,{onClick:()=>$(`size`),type:`button`,children:[b(`size`),x(j,`size`)]}),u.includes(`type`)&&(0,y.jsxs)(S,{onClick:()=>$(`type`),type:`button`,children:[b(`type`),x(j,`type`)]}),(0,y.jsx)(`span`,{})]}),(0,y.jsxs)(ht,{onScroll:e=>Gt(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&A(new Set)},ref:Yt,children:[!Ft&&Zt&&(0,y.jsx)(kt,{children:c?.open&&c.query.trim().length>0?b(`no_matching_items`):b(`the_recycle_bin_is_empty`)}),gn?(0,y.jsx)(gt,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},style:{height:R.length*Z},children:(0,y.jsx)(_t,{style:{transform:`translateY(${Q*Z}px)`},children:vn.map(yn)})}):vn.map(yn)]})]})}),h&&ne===`list`&&V.length>0&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(ue,{onDoubleClick:F.reset,onPointerDown:F.onPointerDown,onPointerMove:F.onPointerMove,onPointerUp:F.onPointerUp,title:b(`drag_to_resize_double_click_to_reset`)}),(0,y.jsxs)(de,{style:{height:F.height},children:[(0,y.jsxs)(ce,{children:[tn.length>0&&(0,y.jsx)(f,{$checked:H.checked,$partial:H.partial,"aria-label":H.checked?b(`select_none`):b(`select_all`),onClick:e=>{e.stopPropagation(),B(tn)},title:H.checked?b(`select_none`):b(`select_all`),type:`button`,children:H.checked?(0,y.jsx)(e,{size:10}):H.partial?(0,y.jsx)(p,{}):null}),b(`preview`),(0,y.jsx)(pe,{children:V.length})]}),(0,y.jsx)(Te,{children:en.map(t=>{let n=t.items.map(e=>e.id),r=Qt(n);return(0,y.jsxs)(fe,{children:[(0,y.jsxs)(se,{children:[(0,y.jsx)(f,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?b(`select_none`):b(`select_all`),onClick:()=>B(n),title:r.checked?b(`select_none`):b(`select_all`),type:`button`,children:r.checked?(0,y.jsx)(e,{size:10}):r.partial?(0,y.jsx)(p,{}):null}),b(t.label),(0,y.jsx)(he,{children:t.items.length}),(0,y.jsx)(ae,{})]}),(0,y.jsx)(ge,{$size:d,children:t.items.map(bn)})]},t.id)})})]})]})]}),Ut&&(0,y.jsx)(Ge,{items:fn,onClose:()=>M(null),x:Ut.x,y:Ut.y}),(0,y.jsx)(Ze,{confirmLabel:b(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?m(b,R.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?b(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):m(b,G.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?on():N===`purge`?cn():an()},open:N!==null,title:b(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){Ht(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return qe(`yafm.recycle.sort`,n),n})}}function it(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return ot(e)}}function at(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?rt.compare(String(e),String(t)):nt.compare(String(e),String(t))}function x(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function ot(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function st({entry:e,size:t=18,near:n=!0}){let i=Ie(n?e.originalPath:null,e.isDirectory,t>32);return(0,y.jsx)(bt,{$size:t,children:i?(0,y.jsx)(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?(0,y.jsx)(r,{size:t}):(0,y.jsx)(d,{size:t})})}function ct(e){let[t,n]=(0,v.useState)(!1);return(0,v.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function lt({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:a}){let o=(0,v.useRef)(null),ee=ct(o),[s,c]=(0,v.useState)(!1),te=!e.isDirectory&&e.hasContent&&ee?e.contentPath||e.originalPath:null,l=Ne(te,192,e.deleted),u=l!==null&&!s;return(0,y.jsxs)(le,{$busy:!1,$current:!1,$dim:!1,$image:u,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:a,onDoubleClick:i,ref:o,title:e.originalPath||e.name,children:[(0,y.jsx)(De,{children:u?(0,y.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>c(!0),src:l}):(0,y.jsx)(me,{children:(0,y.jsx)(st,{entry:e,near:ee,size:ve(t)})})}),(0,y.jsx)(w,{children:(0,y.jsx)(_e,{children:e.name})})]})}var ut=u.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,dt=u(_)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,ft=u(_)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,pt=u.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,mt=u.div`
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
`,S=u.button`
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
`,ht=u.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,gt=u.div`
    position: relative;
`,_t=u.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,vt=u.div`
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
`,C=u.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yt=u(C)`
    display: flex;
    align-items: center;
    gap: 9px;
`,w=u(h)`
    user-select: none;
`,bt=u.span`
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
`,xt=u(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,St=u(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Ct=u(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,wt=u(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Tt=u.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Et=u.button`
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
`,Dt=u.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Ot=u.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,kt=u.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{b as RecycleView};