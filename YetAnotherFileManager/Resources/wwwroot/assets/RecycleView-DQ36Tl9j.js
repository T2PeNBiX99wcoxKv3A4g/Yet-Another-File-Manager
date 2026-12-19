import{Cn as e,Gt as t,On as n,P as r,Q as i,Tn as a,V as ee,Wt as te,_t as ne,et as o,gn as s,gt as re,hn as ie,it as ae,tt as oe,yn as se}from"./buttons-BdGfPVuI.js";import{A as ce,O as le,T as ue,U as c,g as de,rt as fe}from"./scrollbars-CzGyfq-P.js";import{A as pe,F as me,H as he,N as ge,R as _e,Tt as ve,d as ye,k as be,kt as xe,l as Se,t as Ce,u as we}from"./ConfirmDialog-CUK2PkD1.js";import{A as Te,i as l}from"./dialogs-CL2GoiIm.js";import{a as Ee,c as De,i as Oe,l as ke,n as Ae,r as je,s as Me,t as Ne}from"./grouping-Cvm7BS6h.js";import{C as Pe,E as Fe,T as Ie,_ as Le,a as Re,b as ze,d as Be,f as Ve,g as He,h as Ue,i as We,l as u,m as Ge,n as Ke,o as qe,p as Je,r as Ye,s as Xe,t as d,u as Ze,v as Qe,w as $e}from"./EntryTiles-BhIyuaD0.js";import{i as et,n as tt,o as nt,t as rt}from"./SelectMenu-CF9l4Igi.js";import{a as it,l as at,r as ot}from"./storage-DLiW4MCN.js";import{t as st}from"./textSearch-DvkZeKnF.js";import{n as ct,r as lt}from"./main-0UcSIGe8.js";var ut=fe();a();var f=n(a(),1),p=s(),dt=e=>(0,p.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,p.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,p.jsx)(`path`,{d:`M4 4v6h6`})]}),ft=38,pt=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),mt=new Intl.Collator(void 0,{sensitivity:`base`});function ht({onOpenLocation:e,find:n,columns:a,mode:o,gridSize:s,iconSize:fe,showPreview:ve,imageStripHeight:xe,onImageStripHeight:Le,onSearchMatches:ze,selectMatchesToken:He,onShowDetails:Ue,onPreviewChange:Qe,platform:$e,toolbarSlot:et,onStatusChange:pt,showHidden:mt=!1,dotfilesHidden:ht=!1}){let h=ie(),_=Ee(`recycle`),v=$e===`windows`,[y,Jt]=(0,f.useState)([]),[Yt,b]=(0,f.useState)([]),[Xt,x]=(0,f.useState)(!1),[Zt,S]=(0,f.useState)(null),[Qt,$t]=(0,f.useState)(!0),[C,w]=(0,f.useState)(!1),[en,tn]=(0,f.useState)(null),[T,nn]=(0,f.useState)(`current`),[rn,E]=(0,f.useState)(()=>new Set),[D,O]=(0,f.useState)(null),[an,k]=(0,f.useState)(null),A=(0,f.useRef)(null),[j,M]=(0,f.useState)(()=>new Set),[on,sn]=(0,f.useState)(null),[N,cn]=(0,f.useState)(()=>{let e=ot(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[ln,un]=(0,f.useState)(null),[P,F]=(0,f.useState)(null),[dn,fn]=(0,f.useState)(0),[pn,mn]=(0,f.useState)(600),I=(0,f.useRef)(T);I.current=T;let hn=(0,f.useRef)(0),L=Ie(xe,Le),gn=(0,f.useRef)(null),_n=(0,f.useRef)(null),vn=(0,f.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...a.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...a.includes(`deleted`)?[`150px`]:[],...a.includes(`size`)?[`90px`]:[],...a.includes(`type`)?[`80px`]:[],`58px`].join(` `),[a]),R=(0,f.useCallback)(async()=>{let e=T,t=++hn.current;$t(!0),tn(null);try{let n=await be(e);t===hn.current&&I.current===e&&Jt(n)}catch(n){t===hn.current&&I.current===e&&tn(ue(n))}finally{t===hn.current&&I.current===e&&$t(!1)}},[T]),z=(0,f.useCallback)(async()=>{let e=T;try{let t=await be(e);I.current===e&&Jt(t)}catch{}},[T]);(0,f.useEffect)(()=>{R()},[R]),(0,f.useEffect)(()=>{if(!se.available)return;let e=se.on(e=>{e.type===`recycle.changed`&&z()}),t=()=>void z();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[z]),(0,f.useEffect)(()=>de(`fs.recycle.progress`,e=>{(A.current===`empty`||A.current===`delete`)&&O({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,f.useEffect)(()=>{if(!se.available)return;let e=!0,t;return me().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||z()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[z]),(0,f.useEffect)(()=>{let e=_n.current;if(!e)return;let t=()=>mn(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,f.useEffect)(()=>{M(new Set),b([]),x(!1),S(null)},[T]),(0,f.useEffect)(()=>{M(e=>{let t=new Set(y.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[y]);let B=(0,f.useMemo)(()=>{let e=new Set(y.map(e=>e.id)),t=[...y,...Yt.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,gt(e,N.column));return t.sort((e,t)=>{let r=_t(n.get(e),n.get(t),N.column);return N.descending?-r:r})},[y,Yt,N]),V=(0,f.useMemo)(()=>mt?B:B.filter(e=>!e.isHidden&&!(ht&&e.name.startsWith(`.`))),[B,ht,mt]);(0,f.useEffect)(()=>{M(e=>{let t=new Set(V.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[V]);let H=(0,f.useMemo)(()=>!n?.open||n.query.trim().length===0?V:V.filter(e=>at(e.name,n)||at(e.originalPath,n)),[V,n?.open,n?.query,n?.matchCase,n?.regex]),yn=n?.open&&n.query.trim().length>0?H.length===0:V.length===0,bn=(0,f.useCallback)(e=>{M(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),xn=e=>{let t=e.reduce((e,t)=>e+ +!!j.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},Sn=(0,f.useMemo)(()=>V.some(e=>!e.isDirectory&&e.hasContent&&ke(e.name)),[V]),U=Fe(ve&&o===`list`&&Sn),W=(0,f.useMemo)(()=>ve||U.mounted?V.filter(e=>!e.isDirectory&&e.hasContent&&ke(e.name)):[],[V,ve,U.mounted]),Cn=(0,f.useMemo)(()=>je(V,Ne,e=>e),[V]),wn=(0,f.useMemo)(()=>je(W,Ae,e=>e),[W]),Tn=(0,f.useMemo)(()=>W.map(e=>e.id),[W]),G=xn(Tn),En=(0,f.useRef)(null);st(En,n??null,`[data-search-block]`,ze??(()=>void 0),[V]),(0,f.useEffect)(()=>{M(new Set)},[n?.open,n?.query,n?.matchCase,n?.regex]),(0,f.useEffect)(()=>{He&&M(new Set(H.map(e=>e.id)))},[He]);let K=(0,f.useMemo)(()=>V.filter(e=>j.has(e.id)),[V,j]),Dn=(0,f.useMemo)(()=>T===`orphans`?[]:B.filter(e=>!e.isOrphan&&(T===`all`||e.removable)),[B,T]),q=K.filter(e=>T!==`orphans`&&!e.isOrphan&&e.hasContent&&(T===`all`||e.removable)),J=K.filter(e=>T===`orphans`?e.isOrphan:!e.isOrphan&&(T===`all`||e.removable)),On=(e,t)=>{let n=t.ctrlKey||t.metaKey;M(r=>{if(t.shiftKey&&on){let t=V.findIndex(e=>e.id===on),i=V.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),ee=Math.max(t,i);for(let t=a;t<=ee;t++)e.add(V[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),sn(e.id)},Y=(0,f.useCallback)(()=>M(new Set(H.map(e=>e.id))),[H]),X=H.length>0&&H.every(e=>j.has(e.id)),kn=(0,f.useCallback)(async e=>{if(e.length!==0){w(!0);try{let t=await _e(e);!t.ok&&!t.cancelled&&await l(c(h,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),M(new Set),t.ok?b(t=>t.filter(t=>!e.includes(t.id))):!t.cancelled&&T!==`current`&&(b([]),x(!1)),await R()}finally{w(!1)}}},[R,h,T]),An=(0,f.useCallback)(async()=>{await kn(q.map(e=>e.id))},[q,kn]),jn=(0,f.useCallback)(async()=>{let e=J.map(e=>e.id);if(F(null),e.length!==0){A.current=`delete`,k(`delete`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await Se(e);!t.ok&&!t.cancelled&&await l(c(h,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),M(new Set),t.ok?b(t=>t.filter(t=>!e.includes(t.id))):!t.cancelled&&T!==`current`&&(b([]),x(!1)),await R()}catch(e){await l(ue(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},[J,R,h,T]),Mn=async()=>{F(null);let e=Dn.map(e=>e.id);if(e.length!==0){A.current=`empty`,k(`empty`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{if(T===`all`){let e=await we();e.cancelled?S(h(`elevation_was_declined_nothing_was_removed`)):e.failed?S(h(`the_elevated_helper_could_not_produce_a_report_try_again`)):e.ok?(b([]),x(!1),S(null)):(b(e.remaining),x(e.remaining.length>0),S(e.remaining.length>0?`${h(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:h(`some_items_could_not_be_deleted`)))}else{let e=await ye(!1,!1),t=e.remaining??[];!e.ok&&e.failed&&await l(c(h,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),t.length>0?S(`${h(`some_items_could_not_be_deleted`)}
${t.map(e=>e.originalPath||e.id).join(`
`)}`):e.ok&&S(null)}M(new Set),await R()}catch(e){await l(ue(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},Nn=async()=>{if(!v||T===`current`)return;let e=T;w(!0),S(null);try{let t=await pe(e===`all`?`all`:`orphans`);if(I.current!==e)return;if(t.cancelled){S(h(`elevation_was_declined_protected_items_were_not_read`));return}if(t.failed){S(h(`the_elevated_helper_could_not_produce_a_report_try_again`));return}b(t.entries),x(!0)}finally{w(!1)}},Pn=async()=>{if(F(null),!v)return;let e=B.filter(e=>e.isOrphan).map(e=>e.id);A.current=`purge`,k(`purge`),E(new Set(e)),O(null),w(!0);try{let e=await ge();e.cancelled?S(h(`elevation_was_declined_nothing_was_removed`)):e.failed?S(h(`the_elevated_helper_could_not_produce_a_report_try_again`)):e.ok?(b([]),x(!1),S(null)):(b(e.remaining),x(e.remaining.length>0),S(e.remaining.length>0?`${h(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:h(`some_items_could_not_be_deleted`))),M(new Set),await R()}catch(e){S(ue(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}},Fn=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},In=e=>{De(e.originalPath)},Ln=(e,t)=>{e.preventDefault(),t&&!j.has(t.id)&&M(new Set([t.id])),un({x:e.clientX,y:e.clientY})};(0,f.useEffect)(()=>(Oe(`recycle`,j.size>0?(e,t)=>un({x:e,y:t}):null),()=>Oe(`recycle`,null)),[j]),(0,f.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),Y()):e.key===`delete`?(e.preventDefault(),J.length>0&&F(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),An()):e.key===`Escape`&&(M(new Set),un(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,An,Y]);let Rn=[...T===`orphans`?[]:[{label:h(`restore`),icon:(0,p.jsx)(dt,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void An()}],{label:h(`delete_permanently`),icon:(0,p.jsx)(te,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>F(`delete`)},{label:h(`properties`),icon:(0,p.jsx)(ae,{size:14}),disabled:K.length!==1||!v&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(v?he(e.id):Te([e.contentPath]))}},{label:h(`open_original_location`),icon:(0,p.jsx)(oe,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&Fn(e)}},{label:h(`copy_original_path`),icon:(0,p.jsx)(ee,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&In(e)}},{label:h(`select_all`),separatorBefore:!0,onSelect:Y}],Z=K.length>0?K[0]:null,zn=Z?{name:Z.name,path:Z.contentPath||Z.originalPath,isDirectory:Z.isDirectory,size:Z.size,modified:Z.deleted,fields:[{label:h(`type`),value:h(vt(Z))},{label:h(`original_location`),value:Z.originalPath||`—`},{label:h(`date_deleted`),value:ce(Z.deleted),time:Z.deleted},{label:h(`size`),value:Z.isDirectory?`—`:le(Z.size)},...Z.ownerName||Z.owner?[{label:h(`owner`),value:Z.ownerName??Z.owner??``}]:[],{label:h(`status`),value:Z.isOrphan?h(Z.hasContent?`record_missing`:`metadata_only`):Z.hasContent?h(`restorable`):h(`other_profile`)}]}:null,Bn=K.length>1?c(h,K.length,`k_1_item_selected`,`count_items_selected`):void 0,Vn=(0,f.useRef)(``);(0,f.useEffect)(()=>{let e=`${zn?.path??``}|${zn?.modified??0}|${Bn??``}`;Vn.current!==e&&(Vn.current=e,Qe?.(zn,Bn))},[zn,Bn,Qe]);let Hn=Qt?h(`reading`):c(h,V.length,`k_1_item`,`count_items`)+(j.size>0?` · ${h(`count_selected`,{count:j.size})}`:``);(0,f.useEffect)(()=>{pt?.(Hn)},[Hn,pt]);let Q=Math.max(ft,fe+20),Un=!(n?.open&&n.query.trim().length>0)&&V.length>80,Wn=Math.max(1,Math.ceil(Math.max(pn,Q*8)/Q)),Gn=Un?Math.min(Math.max(0,Math.floor(dn/Q)-4),Math.max(0,V.length-Wn)):0,Kn=Un?V.slice(Gn,Math.min(V.length,Gn+Wn+8)):V,qn=D?.id??null,Jn=e=>{let t=rn.has(e.id),n=t&&qn===e.id;return(0,p.jsxs)(At,{$active:n,$busy:t,$checked:j.has(e.id),$columns:vn,$height:Q,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>On(e,t),onContextMenu:t=>Ln(t,e),onDoubleClick:()=>{M(new Set([e.id])),sn(e.id),Ue?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,p.jsx)(Ze,{$checked:j.has(e.id),onClick:t=>{t.stopPropagation(),bn([e.id])},onDoubleClick:e=>e.stopPropagation(),title:j.has(e.id)?h(`deselect`):h(`select`),type:`button`,children:j.has(e.id)&&(0,p.jsx)(r,{size:10})}),(0,p.jsxs)(jt,{children:[(0,p.jsx)(yt,{entry:e,size:fe}),(0,p.jsx)(`span`,{children:e.name}),t&&(0,p.jsx)(bt,{active:n}),e.isOrphan&&(0,p.jsx)(tt,{tone:`amber`,children:h(e.hasContent?`record_missing`:`metadata_only`)}),T===`all`&&(e.ownerName||e.owner)&&(0,p.jsx)(tt,{title:e.owner??void 0,children:e.ownerName??e.owner}),T!==`all`&&e.owner&&(0,p.jsx)(tt,{title:e.owner,children:e.ownerName??h(`other_profile`)})]}),a.includes(`original`)&&(0,p.jsx)(Mt,{children:e.originalPath||`—`}),a.includes(`deleted`)&&(0,p.jsx)(Nt,{children:ce(e.deleted)}),a.includes(`size`)&&(0,p.jsx)(Pt,{children:e.isDirectory?`—`:le(e.size)}),a.includes(`type`)&&(0,p.jsx)(Ft,{children:h(vt(e))}),(0,p.jsxs)(It,{children:[T!==`orphans`&&!e.isOrphan&&e.hasContent&&(T===`all`||e.removable)&&(0,p.jsx)(Lt,{onClick:t=>{t.stopPropagation(),kn([e.id])},title:h(`restore_to_its_original_folder`),type:`button`,children:(0,p.jsx)(dt,{})}),(T===`orphans`?e.isOrphan:!e.isOrphan&&(T===`all`||e.removable))&&(0,p.jsx)(Lt,{$danger:!0,onClick:t=>{t.stopPropagation(),M(new Set([e.id])),F(`delete`)},title:e.isOrphan&&!e.hasContent?h(`remove_the_leftover_record`):h(`delete_permanently`),type:`button`,children:(0,p.jsx)(te,{size:13})})]})]},e.id)},Yn=e=>{let t=rn.has(e.id);return(0,p.jsx)(xt,{active:t&&qn===e.id,deleting:t,entry:e,gridSize:s,onMenu:t=>Ln(t,e),onSelect:t=>On(e,t),onShow:()=>{M(new Set([e.id])),sn(e.id),Ue?.()},selected:j.has(e.id)},e.id)},Xn=!!(D&&D.filesTotal&&D.filesTotal>0),Zn=Xn?Math.min(100,(D?.filesDone??0)/(D?.filesTotal??1)*100):D&&D.total>0?Math.min(100,D.done/D.total*100):0,Qn=an===`purge`||!D||!Xn&&D.total===0;return(0,p.jsxs)(St,{ref:gn,onContextMenu:e=>Ln(e),children:[et&&(0,ut.createPortal)((0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(lt,{}),(0,p.jsx)(Ct,{children:(0,p.jsx)(rt,{icon:(0,p.jsx)(i,{size:16}),onChange:e=>nn(e===`all`?`all`:e===`orphans`?`orphans`:`current`),options:[{value:`current`,label:h(`recycle_view_current`)},{value:`all`,label:h(`recycle_view_all`)},{value:`orphans`,label:h(`recycle_view_orphans`)}],tooltip:h(T===`current`?`recycle_view_current`:T===`all`?`recycle_view_all`:`recycle_view_orphans`),value:T})}),v&&T!==`current`&&(0,p.jsx)(ct,{disabled:C||Xt,onClick:()=>void Nn(),title:h(Xt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,p.jsx)(re,{size:16})}),T!==`orphans`&&(0,p.jsx)(ct,{disabled:C||q.length===0,onClick:()=>void An(),title:h(`restore`),type:`button`,children:(0,p.jsx)(dt,{height:16,width:16})}),(0,p.jsx)(wt,{disabled:C||J.length===0,onClick:()=>F(`delete`),title:h(`delete`),type:`button`,children:(0,p.jsx)(te,{size:16})}),_.available&&(0,p.jsx)(ct,{onClick:e=>_.open(e.clientX,e.clientY),title:h(`selection_menu`),type:`button`,children:(0,p.jsx)(ne,{size:16})}),T===`orphans`?v&&(0,p.jsx)(wt,{disabled:C,onClick:()=>F(`purge`),title:h(`delete_every_orphan`),type:`button`,children:(0,p.jsx)(t,{size:16})}):(0,p.jsx)(wt,{disabled:C||T!==`all`&&Dn.length===0,onClick:()=>F(`empty`),title:h(T===`all`?`empty_all_recycle_bins`:`empty`),type:`button`,children:(0,p.jsx)(t,{size:16})})]}),et),an&&(0,p.jsxs)(Bt,{children:[(0,p.jsx)(nt,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,p.jsxs)(Vt,{children:[(0,p.jsxs)(Ht,{children:[(0,p.jsx)(`span`,{children:h(an===`purge`?`purging_orphaned_recycle_bin_records`:an===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),D&&(0,p.jsxs)(Ut,{children:[`${D.done} / ${D.total}`,Xn?` · ${D.filesDone??0} / ${D.filesTotal??0}`:``]}),D?.name&&(0,p.jsx)(Wt,{children:D.name})]}),(0,p.jsx)(Gt,{children:(0,p.jsx)(Kt,{$indeterminate:Qn,$percent:Zn})})]})]}),Zt&&(0,p.jsx)(zt,{children:Zt}),en&&(0,p.jsx)(qt,{children:en}),!en&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Rt,{ref:En,children:o===`grid`?(0,p.jsxs)(Ke,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},children:[V.length>0&&(0,p.jsxs)(Xe,{children:[(0,p.jsx)(u,{$checked:X,$partial:!X&&j.size>0,"aria-label":h(X?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),X?M(new Set):Y()},title:h(X?`select_none`:`select_all`),type:`button`,children:X?(0,p.jsx)(r,{size:10}):j.size>0?(0,p.jsx)(d,{}):null}),(0,p.jsx)(`span`,{children:h(X?`select_none`:`select_all`)})]}),!Qt&&yn&&(0,p.jsx)(qt,{children:n?.open&&n.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),Cn.map(e=>{let t=e.items.map(e=>e.id),n=xn(t);return(0,p.jsxs)(qe,{children:[(0,p.jsxs)(We,{children:[(0,p.jsx)(u,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?h(`select_none`):h(`select_all`),onClick:()=>bn(t),title:n.checked?h(`select_none`):h(`select_all`),type:`button`,children:n.checked?(0,p.jsx)(r,{size:10}):n.partial?(0,p.jsx)(d,{}):null}),h(e.label),(0,p.jsx)(Ye,{children:e.items.length}),(0,p.jsx)(Re,{})]}),(0,p.jsx)(Pe,{$size:s,children:e.items.map(Yn)})]},e.id)})]}):(0,p.jsxs)(Tt,{children:[(0,p.jsxs)(Et,{$columns:vn,children:[(0,p.jsx)(u,{$checked:X,$partial:!X&&j.size>0,onClick:()=>X?M(new Set):Y(),title:h(X?`select_none`:`select_all`),type:`button`,children:X?(0,p.jsx)(r,{size:10}):j.size>0&&(0,p.jsx)(d,{})}),(0,p.jsxs)(g,{onClick:()=>$(`name`),type:`button`,children:[h(`name`),m(N,`name`)]}),a.includes(`original`)&&(0,p.jsxs)(g,{onClick:()=>$(`original`),type:`button`,children:[h(`original_location`),m(N,`original`)]}),a.includes(`deleted`)&&(0,p.jsxs)(g,{onClick:()=>$(`deleted`),type:`button`,children:[h(`date_deleted`),m(N,`deleted`)]}),a.includes(`size`)&&(0,p.jsxs)(g,{onClick:()=>$(`size`),type:`button`,children:[h(`size`),m(N,`size`)]}),a.includes(`type`)&&(0,p.jsxs)(g,{onClick:()=>$(`type`),type:`button`,children:[h(`type`),m(N,`type`)]}),(0,p.jsx)(`span`,{})]}),(0,p.jsxs)(Dt,{onScroll:e=>fn(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&M(new Set)},ref:_n,children:[!Qt&&yn&&(0,p.jsx)(qt,{children:n?.open&&n.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),Un?(0,p.jsx)(Ot,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},style:{height:V.length*Q},children:(0,p.jsx)(kt,{style:{transform:`translateY(${Gn*Q}px)`},children:Kn.map(Jn)})}):Kn.map(Jn)]})]})}),U.mounted&&W.length>0&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Be,{$open:U.expanded,onDoubleClick:L.reset,onPointerDown:L.onPointerDown,onPointerMove:L.onPointerMove,onPointerUp:L.onPointerUp,title:h(`drag_to_resize_double_click_to_reset`)}),(0,p.jsxs)(Ve,{$dragging:L.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":L.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?L.height:0},children:[(0,p.jsxs)(Ge,{children:[Tn.length>0&&(0,p.jsx)(u,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?h(`select_none`):h(`select_all`),onClick:e=>{e.stopPropagation(),bn(Tn)},title:G.checked?h(`select_none`):h(`select_all`),type:`button`,children:G.checked?(0,p.jsx)(r,{size:10}):G.partial?(0,p.jsx)(d,{}):null}),h(`preview`),(0,p.jsx)(Je,{children:W.length})]}),(0,p.jsx)(Ke,{children:wn.map(e=>{let t=e.items.map(e=>e.id),n=xn(t);return(0,p.jsxs)(qe,{children:[(0,p.jsxs)(We,{children:[(0,p.jsx)(u,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?h(`select_none`):h(`select_all`),onClick:()=>bn(t),title:n.checked?h(`select_none`):h(`select_all`),type:`button`,children:n.checked?(0,p.jsx)(r,{size:10}):n.partial?(0,p.jsx)(d,{}):null}),h(e.label),(0,p.jsx)(Ye,{children:e.items.length}),(0,p.jsx)(Re,{})]}),(0,p.jsx)(Pe,{$size:s,children:e.items.map(Yn)})]},e.id)})})]})]})]}),ln&&(0,p.jsx)(Me,{items:Rn,onClose:()=>un(null),x:ln.x,y:ln.y}),(0,p.jsx)(Ce,{confirmLabel:h(P===`empty`?`empty_the_bin`:P===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:P===`empty`?T===`all`?h(`permanently_delete_every_recycle_bin_item_from_all_accounts_this_cannot_be_undone`):c(h,Dn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):P===`purge`?h(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):c(h,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>F(null),onConfirm:()=>{P===`empty`?Mn():P===`purge`?Pn():jn()},open:P!==null,title:h(P===`empty`?`empty_the_recycle_bin`:P===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){cn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return it(`yafm.recycle.sort`,n),n})}}function gt(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return vt(e)}}function _t(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?mt.compare(String(e),String(t)):pt.compare(String(e),String(t))}function m(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function vt(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function yt({entry:e,size:t=18,near:n=!0}){let r=ve(n?e.originalPath:null,e.isDirectory,t>32);return(0,p.jsx)(y,{$size:t,children:r?(0,p.jsx)(`img`,{alt:``,height:t,src:r,width:t}):e.isDirectory?(0,p.jsx)(oe,{size:t}):(0,p.jsx)(o,{size:t})})}function h(e){let[t,n]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function bt({active:e}){let t=ie();return(0,p.jsxs)(et,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,p.jsx)(nt,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function xt({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:a,onShow:ee,onMenu:te}){let ne=(0,f.useRef)(null),o=h(ne),[s,re]=(0,f.useState)(!1),ie=!e.isDirectory&&e.hasContent&&o?e.contentPath||e.originalPath:null,ae=xe(ie,192,e.deleted),oe=ae!==null&&!s;return(0,p.jsxs)(Ue,{$busy:r&&!i,$current:i,$dim:!1,$image:oe,$selected:n,"data-search-block":`true`,onClick:a,onContextMenu:te,onDoubleClick:ee,ref:ne,title:e.originalPath||e.name,children:[(0,p.jsx)(Qe,{children:oe?(0,p.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>re(!0),src:ae}):(0,p.jsx)(Le,{children:(0,p.jsx)(yt,{entry:e,near:o,size:$e(t)})})}),(0,p.jsxs)(v,{children:[(0,p.jsx)(ze,{children:e.name}),r&&(0,p.jsx)(bt,{active:i})]})]})}var St=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Ct=e.div`
    display: flex;
    align-items: center;
    height: 100%;
`,wt=e(ct)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,Tt=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Et=e.div`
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
`,Dt=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,Ot=e.div`
    position: relative;
`,kt=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,At=e.div`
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
`,jt=e(_)`
    display: flex;
    align-items: center;
    gap: 9px;
`,v=e(He)`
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
`,Mt=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Nt=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Pt=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Ft=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,It=e.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Lt=e.button`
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
`,Rt=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,zt=e.p`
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
`,Bt=e.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,Vt=e.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,Ht=e.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,Ut=e.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Wt=e.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gt=e.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,Kt=e.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,qt=e.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{ht as RecycleView};