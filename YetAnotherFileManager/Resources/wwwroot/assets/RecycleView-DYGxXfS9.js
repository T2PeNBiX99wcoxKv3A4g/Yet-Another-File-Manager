import{A as e,C as t,E as n,P as r,S as i,j as a}from"./dist-CYaT4qoF.js";import{h as o,k as s,p as ee,w as c}from"./theme-DZeTjFF1.js";import{E as te,P as l,R as ne,S as re,d as ie,dt as ae,f as oe,j as se,k as ce,o as le,st as u,t as ue}from"./ConfirmDialog-D1iZ-nUX.js";import{$ as d,Ct as de,Ht as fe,Lt as pe,Mt as me,Nt as he,O as ge,Rt as _e,_t as ve,at as ye,ct as be,dt as xe,et as Se,ft as Ce,gt as we,ht as Te,it as Ee,k as De,lt as Oe,mt as ke,n as f,nt as Ae,ot as p,pt as je,r as Me,rt as Ne,st as Pe,tt as Fe,ut as Ie,vt as Le,wt as Re,zt as m}from"./main-D1w_Kv8I.js";import{t as ze}from"./textSearch-BPIT72OX.js";import{D as h,G as Be,It as Ve,J as He,Lt as Ue,P as We,U as Ge,Z as Ke,lt as qe,q as Je,ut as Ye}from"./dialog-BM0CoyNM.js";var Xe=s(),g=r(a()),_=t(),Ze=e=>(0,_.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,_.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,_.jsx)(`path`,{d:`M4 4v6h6`})]}),Qe=[{id:`folders`,label:`folders`,match:e=>e.isDirectory},{id:`image`,label:`images`,match:e=>m(e.name)===`image`},{id:`video`,label:`videos`,match:e=>m(e.name)===`video`},{id:`files`,label:`other_files`,match:()=>!0}],$e=pe.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.isDirectory&&m(t.name)===e}));function et(e,t){let n=t.map(e=>({id:e.id,label:e.label,entries:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].entries.push(r)}return n.filter(e=>e.entries.length>0)}var tt=38,nt=190,rt=120;function v({onOpenLocation:e,find:t,columns:r,mode:a,gridSize:s,iconSize:ae,showPreview:u,imageStripHeight:pe,onImageStripHeight:Ce,onSearchMatches:we,selectMatchesToken:Te,onShowDetails:ke,onPreviewChange:je,platform:Le,toolbarSlot:m,onStatusChange:Je}){let v=i(),x=De(`recycle`),C=Le===`windows`,[w,Et]=(0,g.useState)([]),[Dt,Ot]=(0,g.useState)([]),[kt,At]=(0,g.useState)(!1),[jt,T]=(0,g.useState)(null),[Mt,Nt]=(0,g.useState)(!0),[E,D]=(0,g.useState)(!1),[Pt,Ft]=(0,g.useState)(null),[O,It]=(0,g.useState)(!1),[k,A]=(0,g.useState)(()=>new Set),[Lt,Rt]=(0,g.useState)(null),[j,zt]=(0,g.useState)(()=>{let e=me(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[Bt,M]=(0,g.useState)(null),[N,P]=(0,g.useState)(null),[Vt,Ht]=(0,g.useState)(0),[Ut,Wt]=(0,g.useState)(600),[Gt,Kt]=(0,g.useState)(pe),F=(0,g.useRef)(null),qt=(0,g.useRef)(null),Jt=(0,g.useRef)(null),Yt=(0,g.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...r.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...r.includes(`deleted`)?[`150px`]:[],...r.includes(`size`)?[`90px`]:[],...r.includes(`type`)?[`80px`]:[],`58px`].join(` `),[r]),Xt=e=>{F.current={y:e.clientY,height:Gt},e.currentTarget.setPointerCapture(e.pointerId)},Zt=e=>{let t=F.current;if(!t)return;let n=Math.max(rt,Math.round(window.innerHeight*.7));Kt(Math.min(n,Math.max(rt,t.height+t.y-e.clientY)))},Qt=e=>{F.current&&(F.current=null,e.currentTarget.releasePointerCapture(e.pointerId),Ce(Gt))},$t=()=>{Kt(nt),Ce(nt)},I=(0,g.useCallback)(async()=>{Nt(!0),Ft(null);try{Et(await te(O))}catch(e){Ft(e instanceof Error?e.message:String(e))}finally{Nt(!1)}},[O]),L=(0,g.useCallback)(async()=>{try{Et(await te(O))}catch{}},[O]);(0,g.useEffect)(()=>{I()},[I]),(0,g.useEffect)(()=>{if(!n.available)return;let e=n.on(e=>{e.type===`recycle.changed`&&L()}),t=()=>void L();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[L]),(0,g.useEffect)(()=>{if(!n.available)return;let e=!0,t;return se().then(n=>{e&&!n&&(t=window.setInterval(()=>void L(),3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[L]),(0,g.useEffect)(()=>{let e=Jt.current;if(!e)return;let t=()=>Wt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,g.useEffect)(()=>{O||(Ot([]),At(!1),T(null))},[O]),(0,g.useEffect)(()=>{A(e=>{let t=new Set(w.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[w]);let R=(0,g.useMemo)(()=>{let e=new Set(w.map(e=>e.id));return[...w,...Dt.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))].sort((e,t)=>{let n=it(e,t,j.column);return j.descending?-n:n})},[w,Dt,j]),z=(0,g.useMemo)(()=>!t?.open||t.query.trim().length===0?R:R.filter(e=>fe(e.name,t)||fe(e.originalPath,t)),[R,t?.open,t?.query,t?.matchCase,t?.regex]),en=t?.open&&t.query.trim().length>0?z.length===0:R.length===0,B=(0,g.useCallback)(e=>{A(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),tn=e=>{let t=e.reduce((e,t)=>e+ +!!k.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},V=(0,g.useMemo)(()=>u?R.filter(e=>!e.isDirectory&&e.hasContent&&_e(e.name)):[],[R,u]),nn=(0,g.useMemo)(()=>et(R,Qe),[R]),rn=(0,g.useMemo)(()=>et(V,$e),[V]),an=(0,g.useMemo)(()=>V.map(e=>e.id),[V]),H=tn(an),on=(0,g.useRef)(null);ze(on,t??null,`[data-search-block]`,we??(()=>void 0),[R]),(0,g.useEffect)(()=>{A(new Set)},[t?.open,t?.query,t?.matchCase,t?.regex]),(0,g.useEffect)(()=>{Te&&A(new Set(z.map(e=>e.id)))},[Te]);let U=(0,g.useMemo)(()=>R.filter(e=>k.has(e.id)),[R,k]),W=U.filter(e=>e.removable&&!e.isOrphan),G=U.filter(e=>e.removable),sn=(e,t)=>{let n=t.ctrlKey||t.metaKey;A(r=>{if(t.shiftKey&&Lt){let t=R.findIndex(e=>e.id===Lt),i=R.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),o=Math.max(t,i);for(let t=a;t<=o;t++)e.add(R[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),Rt(e.id)},K=(0,g.useCallback)(()=>A(new Set(z.map(e=>e.id))),[z]),q=z.length>0&&z.every(e=>k.has(e.id)),J=(0,g.useCallback)(async()=>{let e=W.map(e=>e.id);if(e.length!==0){D(!0);try{let t=await l(e);!t.ok&&!t.cancelled&&await le(c(v,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[I,W,v]),cn=(0,g.useCallback)(async()=>{let e=G.map(e=>e.id);if(P(null),e.length!==0){D(!0);try{let t=await ie(e);!t.ok&&!t.cancelled&&await le(c(v,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[G,I,v]),ln=async()=>{P(null),D(!0);try{let e=await oe(O);!e.ok&&e.failed&&await le(c(v,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),A(new Set),await I()}finally{D(!1)}},un=async()=>{D(!0),T(null);try{let e=await re();if(e.cancelled){T(`Elevation was declined — nothing was read.`);return}if(e.failed){T(`The elevated helper could not produce a report. Try again.`);return}Ot(e.entries),At(!0)}finally{D(!1)}},dn=async()=>{D(!0),P(null);try{await ce(),Ot([]),At(!1),T(null),await I()}finally{D(!1)}},fn=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},pn=e=>{navigator.clipboard.writeText(e.originalPath)},Y=(e,t)=>{e.preventDefault(),t&&!k.has(t.id)&&A(new Set([t.id])),M({x:e.clientX,y:e.clientY})};(0,g.useEffect)(()=>(ge(`recycle`,k.size>0?(e,t)=>M({x:e,y:t}):null),()=>ge(`recycle`,null)),[k]),(0,g.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),K()):e.key===`delete`?(e.preventDefault(),G.length>0&&P(`delete`)):e.key===`Enter`&&W.length>0?(e.preventDefault(),J()):e.key===`Escape`&&(A(new Set),M(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[G.length,W.length,J,K]);let mn=[{label:v(`restore`),icon:(0,_.jsx)(Ze,{width:14,height:14}),disabled:W.length===0,onSelect:()=>void J()},{label:v(`delete_permanently`),icon:(0,_.jsx)(Ve,{size:14}),danger:!0,disabled:G.length===0,onSelect:()=>P(`delete`)},{label:v(`properties`),icon:(0,_.jsx)(Ke,{size:14}),disabled:U.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=U;e&&ne(e.id)}},{label:v(`open_original_location`),icon:(0,_.jsx)(He,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&fn(e)}},{label:v(`copy_original_path`),icon:(0,_.jsx)(We,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&pn(e)}},{label:v(`select_all`),separatorBefore:!0,onSelect:K}],X=U.length>0?U[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:v(`type`),value:v(b(X))},{label:v(`original_location`),value:X.originalPath||`—`},{label:v(`date_deleted`),value:o(X.deleted),time:X.deleted},{label:v(`size`),value:X.isDirectory?`—`:ee(X.size)},...X.owner?[{label:v(`owner`),value:X.owner}]:[],{label:v(`status`),value:X.isOrphan?v(X.hasContent?`record_missing`:`metadata_only`):X.removable?v(`restorable`):v(`other_profile`)}]}:null,hn=U.length>1?c(v,U.length,`k_1_item_selected`,`count_items_selected`):void 0,gn=(0,g.useRef)(``);(0,g.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${hn??``}`;gn.current!==e&&(gn.current=e,je?.(Z,hn))},[Z,hn,je]);let _n=Mt?v(`reading`):c(v,R.length,`k_1_item`,`count_items`)+(k.size>0?` · ${v(`count_selected`,{count:k.size})}`:``);(0,g.useEffect)(()=>{Je?.(_n)},[_n,Je]);let Q=Math.max(tt,ae+20),vn=!(t?.open&&t.query.trim().length>0)&&R.length>80,yn=Math.max(1,Math.ceil(Math.max(Ut,Q*8)/Q)),bn=vn?Math.min(Math.max(0,Math.floor(Vt/Q)-4),Math.max(0,R.length-yn)):0,xn=vn?R.slice(bn,Math.min(R.length,bn+yn+8)):R,Sn=e=>(0,_.jsxs)(ht,{$checked:k.has(e.id),$columns:Yt,$height:Q,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>sn(e,t),onContextMenu:t=>Y(t,e),onDoubleClick:()=>{A(new Set([e.id])),Rt(e.id),ke?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,_.jsx)(Pe,{$checked:k.has(e.id),onClick:t=>{t.stopPropagation(),B([e.id])},onDoubleClick:e=>e.stopPropagation(),title:k.has(e.id)?v(`deselect`):v(`select`),type:`button`,children:k.has(e.id)&&(0,_.jsx)(h,{size:10})}),(0,_.jsxs)(gt,{children:[(0,_.jsx)(at,{entry:e,size:ae}),(0,_.jsx)(`span`,{children:e.name}),e.isOrphan&&(0,_.jsx)(Re,{tone:`amber`,children:v(e.hasContent?`record_missing`:`metadata_only`)}),e.owner&&(0,_.jsx)(Re,{children:v(`other_profile`)})]}),r.includes(`original`)&&(0,_.jsx)(_t,{children:e.originalPath||`—`}),r.includes(`deleted`)&&(0,_.jsx)(vt,{children:o(e.deleted)}),r.includes(`size`)&&(0,_.jsx)(yt,{children:e.isDirectory?`—`:ee(e.size)}),r.includes(`type`)&&(0,_.jsx)(bt,{children:v(b(e))}),(0,_.jsxs)(xt,{children:[e.removable&&!e.isOrphan&&(0,_.jsx)(St,{onClick:t=>{t.stopPropagation(),l([e.id]).then(I)},title:v(`restore_to_its_original_folder`),type:`button`,children:(0,_.jsx)(Ze,{})}),e.removable&&(0,_.jsx)(St,{$danger:!0,onClick:t=>{t.stopPropagation(),A(new Set([e.id])),P(`delete`)},title:e.isOrphan&&!e.hasContent?v(`remove_the_leftover_record`):v(`delete_permanently`),type:`button`,children:(0,_.jsx)(Ve,{size:13})})]})]},e.id),Cn=e=>(0,_.jsx)(ot,{entry:e,gridSize:s,onMenu:t=>Y(t,e),onSelect:t=>sn(e,t),onShow:()=>{A(new Set([e.id])),Rt(e.id),ke?.()},selected:k.has(e.id)},e.id);return(0,_.jsxs)(st,{ref:qt,onContextMenu:e=>Y(e),children:[m&&(0,Xe.createPortal)((0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(Me,{}),(0,_.jsx)(ct,{$on:O,onClick:()=>It(e=>!e),title:v(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,_.jsx)(Be,{size:16})}),O&&C&&(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(f,{disabled:E||kt,onClick:()=>void un(),title:v(kt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,_.jsx)(qe,{size:16})}),kt&&Dt.length>0&&(0,_.jsx)(lt,{disabled:E,onClick:()=>P(`purge`),title:v(`delete_every_orphan`),type:`button`,children:(0,_.jsx)(Ge,{size:16})})]}),(0,_.jsx)(f,{disabled:E||W.length===0,onClick:()=>void J(),title:v(`restore`),type:`button`,children:(0,_.jsx)(Ze,{height:16,width:16})}),(0,_.jsx)(lt,{disabled:E||G.length===0,onClick:()=>P(`delete`),title:v(`delete`),type:`button`,children:(0,_.jsx)(Ve,{size:16})}),(0,_.jsx)(lt,{disabled:E||R.length===0,onClick:()=>P(`empty`),title:v(`empty`),type:`button`,children:(0,_.jsx)(Ue,{size:16})}),x.available&&(0,_.jsx)(f,{onClick:e=>x.open(e.clientX,e.clientY),title:v(`selection_menu`),type:`button`,children:(0,_.jsx)(Ye,{size:16})})]}),m),jt&&(0,_.jsx)(wt,{children:jt}),Pt&&(0,_.jsx)(Tt,{children:Pt}),!Pt&&(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(Ct,{ref:on,children:a===`grid`?(0,_.jsxs)(Se,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},children:[R.length>0&&(0,_.jsxs)(ye,{children:[(0,_.jsx)(p,{$checked:q,$partial:!q&&k.size>0,"aria-label":v(q?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),q?A(new Set):K()},title:v(q?`select_none`:`select_all`),type:`button`,children:q?(0,_.jsx)(h,{size:10}):k.size>0?(0,_.jsx)(d,{}):null}),(0,_.jsx)(`span`,{children:v(q?`select_none`:`select_all`)})]}),!Mt&&en&&(0,_.jsx)(Tt,{children:t?.open&&t.query.trim().length>0?v(`no_matching_items`):v(`the_recycle_bin_is_empty`)}),nn.map(e=>{let t=e.entries.map(e=>e.id),n=tn(t);return(0,_.jsxs)(Ee,{children:[(0,_.jsxs)(Ae,{children:[(0,_.jsx)(p,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?v(`select_none`):v(`select_all`),onClick:()=>B(t),title:n.checked?v(`select_none`):v(`select_all`),type:`button`,children:n.checked?(0,_.jsx)(h,{size:10}):n.partial?(0,_.jsx)(d,{}):null}),v(e.label),(0,_.jsx)(Fe,{children:e.entries.length}),(0,_.jsx)(Ne,{})]}),(0,_.jsx)(ve,{$size:s,children:e.entries.map(Cn)})]},e.id)})]}):(0,_.jsxs)(ut,{children:[(0,_.jsxs)(dt,{$columns:Yt,children:[(0,_.jsx)(p,{$checked:q,$partial:!q&&k.size>0,onClick:()=>q?A(new Set):K(),title:v(q?`select_none`:`select_all`),type:`button`,children:q?(0,_.jsx)(h,{size:10}):k.size>0&&(0,_.jsx)(d,{})}),(0,_.jsxs)(S,{onClick:()=>$(`name`),type:`button`,children:[v(`name`),y(j,`name`)]}),r.includes(`original`)&&(0,_.jsxs)(S,{onClick:()=>$(`original`),type:`button`,children:[v(`original_location`),y(j,`original`)]}),r.includes(`deleted`)&&(0,_.jsxs)(S,{onClick:()=>$(`deleted`),type:`button`,children:[v(`date_deleted`),y(j,`deleted`)]}),r.includes(`size`)&&(0,_.jsxs)(S,{onClick:()=>$(`size`),type:`button`,children:[v(`size`),y(j,`size`)]}),r.includes(`type`)&&(0,_.jsxs)(S,{onClick:()=>$(`type`),type:`button`,children:[v(`type`),y(j,`type`)]}),(0,_.jsx)(`span`,{})]}),(0,_.jsxs)(ft,{onScroll:e=>Ht(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&A(new Set)},ref:Jt,children:[!Mt&&en&&(0,_.jsx)(Tt,{children:t?.open&&t.query.trim().length>0?v(`no_matching_items`):v(`the_recycle_bin_is_empty`)}),vn?(0,_.jsx)(pt,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},style:{height:R.length*Q},children:(0,_.jsx)(mt,{style:{transform:`translateY(${bn*Q}px)`},children:xn.map(Sn)})}):xn.map(Sn)]})]})}),u&&a===`list`&&V.length>0&&(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(be,{onDoubleClick:$t,onPointerDown:Xt,onPointerMove:Zt,onPointerUp:Qt,title:v(`drag_to_resize_double_click_to_reset`)}),(0,_.jsxs)(Oe,{style:{height:Gt},children:[(0,_.jsxs)(xe,{children:[an.length>0&&(0,_.jsx)(p,{$checked:H.checked,$partial:H.partial,"aria-label":H.checked?v(`select_none`):v(`select_all`),onClick:e=>{e.stopPropagation(),B(an)},title:H.checked?v(`select_none`):v(`select_all`),type:`button`,children:H.checked?(0,_.jsx)(h,{size:10}):H.partial?(0,_.jsx)(d,{}):null}),v(`preview`),(0,_.jsx)(Ie,{children:V.length})]}),(0,_.jsx)(Se,{children:rn.map(e=>{let t=e.entries.map(e=>e.id),n=tn(t);return(0,_.jsxs)(Ee,{children:[(0,_.jsxs)(Ae,{children:[(0,_.jsx)(p,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?v(`select_none`):v(`select_all`),onClick:()=>B(t),title:n.checked?v(`select_none`):v(`select_all`),type:`button`,children:n.checked?(0,_.jsx)(h,{size:10}):n.partial?(0,_.jsx)(d,{}):null}),v(e.label),(0,_.jsx)(Fe,{children:e.entries.length}),(0,_.jsx)(Ne,{})]}),(0,_.jsx)(ve,{$size:s,children:e.entries.map(Cn)})]},e.id)})})]})]})]}),Bt&&(0,_.jsx)(de,{items:mn,onClose:()=>M(null),x:Bt.x,y:Bt.y}),(0,_.jsx)(ue,{confirmLabel:v(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?c(v,R.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?v(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):c(v,G.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?ln():N===`purge`?dn():cn()},open:N!==null,title:v(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){zt(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return he(`yafm.recycle.sort`,n),n})}}function it(e,t,n){switch(n){case`name`:return e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`});case`original`:return e.originalPath.localeCompare(t.originalPath,void 0,{numeric:!0,sensitivity:`base`});case`deleted`:return e.deleted-t.deleted;case`size`:return e.size-t.size;case`type`:return b(e).localeCompare(b(t),void 0,{sensitivity:`base`})}}function y(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function b(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function at({entry:e,size:t=18}){let n=u(e.originalPath,e.isDirectory,t>32);return(0,_.jsx)(w,{$size:t,children:n?(0,_.jsx)(`img`,{alt:``,height:t,src:n,width:t}):e.isDirectory?(0,_.jsx)(He,{size:t}):(0,_.jsx)(Je,{size:t})})}function x(e){let[t,n]=(0,g.useState)(!1);return(0,g.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function ot({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:a}){let o=(0,g.useRef)(null),s=x(o),[ee,c]=(0,g.useState)(!1),te=!e.isDirectory&&e.hasContent&&s?e.contentPath||e.originalPath:null,l=ae(te,192,e.deleted),ne=l!==null&&!ee;return(0,_.jsxs)(Ce,{$busy:!1,$current:!1,$dim:!1,$image:ne,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:a,onDoubleClick:i,ref:o,title:e.originalPath||e.name,children:[(0,_.jsx)(Te,{children:ne?(0,_.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>c(!0),src:l}):(0,_.jsx)(ke,{children:(0,_.jsx)(at,{entry:e,size:Le(t)})})}),(0,_.jsx)(je,{children:(0,_.jsx)(we,{children:e.name})})]})}var st=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ct=e(f)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,lt=e(f)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,ut=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,dt=e.div`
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
`,ft=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,pt=e.div`
    position: relative;
`,mt=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,ht=e.div`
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
`,gt=e(C)`
    display: flex;
    align-items: center;
    gap: 9px;
`,w=e.span`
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
`,_t=e(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,vt=e(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,yt=e(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,bt=e(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,xt=e.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,St=e.button`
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
`,Ct=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,wt=e.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,Tt=e.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{v as RecycleView};