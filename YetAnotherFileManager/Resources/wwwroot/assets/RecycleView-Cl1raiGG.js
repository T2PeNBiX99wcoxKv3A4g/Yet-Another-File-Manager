import{A as e,C as t,E as n,P as r,S as i,j as a}from"./dist-CYaT4qoF.js";import{L as o,O as s,g as c,m as ee,v as te}from"./theme-CNMNQP2Z.js";import{D as ne,I as l,M as re,b as ie,dt as ae,i as oe,k as se,l as ce,st as u,u as le,w as ue}from"./dialogs-CKZo4q-c.js";import{A as de,C as fe,D as pe,E as me,G as he,J as ge,O as _e,R as ve,S as ye,U as be,V as xe,_ as Se,a as Ce,b as we,c as d,d as Te,f as Ee,g as De,h as f,i as Oe,k as ke,l as Ae,m as je,n as Me,o as Ne,p as Pe,r as Fe,u as Ie,v as Le,w as p,x as m,y as Re}from"./dragResize-TosuRhCY.js";import{t as ze}from"./textSearch-C0HsLUG_.js";import{P as Be,n as h,ot as Ve,r as He}from"./main-wTRmSjdK.js";import{A as Ue,C as g,Mt as _,Nt as We,U as Ge,V as Ke,W as qe,at as Je,ot as Ye,q as Xe,z as Ze}from"./panel-B7GEJYAG.js";var Qe=o(),v=r(a()),y=t(),$e=e=>(0,y.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,y.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,y.jsx)(`path`,{d:`M4 4v6h6`})]}),et=38;function tt({onOpenLocation:e,find:t,columns:r,mode:a,gridSize:o,iconSize:ae,showPreview:u,imageStripHeight:fe,onImageStripHeight:me,onSearchMatches:_e,selectMatchesToken:ye,onShowDetails:p,onPreviewChange:m,platform:Ge,toolbarSlot:tt,onStatusChange:it}){let C=i(),gt=Ne(`recycle`),_t=Ge===`windows`,[w,Dt]=(0,v.useState)([]),[Ot,kt]=(0,v.useState)([]),[At,jt]=(0,v.useState)(!1),[Mt,T]=(0,v.useState)(null),[Nt,Pt]=(0,v.useState)(!0),[E,D]=(0,v.useState)(!1),[Ft,It]=(0,v.useState)(null),[O,Lt]=(0,v.useState)(!1),[k,A]=(0,v.useState)(()=>new Set),[Rt,zt]=(0,v.useState)(null),[j,Bt]=(0,v.useState)(()=>{let e=xe(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[Vt,M]=(0,v.useState)(null),[N,P]=(0,v.useState)(null),[Ht,Ut]=(0,v.useState)(0),[Wt,Gt]=(0,v.useState)(600),F=Be(fe,me),Kt=(0,v.useRef)(null),qt=(0,v.useRef)(null),Jt=(0,v.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...r.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...r.includes(`deleted`)?[`150px`]:[],...r.includes(`size`)?[`90px`]:[],...r.includes(`type`)?[`80px`]:[],`58px`].join(` `),[r]),I=(0,v.useCallback)(async()=>{Pt(!0),It(null);try{Dt(await ue(O))}catch(e){It(ee(e))}finally{Pt(!1)}},[O]),L=(0,v.useCallback)(async()=>{try{Dt(await ue(O))}catch{}},[O]);(0,v.useEffect)(()=>{I()},[I]),(0,v.useEffect)(()=>{if(!n.available)return;let e=n.on(e=>{e.type===`recycle.changed`&&L()}),t=()=>void L();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[L]),(0,v.useEffect)(()=>{if(!n.available)return;let e=!0,t;return se().then(n=>{e&&!n&&(t=window.setInterval(()=>void L(),3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[L]),(0,v.useEffect)(()=>{let e=qt.current;if(!e)return;let t=()=>Gt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,v.useEffect)(()=>{O||(kt([]),jt(!1),T(null))},[O]),(0,v.useEffect)(()=>{A(e=>{let t=new Set(w.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[w]);let R=(0,v.useMemo)(()=>{let e=new Set(w.map(e=>e.id));return[...w,...Ot.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))].sort((e,t)=>{let n=nt(e,t,j.column);return j.descending?-n:n})},[w,Ot,j]),z=(0,v.useMemo)(()=>!t?.open||t.query.trim().length===0?R:R.filter(e=>ge(e.name,t)||ge(e.originalPath,t)),[R,t?.open,t?.query,t?.matchCase,t?.regex]),Yt=t?.open&&t.query.trim().length>0?z.length===0:R.length===0,B=(0,v.useCallback)(e=>{A(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),Xt=e=>{let t=e.reduce((e,t)=>e+ +!!k.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},V=(0,v.useMemo)(()=>u?R.filter(e=>!e.isDirectory&&e.hasContent&&he(e.name)):[],[R,u]),Zt=(0,v.useMemo)(()=>Oe(R,Me,e=>e),[R]),Qt=(0,v.useMemo)(()=>Oe(V,Fe,e=>e),[V]),$t=(0,v.useMemo)(()=>V.map(e=>e.id),[V]),H=Xt($t),en=(0,v.useRef)(null);ze(en,t??null,`[data-search-block]`,_e??(()=>void 0),[R]),(0,v.useEffect)(()=>{A(new Set)},[t?.open,t?.query,t?.matchCase,t?.regex]),(0,v.useEffect)(()=>{ye&&A(new Set(z.map(e=>e.id)))},[ye]);let U=(0,v.useMemo)(()=>R.filter(e=>k.has(e.id)),[R,k]),W=U.filter(e=>e.removable&&!e.isOrphan),G=U.filter(e=>e.removable),tn=(e,t)=>{let n=t.ctrlKey||t.metaKey;A(r=>{if(t.shiftKey&&Rt){let t=R.findIndex(e=>e.id===Rt),i=R.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),o=Math.max(t,i);for(let t=a;t<=o;t++)e.add(R[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),zt(e.id)},K=(0,v.useCallback)(()=>A(new Set(z.map(e=>e.id))),[z]),q=z.length>0&&z.every(e=>k.has(e.id)),J=(0,v.useCallback)(async()=>{let e=W.map(e=>e.id);if(e.length!==0){D(!0);try{let t=await re(e);!t.ok&&!t.cancelled&&await oe(s(C,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[I,W,C]),nn=(0,v.useCallback)(async()=>{let e=G.map(e=>e.id);if(P(null),e.length!==0){D(!0);try{let t=await ce(e);!t.ok&&!t.cancelled&&await oe(s(C,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[G,I,C]),rn=async()=>{P(null),D(!0);try{let e=await le(O);!e.ok&&e.failed&&await oe(s(C,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),A(new Set),await I()}finally{D(!1)}},an=async()=>{D(!0),T(null);try{let e=await ie();if(e.cancelled){T(`Elevation was declined — nothing was read.`);return}if(e.failed){T(`The elevated helper could not produce a report. Try again.`);return}kt(e.entries),jt(!0)}finally{D(!1)}},on=async()=>{D(!0),P(null);try{await ne(),kt([]),jt(!1),T(null),await I()}finally{D(!1)}},sn=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},cn=e=>{ve(e.originalPath)},ln=(e,t)=>{e.preventDefault(),t&&!k.has(t.id)&&A(new Set([t.id])),M({x:e.clientX,y:e.clientY})};(0,v.useEffect)(()=>(Ce(`recycle`,k.size>0?(e,t)=>M({x:e,y:t}):null),()=>Ce(`recycle`,null)),[k]),(0,v.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),K()):e.key===`delete`?(e.preventDefault(),G.length>0&&P(`delete`)):e.key===`Enter`&&W.length>0?(e.preventDefault(),J()):e.key===`Escape`&&(A(new Set),M(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[G.length,W.length,J,K]);let un=[{label:C(`restore`),icon:(0,y.jsx)($e,{width:14,height:14}),disabled:W.length===0,onSelect:()=>void J()},{label:C(`delete_permanently`),icon:(0,y.jsx)(_,{size:14}),danger:!0,disabled:G.length===0,onSelect:()=>P(`delete`)},{label:C(`properties`),icon:(0,y.jsx)(Xe,{size:14}),disabled:U.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=U;e&&l(e.id)}},{label:C(`open_original_location`),icon:(0,y.jsx)(qe,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&sn(e)}},{label:C(`copy_original_path`),icon:(0,y.jsx)(Ue,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&cn(e)}},{label:C(`select_all`),separatorBefore:!0,onSelect:K}],Y=U.length>0?U[0]:null,X=Y?{name:Y.name,path:Y.contentPath||Y.originalPath,isDirectory:Y.isDirectory,size:Y.size,modified:Y.deleted,fields:[{label:C(`type`),value:C(x(Y))},{label:C(`original_location`),value:Y.originalPath||`—`},{label:C(`date_deleted`),value:te(Y.deleted),time:Y.deleted},{label:C(`size`),value:Y.isDirectory?`—`:c(Y.size)},...Y.owner?[{label:C(`owner`),value:Y.owner}]:[],{label:C(`status`),value:Y.isOrphan?C(Y.hasContent?`record_missing`:`metadata_only`):Y.removable?C(`restorable`):C(`other_profile`)}]}:null,dn=U.length>1?s(C,U.length,`k_1_item_selected`,`count_items_selected`):void 0,fn=(0,v.useRef)(``);(0,v.useEffect)(()=>{let e=`${X?.path??``}|${X?.modified??0}|${dn??``}`;fn.current!==e&&(fn.current=e,m?.(X,dn))},[X,dn,m]);let pn=Nt?C(`reading`):s(C,R.length,`k_1_item`,`count_items`)+(k.size>0?` · ${C(`count_selected`,{count:k.size})}`:``);(0,v.useEffect)(()=>{it?.(pn)},[pn,it]);let Z=Math.max(et,ae+20),mn=!(t?.open&&t.query.trim().length>0)&&R.length>80,hn=Math.max(1,Math.ceil(Math.max(Wt,Z*8)/Z)),Q=mn?Math.min(Math.max(0,Math.floor(Ht/Z)-4),Math.max(0,R.length-hn)):0,gn=mn?R.slice(Q,Math.min(R.length,Q+hn+8)):R,_n=e=>(0,y.jsxs)(mt,{$checked:k.has(e.id),$columns:Jt,$height:Z,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>tn(e,t),onContextMenu:t=>ln(t,e),onDoubleClick:()=>{A(new Set([e.id])),zt(e.id),p?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,y.jsx)(De,{$checked:k.has(e.id),onClick:t=>{t.stopPropagation(),B([e.id])},onDoubleClick:e=>e.stopPropagation(),title:k.has(e.id)?C(`deselect`):C(`select`),type:`button`,children:k.has(e.id)&&(0,y.jsx)(g,{size:10})}),(0,y.jsxs)(ht,{children:[(0,y.jsx)(rt,{entry:e,size:ae}),(0,y.jsx)(`span`,{children:e.name}),e.isOrphan&&(0,y.jsx)(de,{tone:`amber`,children:C(e.hasContent?`record_missing`:`metadata_only`)}),e.owner&&(0,y.jsx)(de,{children:C(`other_profile`)})]}),r.includes(`original`)&&(0,y.jsx)(vt,{children:e.originalPath||`—`}),r.includes(`deleted`)&&(0,y.jsx)(yt,{children:te(e.deleted)}),r.includes(`size`)&&(0,y.jsx)(bt,{children:e.isDirectory?`—`:c(e.size)}),r.includes(`type`)&&(0,y.jsx)(xt,{children:C(x(e))}),(0,y.jsxs)(St,{children:[e.removable&&!e.isOrphan&&(0,y.jsx)(Ct,{onClick:t=>{t.stopPropagation(),re([e.id]).then(I)},title:C(`restore_to_its_original_folder`),type:`button`,children:(0,y.jsx)($e,{})}),e.removable&&(0,y.jsx)(Ct,{$danger:!0,onClick:t=>{t.stopPropagation(),A(new Set([e.id])),P(`delete`)},title:e.isOrphan&&!e.hasContent?C(`remove_the_leftover_record`):C(`delete_permanently`),type:`button`,children:(0,y.jsx)(_,{size:13})})]})]},e.id),vn=e=>(0,y.jsx)(at,{entry:e,gridSize:o,onMenu:t=>ln(t,e),onSelect:t=>tn(e,t),onShow:()=>{A(new Set([e.id])),zt(e.id),p?.()},selected:k.has(e.id)},e.id);return(0,y.jsxs)(ot,{ref:Kt,onContextMenu:e=>ln(e),children:[tt&&(0,Qe.createPortal)((0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(He,{}),(0,y.jsx)(st,{$on:O,onClick:()=>Lt(e=>!e),title:C(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,y.jsx)(Ke,{size:16})}),O&&_t&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(h,{disabled:E||At,onClick:()=>void an(),title:C(At?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,y.jsx)(Je,{size:16})}),At&&Ot.length>0&&(0,y.jsx)(ct,{disabled:E,onClick:()=>P(`purge`),title:C(`delete_every_orphan`),type:`button`,children:(0,y.jsx)(Ze,{size:16})})]}),(0,y.jsx)(h,{disabled:E||W.length===0,onClick:()=>void J(),title:C(`restore`),type:`button`,children:(0,y.jsx)($e,{height:16,width:16})}),(0,y.jsx)(ct,{disabled:E||G.length===0,onClick:()=>P(`delete`),title:C(`delete`),type:`button`,children:(0,y.jsx)(_,{size:16})}),(0,y.jsx)(ct,{disabled:E||R.length===0,onClick:()=>P(`empty`),title:C(`empty`),type:`button`,children:(0,y.jsx)(We,{size:16})}),gt.available&&(0,y.jsx)(h,{onClick:e=>gt.open(e.clientX,e.clientY),title:C(`selection_menu`),type:`button`,children:(0,y.jsx)(Ye,{size:16})})]}),tt),Mt&&(0,y.jsx)(Tt,{children:Mt}),Ft&&(0,y.jsx)(Et,{children:Ft}),!Ft&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(wt,{ref:en,children:a===`grid`?(0,y.jsxs)(Ae,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},children:[R.length>0&&(0,y.jsxs)(je,{children:[(0,y.jsx)(f,{$checked:q,$partial:!q&&k.size>0,"aria-label":C(q?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),q?A(new Set):K()},title:C(q?`select_none`:`select_all`),type:`button`,children:q?(0,y.jsx)(g,{size:10}):k.size>0?(0,y.jsx)(d,{}):null}),(0,y.jsx)(`span`,{children:C(q?`select_none`:`select_all`)})]}),!Nt&&Yt&&(0,y.jsx)(Et,{children:t?.open&&t.query.trim().length>0?C(`no_matching_items`):C(`the_recycle_bin_is_empty`)}),Zt.map(e=>{let t=e.items.map(e=>e.id),n=Xt(t);return(0,y.jsxs)(Pe,{children:[(0,y.jsxs)(Te,{children:[(0,y.jsx)(f,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?C(`select_none`):C(`select_all`),onClick:()=>B(t),title:n.checked?C(`select_none`):C(`select_all`),type:`button`,children:n.checked?(0,y.jsx)(g,{size:10}):n.partial?(0,y.jsx)(d,{}):null}),C(e.label),(0,y.jsx)(Ie,{children:e.items.length}),(0,y.jsx)(Ee,{})]}),(0,y.jsx)(pe,{$size:o,children:e.items.map(vn)})]},e.id)})]}):(0,y.jsxs)(lt,{children:[(0,y.jsxs)(ut,{$columns:Jt,children:[(0,y.jsx)(f,{$checked:q,$partial:!q&&k.size>0,onClick:()=>q?A(new Set):K(),title:C(q?`select_none`:`select_all`),type:`button`,children:q?(0,y.jsx)(g,{size:10}):k.size>0&&(0,y.jsx)(d,{})}),(0,y.jsxs)(S,{onClick:()=>$(`name`),type:`button`,children:[C(`name`),b(j,`name`)]}),r.includes(`original`)&&(0,y.jsxs)(S,{onClick:()=>$(`original`),type:`button`,children:[C(`original_location`),b(j,`original`)]}),r.includes(`deleted`)&&(0,y.jsxs)(S,{onClick:()=>$(`deleted`),type:`button`,children:[C(`date_deleted`),b(j,`deleted`)]}),r.includes(`size`)&&(0,y.jsxs)(S,{onClick:()=>$(`size`),type:`button`,children:[C(`size`),b(j,`size`)]}),r.includes(`type`)&&(0,y.jsxs)(S,{onClick:()=>$(`type`),type:`button`,children:[C(`type`),b(j,`type`)]}),(0,y.jsx)(`span`,{})]}),(0,y.jsxs)(dt,{onScroll:e=>Ut(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&A(new Set)},ref:qt,children:[!Nt&&Yt&&(0,y.jsx)(Et,{children:t?.open&&t.query.trim().length>0?C(`no_matching_items`):C(`the_recycle_bin_is_empty`)}),mn?(0,y.jsx)(ft,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},style:{height:R.length*Z},children:(0,y.jsx)(pt,{style:{transform:`translateY(${Q*Z}px)`},children:gn.map(_n)})}):gn.map(_n)]})]})}),u&&a===`list`&&V.length>0&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(Se,{onDoubleClick:F.reset,onPointerDown:F.onPointerDown,onPointerMove:F.onPointerMove,onPointerUp:F.onPointerUp,title:C(`drag_to_resize_double_click_to_reset`)}),(0,y.jsxs)(Le,{style:{height:F.height},children:[(0,y.jsxs)(we,{children:[$t.length>0&&(0,y.jsx)(f,{$checked:H.checked,$partial:H.partial,"aria-label":H.checked?C(`select_none`):C(`select_all`),onClick:e=>{e.stopPropagation(),B($t)},title:H.checked?C(`select_none`):C(`select_all`),type:`button`,children:H.checked?(0,y.jsx)(g,{size:10}):H.partial?(0,y.jsx)(d,{}):null}),C(`preview`),(0,y.jsx)(Re,{children:V.length})]}),(0,y.jsx)(Ae,{children:Qt.map(e=>{let t=e.items.map(e=>e.id),n=Xt(t);return(0,y.jsxs)(Pe,{children:[(0,y.jsxs)(Te,{children:[(0,y.jsx)(f,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?C(`select_none`):C(`select_all`),onClick:()=>B(t),title:n.checked?C(`select_none`):C(`select_all`),type:`button`,children:n.checked?(0,y.jsx)(g,{size:10}):n.partial?(0,y.jsx)(d,{}):null}),C(e.label),(0,y.jsx)(Ie,{children:e.items.length}),(0,y.jsx)(Ee,{})]}),(0,y.jsx)(pe,{$size:o,children:e.items.map(vn)})]},e.id)})})]})]})]}),Vt&&(0,y.jsx)(ke,{items:un,onClose:()=>M(null),x:Vt.x,y:Vt.y}),(0,y.jsx)(Ve,{confirmLabel:C(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?s(C,R.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?C(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):s(C,G.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?rn():N===`purge`?on():nn()},open:N!==null,title:C(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){Bt(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return be(`yafm.recycle.sort`,n),n})}}function nt(e,t,n){switch(n){case`name`:return e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`});case`original`:return e.originalPath.localeCompare(t.originalPath,void 0,{numeric:!0,sensitivity:`base`});case`deleted`:return e.deleted-t.deleted;case`size`:return e.size-t.size;case`type`:return x(e).localeCompare(x(t),void 0,{sensitivity:`base`})}}function b(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function x(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function rt({entry:e,size:t=18}){let n=u(e.originalPath,e.isDirectory,t>32);return(0,y.jsx)(_t,{$size:t,children:n?(0,y.jsx)(`img`,{alt:``,height:t,src:n,width:t}):e.isDirectory?(0,y.jsx)(qe,{size:t}):(0,y.jsx)(Ge,{size:t})})}function it(e){let[t,n]=(0,v.useState)(!1);return(0,v.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function at({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:a}){let o=(0,v.useRef)(null),s=it(o),[c,ee]=(0,v.useState)(!1),te=!e.isDirectory&&e.hasContent&&s?e.contentPath||e.originalPath:null,ne=ae(te,192,e.deleted),l=ne!==null&&!c;return(0,y.jsxs)(m,{$busy:!1,$current:!1,$dim:!1,$image:l,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:a,onDoubleClick:i,ref:o,title:e.originalPath||e.name,children:[(0,y.jsx)(p,{children:l?(0,y.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ee(!0),src:ne}):(0,y.jsx)(fe,{children:(0,y.jsx)(rt,{entry:e,size:_e(t)})})}),(0,y.jsx)(gt,{children:(0,y.jsx)(me,{children:e.name})})]})}var ot=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,st=e(h)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,ct=e(h)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,lt=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ut=e.div`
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
`,S=e.button`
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
`,dt=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,ft=e.div`
    position: relative;
`,pt=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,mt=e.div`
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
`,C=e.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ht=e(C)`
    display: flex;
    align-items: center;
    gap: 9px;
`,gt=e(ye)`
    user-select: none;
`,_t=e.span`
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
`,vt=e(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,yt=e(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,bt=e(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,xt=e(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,St=e.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Ct=e.button`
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
`,wt=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Tt=e.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,Et=e.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{tt as RecycleView};