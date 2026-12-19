import{Cn as e,Gt as t,On as n,P as r,Q as i,Tn as a,V as ee,Wt as te,_t as ne,et as o,gn as s,gt as re,hn as ie,it as ae,tt as oe,yn as se}from"./buttons-BdGfPVuI.js";import{A as ce,G as le,O as ue,T as de,U as c,g as fe,rt as pe}from"./scrollbars-CzGyfq-P.js";import{A as me,F as he,H as ge,N as _e,R as ve,Tt as ye,d as be,k as xe,kt as Se,l as Ce,t as we,u as Te}from"./ConfirmDialog-CUK2PkD1.js";import{A as Ee,i as l}from"./dialogs-CL2GoiIm.js";import{a as De,c as Oe,i as ke,l as Ae,n as je,r as Me,s as Ne,t as Pe}from"./grouping-Cvm7BS6h.js";import{C as Fe,E as Ie,T as Le,_ as Re,a as ze,b as Be,d as Ve,f as He,g as Ue,h as We,i as Ge,l as u,m as Ke,n as qe,o as Je,p as Ye,r as Xe,s as Ze,t as d,u as Qe,v as $e,w as et}from"./EntryTiles-BhIyuaD0.js";import{i as tt,n as nt,o as rt,t as it}from"./SelectMenu-CF9l4Igi.js";import{a as at,l as ot,r as st}from"./storage-DLiW4MCN.js";import{t as ct}from"./textSearch-DvkZeKnF.js";import{n as lt,r as ut}from"./main-CS5d7cy7.js";var dt=pe();a();var f=n(a(),1),p=s(),ft=e=>(0,p.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,p.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,p.jsx)(`path`,{d:`M4 4v6h6`})]}),pt=38,mt=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),ht=new Intl.Collator(void 0,{sensitivity:`base`});function gt({onOpenLocation:e,find:n,columns:a,mode:o,gridSize:s,iconSize:pe,showPreview:ye,imageStripHeight:Se,onImageStripHeight:Re,onSearchMatches:Be,selectMatchesToken:Ue,onShowDetails:We,onPreviewChange:$e,platform:et,toolbarSlot:tt,onStatusChange:mt,showHidden:ht=!1,dotfilesHidden:gt=!1}){let h=ie(),_=De(`recycle`),v=et===`windows`,[y,Yt]=(0,f.useState)([]),[Xt,b]=(0,f.useState)([]),[Zt,x]=(0,f.useState)(!1),[Qt,S]=(0,f.useState)(null),[$t,en]=(0,f.useState)(!0),[C,w]=(0,f.useState)(!1),[tn,nn]=(0,f.useState)(null),[T,rn]=(0,f.useState)(`current`),[an,E]=(0,f.useState)(()=>new Set),[D,O]=(0,f.useState)(null),[on,k]=(0,f.useState)(null),A=(0,f.useRef)(null),[j,M]=(0,f.useState)(()=>new Set),[sn,cn]=(0,f.useState)(null),[N,ln]=(0,f.useState)(()=>{let e=st(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[un,dn]=(0,f.useState)(null),[P,F]=(0,f.useState)(null),[fn,pn]=(0,f.useState)(0),[mn,hn]=(0,f.useState)(600),I=(0,f.useRef)(T);I.current=T;let gn=(0,f.useRef)(0),L=Le(Se,Re),_n=(0,f.useRef)(null),vn=(0,f.useRef)(null),yn=(0,f.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...a.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...a.includes(`deleted`)?[`150px`]:[],...a.includes(`size`)?[`90px`]:[],...a.includes(`type`)?[`80px`]:[],`58px`].join(` `),[a]),R=(0,f.useCallback)(async()=>{let e=T,t=++gn.current;en(!0),nn(null);try{let n=await xe(e);t===gn.current&&I.current===e&&Yt(n)}catch(n){t===gn.current&&I.current===e&&nn(de(n))}finally{t===gn.current&&I.current===e&&en(!1)}},[T]),z=(0,f.useCallback)(async()=>{let e=T;try{let t=await xe(e);I.current===e&&Yt(t)}catch{}},[T]);(0,f.useEffect)(()=>{R()},[R]),(0,f.useEffect)(()=>{if(!se.available)return;let e=se.on(e=>{e.type===`recycle.changed`&&z()}),t=()=>void z();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[z]),(0,f.useEffect)(()=>fe(`fs.recycle.progress`,e=>{(A.current===`empty`||A.current===`delete`)&&O({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,f.useEffect)(()=>{if(!se.available)return;let e=!0,t;return he().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||z()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[z]),(0,f.useEffect)(()=>{let e=vn.current;if(!e)return;let t=()=>hn(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,f.useEffect)(()=>{M(new Set),b([]),x(!1),S(null)},[T]),(0,f.useEffect)(()=>{M(e=>{let t=new Set(y.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[y]);let B=(0,f.useMemo)(()=>{let e=new Set(y.map(e=>e.id)),t=[...y,...Xt.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,_t(e,N.column));return t.sort((e,t)=>{let r=vt(n.get(e),n.get(t),N.column);return N.descending?-r:r})},[y,Xt,N]),V=(0,f.useMemo)(()=>ht?B:B.filter(e=>!e.isHidden&&!(gt&&e.name.startsWith(`.`))),[B,gt,ht]);(0,f.useEffect)(()=>{M(e=>{let t=new Set(V.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[V]);let H=(0,f.useMemo)(()=>!n?.open||n.query.trim().length===0?V:V.filter(e=>ot(e.name,n)||ot(e.originalPath,n)),[V,n?.open,n?.query,n?.matchCase,n?.regex]),bn=n?.open&&n.query.trim().length>0?H.length===0:V.length===0,xn=(0,f.useCallback)(e=>{M(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),Sn=e=>{let t=e.reduce((e,t)=>e+ +!!j.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},Cn=(0,f.useMemo)(()=>V.some(e=>!e.isDirectory&&e.hasContent&&Ae(e.name)),[V]),U=Ie(ye&&o===`list`&&Cn),W=(0,f.useMemo)(()=>ye||U.mounted?V.filter(e=>!e.isDirectory&&e.hasContent&&Ae(e.name)):[],[V,ye,U.mounted]),wn=(0,f.useMemo)(()=>Me(V,Pe,e=>e),[V]),Tn=(0,f.useMemo)(()=>Me(W,je,e=>e),[W]),En=(0,f.useMemo)(()=>W.map(e=>e.id),[W]),G=Sn(En),Dn=(0,f.useRef)(null);ct(Dn,n??null,`[data-search-block]`,Be??(()=>void 0),[V]),(0,f.useEffect)(()=>{M(new Set)},[n?.open,n?.query,n?.matchCase,n?.regex]),(0,f.useEffect)(()=>{Ue&&M(new Set(H.map(e=>e.id)))},[Ue]);let K=(0,f.useMemo)(()=>V.filter(e=>j.has(e.id)),[V,j]),On=(0,f.useMemo)(()=>T===`orphans`?[]:B.filter(e=>!e.isOrphan&&(T===`all`||e.removable)),[B,T]),q=K.filter(e=>T!==`orphans`&&!e.isOrphan&&e.hasContent&&(T===`all`||e.removable)),J=K.filter(e=>T===`orphans`?e.isOrphan:!e.isOrphan&&(T===`all`||e.removable)),kn=(e,t)=>{let n=t.ctrlKey||t.metaKey;M(r=>{if(t.shiftKey&&sn){let t=V.findIndex(e=>e.id===sn),i=V.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),ee=Math.max(t,i);for(let t=a;t<=ee;t++)e.add(V[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),cn(e.id)},Y=(0,f.useCallback)(()=>M(new Set(H.map(e=>e.id))),[H]),X=H.length>0&&H.every(e=>j.has(e.id)),An=(0,f.useCallback)(async e=>{if(e.length!==0){w(!0),S(null);try{let t=B.filter(t=>e.includes(t.id)).map(e=>e.originalPath),n=await ve(e),r=(n.restoredTo??[]).filter(e=>!t.some(t=>le(t,e)));r.length>0&&S(h(`restored_to_a_different_location`,{paths:r.join(`
`)})),!n.ok&&!n.cancelled&&await l(c(h,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:n.done,total:e.length})),M(new Set),n.ok?b(t=>t.filter(t=>!e.includes(t.id))):!n.cancelled&&T!==`current`&&(b([]),x(!1)),await R()}finally{w(!1)}}},[B,R,h,T]),jn=(0,f.useCallback)(async()=>{await An(q.map(e=>e.id))},[q,An]),Mn=(0,f.useCallback)(async()=>{let e=J.map(e=>e.id);if(F(null),e.length!==0){A.current=`delete`,k(`delete`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await Ce(e);!t.ok&&!t.cancelled&&await l(c(h,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),M(new Set),t.ok?b(t=>t.filter(t=>!e.includes(t.id))):!t.cancelled&&T!==`current`&&(b([]),x(!1)),await R()}catch(e){await l(de(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},[J,R,h,T]),Nn=async()=>{F(null);let e=On.map(e=>e.id);if(e.length!==0){A.current=`empty`,k(`empty`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{if(T===`all`){let e=await Te();e.cancelled?S(h(`elevation_was_declined_nothing_was_removed`)):e.failed?S(h(`the_elevated_helper_could_not_produce_a_report_try_again`)):e.ok?(b([]),x(!1),S(null)):(b(e.remaining),x(e.remaining.length>0),S(e.remaining.length>0?`${h(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:h(`some_items_could_not_be_deleted`)))}else{let e=await be(!1,!1),t=e.remaining??[];!e.ok&&e.failed&&await l(c(h,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),t.length>0?S(`${h(`some_items_could_not_be_deleted`)}
${t.map(e=>e.originalPath||e.id).join(`
`)}`):e.ok&&S(null)}M(new Set),await R()}catch(e){await l(de(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},Pn=async()=>{if(!v||T===`current`)return;let e=T;w(!0),S(null);try{let t=await me(e===`all`?`all`:`orphans`);if(I.current!==e)return;if(t.cancelled){S(h(`elevation_was_declined_protected_items_were_not_read`));return}if(t.failed){S(h(`the_elevated_helper_could_not_produce_a_report_try_again`));return}b(t.entries),x(!0)}finally{w(!1)}},Fn=async()=>{if(F(null),!v)return;let e=B.filter(e=>e.isOrphan).map(e=>e.id);A.current=`purge`,k(`purge`),E(new Set(e)),O(null),w(!0);try{let e=await _e();e.cancelled?S(h(`elevation_was_declined_nothing_was_removed`)):e.failed?S(h(`the_elevated_helper_could_not_produce_a_report_try_again`)):e.ok?(b([]),x(!1),S(null)):(b(e.remaining),x(e.remaining.length>0),S(e.remaining.length>0?`${h(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:h(`some_items_could_not_be_deleted`))),M(new Set),await R()}catch(e){S(de(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}},In=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},Ln=e=>{Oe(e.originalPath)},Rn=(e,t)=>{e.preventDefault(),t&&!j.has(t.id)&&M(new Set([t.id])),dn({x:e.clientX,y:e.clientY})};(0,f.useEffect)(()=>(ke(`recycle`,j.size>0?(e,t)=>dn({x:e,y:t}):null),()=>ke(`recycle`,null)),[j]),(0,f.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),Y()):e.key===`delete`?(e.preventDefault(),J.length>0&&F(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),jn()):e.key===`Escape`&&(M(new Set),dn(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,jn,Y]);let zn=[...T===`orphans`?[]:[{label:h(`restore`),icon:(0,p.jsx)(ft,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void jn()}],{label:h(`delete_permanently`),icon:(0,p.jsx)(te,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>F(`delete`)},{label:h(`properties`),icon:(0,p.jsx)(ae,{size:14}),disabled:K.length!==1||!v&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(v?ge(e.id):Ee([e.contentPath]))}},{label:h(`open_original_location`),icon:(0,p.jsx)(oe,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&In(e)}},{label:h(`copy_original_path`),icon:(0,p.jsx)(ee,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&Ln(e)}},{label:h(`select_all`),separatorBefore:!0,onSelect:Y}],Z=K.length>0?K[0]:null,Bn=Z?{name:Z.name,path:Z.contentPath||Z.originalPath,isDirectory:Z.isDirectory,size:Z.size,modified:Z.deleted,fields:[{label:h(`type`),value:h(yt(Z))},{label:h(`original_location`),value:Z.originalPath||`—`},{label:h(`date_deleted`),value:ce(Z.deleted),time:Z.deleted},{label:h(`size`),value:Z.isDirectory?`—`:ue(Z.size)},...Z.ownerName||Z.owner?[{label:h(`owner`),value:Z.ownerName??Z.owner??``}]:[],{label:h(`status`),value:Z.isOrphan?h(Z.hasContent?`record_missing`:`metadata_only`):Z.hasContent?h(`restorable`):h(`other_profile`)}]}:null,Vn=K.length>1?c(h,K.length,`k_1_item_selected`,`count_items_selected`):void 0,Hn=(0,f.useRef)(``);(0,f.useEffect)(()=>{let e=`${Bn?.path??``}|${Bn?.modified??0}|${Vn??``}`;Hn.current!==e&&(Hn.current=e,$e?.(Bn,Vn))},[Bn,Vn,$e]);let Un=$t?h(`reading`):c(h,V.length,`k_1_item`,`count_items`)+(j.size>0?` · ${h(`count_selected`,{count:j.size})}`:``);(0,f.useEffect)(()=>{mt?.(Un)},[Un,mt]);let Q=Math.max(pt,pe+20),Wn=!(n?.open&&n.query.trim().length>0)&&V.length>80,Gn=Math.max(1,Math.ceil(Math.max(mn,Q*8)/Q)),Kn=Wn?Math.min(Math.max(0,Math.floor(fn/Q)-4),Math.max(0,V.length-Gn)):0,qn=Wn?V.slice(Kn,Math.min(V.length,Kn+Gn+8)):V,Jn=D?.id??null,Yn=e=>{let t=an.has(e.id),n=t&&Jn===e.id;return(0,p.jsxs)(jt,{$active:n,$busy:t,$checked:j.has(e.id),$columns:yn,$height:Q,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>kn(e,t),onContextMenu:t=>Rn(t,e),onDoubleClick:()=>{M(new Set([e.id])),cn(e.id),We?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,p.jsx)(Qe,{$checked:j.has(e.id),onClick:t=>{t.stopPropagation(),xn([e.id])},onDoubleClick:e=>e.stopPropagation(),title:j.has(e.id)?h(`deselect`):h(`select`),type:`button`,children:j.has(e.id)&&(0,p.jsx)(r,{size:10})}),(0,p.jsxs)(Mt,{children:[(0,p.jsx)(bt,{entry:e,size:pe}),(0,p.jsx)(`span`,{children:e.name}),t&&(0,p.jsx)(xt,{active:n}),e.isOrphan&&(0,p.jsx)(nt,{tone:`amber`,children:h(e.hasContent?`record_missing`:`metadata_only`)}),T===`all`&&(e.ownerName||e.owner)&&(0,p.jsx)(nt,{title:e.owner??void 0,children:e.ownerName??e.owner}),T!==`all`&&e.owner&&(0,p.jsx)(nt,{title:e.owner,children:e.ownerName??h(`other_profile`)})]}),a.includes(`original`)&&(0,p.jsx)(Nt,{children:e.originalPath||`—`}),a.includes(`deleted`)&&(0,p.jsx)(Pt,{children:ce(e.deleted)}),a.includes(`size`)&&(0,p.jsx)(Ft,{children:e.isDirectory?`—`:ue(e.size)}),a.includes(`type`)&&(0,p.jsx)(It,{children:h(yt(e))}),(0,p.jsxs)(Lt,{children:[T!==`orphans`&&!e.isOrphan&&e.hasContent&&(T===`all`||e.removable)&&(0,p.jsx)(Rt,{onClick:t=>{t.stopPropagation(),An([e.id])},title:h(`restore_to_its_original_folder`),type:`button`,children:(0,p.jsx)(ft,{})}),(T===`orphans`?e.isOrphan:!e.isOrphan&&(T===`all`||e.removable))&&(0,p.jsx)(Rt,{$danger:!0,onClick:t=>{t.stopPropagation(),M(new Set([e.id])),F(`delete`)},title:e.isOrphan&&!e.hasContent?h(`remove_the_leftover_record`):h(`delete_permanently`),type:`button`,children:(0,p.jsx)(te,{size:13})})]})]},e.id)},Xn=e=>{let t=an.has(e.id);return(0,p.jsx)(St,{active:t&&Jn===e.id,deleting:t,entry:e,gridSize:s,onMenu:t=>Rn(t,e),onSelect:t=>kn(e,t),onShow:()=>{M(new Set([e.id])),cn(e.id),We?.()},selected:j.has(e.id)},e.id)},Zn=!!(D&&D.filesTotal&&D.filesTotal>0),Qn=Zn?Math.min(100,(D?.filesDone??0)/(D?.filesTotal??1)*100):D&&D.total>0?Math.min(100,D.done/D.total*100):0,$n=on===`purge`||!D||!Zn&&D.total===0;return(0,p.jsxs)(Ct,{ref:_n,onContextMenu:e=>Rn(e),children:[tt&&(0,dt.createPortal)((0,p.jsxs)(p.Fragment,{children:[_.available&&(0,p.jsx)(lt,{onClick:e=>_.open(e.clientX,e.clientY),title:h(`selection_menu`),type:`button`,children:(0,p.jsx)(ne,{size:16})}),(0,p.jsx)(ut,{}),(0,p.jsx)(wt,{children:(0,p.jsx)(it,{icon:(0,p.jsx)(i,{size:16}),onChange:e=>rn(e===`all`?`all`:e===`orphans`?`orphans`:`current`),options:[{value:`current`,label:h(`recycle_view_current`)},{value:`all`,label:h(`recycle_view_all`)},{value:`orphans`,label:h(`recycle_view_orphans`)}],tooltip:h(T===`current`?`recycle_view_current`:T===`all`?`recycle_view_all`:`recycle_view_orphans`),value:T})}),v&&T!==`current`&&(0,p.jsx)(lt,{disabled:C||Zt,onClick:()=>void Pn(),title:h(Zt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,p.jsx)(re,{size:16})}),T!==`orphans`&&(0,p.jsx)(lt,{disabled:C||q.length===0,onClick:()=>void jn(),title:h(`restore`),type:`button`,children:(0,p.jsx)(ft,{height:16,width:16})}),(0,p.jsx)(Tt,{disabled:C||J.length===0,onClick:()=>F(`delete`),title:h(`delete`),type:`button`,children:(0,p.jsx)(te,{size:16})}),T===`orphans`?v&&(0,p.jsx)(Tt,{disabled:C,onClick:()=>F(`purge`),title:h(`delete_every_orphan`),type:`button`,children:(0,p.jsx)(t,{size:16})}):(0,p.jsx)(Tt,{disabled:C||T!==`all`&&On.length===0,onClick:()=>F(`empty`),title:h(T===`all`?`empty_all_recycle_bins`:`empty`),type:`button`,children:(0,p.jsx)(t,{size:16})})]}),tt),on&&(0,p.jsxs)(Vt,{children:[(0,p.jsx)(rt,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,p.jsxs)(Ht,{children:[(0,p.jsxs)(Ut,{children:[(0,p.jsx)(`span`,{children:h(on===`purge`?`purging_orphaned_recycle_bin_records`:on===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),D&&(0,p.jsxs)(Wt,{children:[`${D.done} / ${D.total}`,Zn?` · ${D.filesDone??0} / ${D.filesTotal??0}`:``]}),D?.name&&(0,p.jsx)(Gt,{children:D.name})]}),(0,p.jsx)(Kt,{children:(0,p.jsx)(qt,{$indeterminate:$n,$percent:Qn})})]})]}),Qt&&(0,p.jsx)(Bt,{children:Qt}),tn&&(0,p.jsx)(Jt,{children:tn}),!tn&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(zt,{ref:Dn,children:o===`grid`?(0,p.jsxs)(qe,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},children:[V.length>0&&(0,p.jsxs)(Ze,{children:[(0,p.jsx)(u,{$checked:X,$partial:!X&&j.size>0,"aria-label":h(X?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),X?M(new Set):Y()},title:h(X?`select_none`:`select_all`),type:`button`,children:X?(0,p.jsx)(r,{size:10}):j.size>0?(0,p.jsx)(d,{}):null}),(0,p.jsx)(`span`,{children:h(X?`select_none`:`select_all`)})]}),!$t&&bn&&(0,p.jsx)(Jt,{children:n?.open&&n.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),wn.map(e=>{let t=e.items.map(e=>e.id),n=Sn(t);return(0,p.jsxs)(Je,{children:[(0,p.jsxs)(Ge,{children:[(0,p.jsx)(u,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?h(`select_none`):h(`select_all`),onClick:()=>xn(t),title:n.checked?h(`select_none`):h(`select_all`),type:`button`,children:n.checked?(0,p.jsx)(r,{size:10}):n.partial?(0,p.jsx)(d,{}):null}),h(e.label),(0,p.jsx)(Xe,{children:e.items.length}),(0,p.jsx)(ze,{})]}),(0,p.jsx)(Fe,{$size:s,children:e.items.map(Xn)})]},e.id)})]}):(0,p.jsxs)(Et,{children:[(0,p.jsxs)(Dt,{$columns:yn,children:[(0,p.jsx)(u,{$checked:X,$partial:!X&&j.size>0,onClick:()=>X?M(new Set):Y(),title:h(X?`select_none`:`select_all`),type:`button`,children:X?(0,p.jsx)(r,{size:10}):j.size>0&&(0,p.jsx)(d,{})}),(0,p.jsxs)(g,{onClick:()=>$(`name`),type:`button`,children:[h(`name`),m(N,`name`)]}),a.includes(`original`)&&(0,p.jsxs)(g,{onClick:()=>$(`original`),type:`button`,children:[h(`original_location`),m(N,`original`)]}),a.includes(`deleted`)&&(0,p.jsxs)(g,{onClick:()=>$(`deleted`),type:`button`,children:[h(`date_deleted`),m(N,`deleted`)]}),a.includes(`size`)&&(0,p.jsxs)(g,{onClick:()=>$(`size`),type:`button`,children:[h(`size`),m(N,`size`)]}),a.includes(`type`)&&(0,p.jsxs)(g,{onClick:()=>$(`type`),type:`button`,children:[h(`type`),m(N,`type`)]}),(0,p.jsx)(`span`,{})]}),(0,p.jsxs)(Ot,{onScroll:e=>pn(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&M(new Set)},ref:vn,children:[!$t&&bn&&(0,p.jsx)(Jt,{children:n?.open&&n.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),Wn?(0,p.jsx)(kt,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},style:{height:V.length*Q},children:(0,p.jsx)(At,{style:{transform:`translateY(${Kn*Q}px)`},children:qn.map(Yn)})}):qn.map(Yn)]})]})}),U.mounted&&W.length>0&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Ve,{$open:U.expanded,onDoubleClick:L.reset,onPointerDown:L.onPointerDown,onPointerMove:L.onPointerMove,onPointerUp:L.onPointerUp,title:h(`drag_to_resize_double_click_to_reset`)}),(0,p.jsxs)(He,{$dragging:L.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":L.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?L.height:0},children:[(0,p.jsxs)(Ke,{children:[En.length>0&&(0,p.jsx)(u,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?h(`select_none`):h(`select_all`),onClick:e=>{e.stopPropagation(),xn(En)},title:G.checked?h(`select_none`):h(`select_all`),type:`button`,children:G.checked?(0,p.jsx)(r,{size:10}):G.partial?(0,p.jsx)(d,{}):null}),h(`preview`),(0,p.jsx)(Ye,{children:W.length})]}),(0,p.jsx)(qe,{children:Tn.map(e=>{let t=e.items.map(e=>e.id),n=Sn(t);return(0,p.jsxs)(Je,{children:[(0,p.jsxs)(Ge,{children:[(0,p.jsx)(u,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?h(`select_none`):h(`select_all`),onClick:()=>xn(t),title:n.checked?h(`select_none`):h(`select_all`),type:`button`,children:n.checked?(0,p.jsx)(r,{size:10}):n.partial?(0,p.jsx)(d,{}):null}),h(e.label),(0,p.jsx)(Xe,{children:e.items.length}),(0,p.jsx)(ze,{})]}),(0,p.jsx)(Fe,{$size:s,children:e.items.map(Xn)})]},e.id)})})]})]})]}),un&&(0,p.jsx)(Ne,{items:zn,onClose:()=>dn(null),x:un.x,y:un.y}),(0,p.jsx)(we,{confirmLabel:h(P===`empty`?`empty_the_bin`:P===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:P===`empty`?T===`all`?h(`permanently_delete_every_recycle_bin_item_from_all_accounts_this_cannot_be_undone`):c(h,On.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):P===`purge`?h(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):c(h,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>F(null),onConfirm:()=>{P===`empty`?Nn():P===`purge`?Fn():Mn()},open:P!==null,title:h(P===`empty`?`empty_the_recycle_bin`:P===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){ln(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return at(`yafm.recycle.sort`,n),n})}}function _t(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return yt(e)}}function vt(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?ht.compare(String(e),String(t)):mt.compare(String(e),String(t))}function m(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function yt(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function bt({entry:e,size:t=18,near:n=!0}){let r=ye(n?e.originalPath:null,e.isDirectory,t>32);return(0,p.jsx)(y,{$size:t,children:r?(0,p.jsx)(`img`,{alt:``,height:t,src:r,width:t}):e.isDirectory?(0,p.jsx)(oe,{size:t}):(0,p.jsx)(o,{size:t})})}function h(e){let[t,n]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function xt({active:e}){let t=ie();return(0,p.jsxs)(tt,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,p.jsx)(rt,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function St({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:a,onShow:ee,onMenu:te}){let ne=(0,f.useRef)(null),o=h(ne),[s,re]=(0,f.useState)(!1),ie=!e.isDirectory&&e.hasContent&&o?e.contentPath||e.originalPath:null,ae=Se(ie,192,e.deleted),oe=ae!==null&&!s;return(0,p.jsxs)(We,{$busy:r&&!i,$current:i,$dim:!1,$image:oe,$selected:n,"data-search-block":`true`,onClick:a,onContextMenu:te,onDoubleClick:ee,ref:ne,title:e.originalPath||e.name,children:[(0,p.jsx)($e,{children:oe?(0,p.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>re(!0),src:ae}):(0,p.jsx)(Re,{children:(0,p.jsx)(bt,{entry:e,near:o,size:et(t)})})}),(0,p.jsxs)(v,{children:[(0,p.jsx)(Be,{children:e.name}),r&&(0,p.jsx)(xt,{active:i})]})]})}var Ct=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,wt=e.div`
    display: flex;
    align-items: center;
    height: 100%;
`,Tt=e(lt)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,Et=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Dt=e.div`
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
`,g=e.button`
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
`,Ot=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,kt=e.div`
    position: relative;
`,At=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,jt=e.div`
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
`,_=e.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mt=e(_)`
    display: flex;
    align-items: center;
    gap: 9px;
`,v=e(Ue)`
    user-select: none;
`,y=e.span`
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
`,Nt=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Pt=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Ft=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,It=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Lt=e.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Rt=e.button`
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
`,zt=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Bt=e.p`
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
`,Vt=e.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,Ht=e.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,Ut=e.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,Wt=e.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Gt=e.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Kt=e.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,qt=e.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,Jt=e.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{gt as RecycleView};