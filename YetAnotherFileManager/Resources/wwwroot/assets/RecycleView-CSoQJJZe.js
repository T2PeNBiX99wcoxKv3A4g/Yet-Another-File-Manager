import{Cn as e,Gt as t,On as n,P as r,Q as i,Tn as a,V as ee,Wt as te,X as ne,_t as re,et as ie,gn as o,gt as ae,hn as oe,it as se,tt as ce,yn as le}from"./buttons-BdGfPVuI.js";import{A as ue,O as de,T as fe,U as s,g as pe,rt as me}from"./scrollbars-CzGyfq-P.js";import{L as he,M as ge,Ot as _e,P as ve,T as ye,V as be,k as xe,l as Se,t as Ce,u as we,wt as Te}from"./ConfirmDialog-W6fN73jP.js";import{A as Ee,i as c}from"./dialogs-CyvsYqUq.js";import{a as De,c as Oe,i as ke,l as Ae,n as je,r as Me,s as Ne,t as Pe}from"./grouping-WZfzXjLQ.js";import{C as Fe,E as Ie,T as Le,_ as Re,a as ze,b as Be,d as Ve,f as He,g as Ue,h as We,i as Ge,l,m as Ke,n as qe,o as Je,p as Ye,r as Xe,s as Ze,t as u,u as Qe,v as $e,w as et}from"./EntryTiles-BHygcTby.js";import{a as tt,r as nt,t as rt}from"./atoms-CCyGdX2b.js";import{a as it,l as at,r as ot}from"./storage-DLiW4MCN.js";import{t as st}from"./textSearch-DvkZeKnF.js";import{n as d,r as ct}from"./main-CtqiWEdq.js";var lt=me();a();var f=n(a(),1),p=o(),ut=e=>(0,p.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,p.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,p.jsx)(`path`,{d:`M4 4v6h6`})]}),dt=38,ft=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),pt=new Intl.Collator(void 0,{sensitivity:`base`});function mt({onOpenLocation:e,find:n,columns:a,mode:ie,gridSize:o,iconSize:me,showPreview:_e,imageStripHeight:Te,onImageStripHeight:Re,onSearchMatches:Be,selectMatchesToken:Ue,onShowDetails:We,onPreviewChange:$e,platform:et,toolbarSlot:nt,onStatusChange:ft,showHidden:pt=!1,dotfilesHidden:mt=!1}){let h=oe(),_=De(`recycle`),v=et===`windows`,[y,qt]=(0,f.useState)([]),[Jt,b]=(0,f.useState)([]),[Yt,x]=(0,f.useState)(!1),[Xt,S]=(0,f.useState)(null),[Zt,Qt]=(0,f.useState)(!0),[C,w]=(0,f.useState)(!1),[$t,en]=(0,f.useState)(null),[T,tn]=(0,f.useState)(!1),[nn,E]=(0,f.useState)(()=>new Set),[D,O]=(0,f.useState)(null),[rn,k]=(0,f.useState)(null),A=(0,f.useRef)(null),[j,M]=(0,f.useState)(()=>new Set),[an,on]=(0,f.useState)(null),[N,sn]=(0,f.useState)(()=>{let e=ot(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[cn,P]=(0,f.useState)(null),[F,I]=(0,f.useState)(null),[ln,un]=(0,f.useState)(0),[dn,fn]=(0,f.useState)(600),L=Le(Te,Re),pn=(0,f.useRef)(null),mn=(0,f.useRef)(null),hn=(0,f.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...a.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...a.includes(`deleted`)?[`150px`]:[],...a.includes(`size`)?[`90px`]:[],...a.includes(`type`)?[`80px`]:[],`58px`].join(` `),[a]),R=(0,f.useCallback)(async()=>{Qt(!0),en(null);try{qt(await xe(T))}catch(e){en(fe(e))}finally{Qt(!1)}},[T]),z=(0,f.useCallback)(async()=>{try{qt(await xe(T))}catch{}},[T]);(0,f.useEffect)(()=>{R()},[R]),(0,f.useEffect)(()=>{if(!le.available)return;let e=le.on(e=>{e.type===`recycle.changed`&&z()}),t=()=>void z();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[z]),(0,f.useEffect)(()=>pe(`fs.recycle.progress`,e=>{(A.current===`empty`||A.current===`delete`)&&O({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,f.useEffect)(()=>{if(!le.available)return;let e=!0,t;return ve().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||z()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[z]),(0,f.useEffect)(()=>{let e=mn.current;if(!e)return;let t=()=>fn(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,f.useEffect)(()=>{T||(b([]),x(!1),S(null))},[T]),(0,f.useEffect)(()=>{M(e=>{let t=new Set(y.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[y]);let B=(0,f.useMemo)(()=>{let e=new Set(y.map(e=>e.id)),t=[...y,...Jt.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,ht(e,N.column));return t.sort((e,t)=>{let r=gt(n.get(e),n.get(t),N.column);return N.descending?-r:r})},[y,Jt,N]),V=(0,f.useMemo)(()=>pt?B:B.filter(e=>!e.isHidden&&!(mt&&e.name.startsWith(`.`))),[B,mt,pt]);(0,f.useEffect)(()=>{M(e=>{let t=new Set(V.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[V]);let H=(0,f.useMemo)(()=>!n?.open||n.query.trim().length===0?V:V.filter(e=>at(e.name,n)||at(e.originalPath,n)),[V,n?.open,n?.query,n?.matchCase,n?.regex]),gn=n?.open&&n.query.trim().length>0?H.length===0:V.length===0,_n=(0,f.useCallback)(e=>{M(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),vn=e=>{let t=e.reduce((e,t)=>e+ +!!j.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},yn=(0,f.useMemo)(()=>V.some(e=>!e.isDirectory&&e.hasContent&&Ae(e.name)),[V]),U=Ie(_e&&ie===`list`&&yn),W=(0,f.useMemo)(()=>_e||U.mounted?V.filter(e=>!e.isDirectory&&e.hasContent&&Ae(e.name)):[],[V,_e,U.mounted]),bn=(0,f.useMemo)(()=>Me(V,Pe,e=>e),[V]),xn=(0,f.useMemo)(()=>Me(W,je,e=>e),[W]),Sn=(0,f.useMemo)(()=>W.map(e=>e.id),[W]),G=vn(Sn),Cn=(0,f.useRef)(null);st(Cn,n??null,`[data-search-block]`,Be??(()=>void 0),[V]),(0,f.useEffect)(()=>{M(new Set)},[n?.open,n?.query,n?.matchCase,n?.regex]),(0,f.useEffect)(()=>{Ue&&M(new Set(H.map(e=>e.id)))},[Ue]);let K=(0,f.useMemo)(()=>V.filter(e=>j.has(e.id)),[V,j]),wn=T&&v&&Yt&&Jt.some(e=>e.isOrphan&&!e.removable),Tn=(0,f.useMemo)(()=>B.filter(e=>e.removable||wn&&e.isOrphan),[wn,B]),q=K.filter(e=>e.removable&&!e.isOrphan),J=K.filter(e=>e.removable),En=(e,t)=>{let n=t.ctrlKey||t.metaKey;M(r=>{if(t.shiftKey&&an){let t=V.findIndex(e=>e.id===an),i=V.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),ee=Math.max(t,i);for(let t=a;t<=ee;t++)e.add(V[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),on(e.id)},Y=(0,f.useCallback)(()=>M(new Set(H.map(e=>e.id))),[H]),X=H.length>0&&H.every(e=>j.has(e.id)),Dn=(0,f.useCallback)(async()=>{let e=q.map(e=>e.id);if(e.length!==0){w(!0);try{let t=await he(e);!t.ok&&!t.cancelled&&await c(s(h,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),M(new Set),await R()}finally{w(!1)}}},[R,q,h]),On=(0,f.useCallback)(async()=>{let e=J.map(e=>e.id);if(I(null),e.length!==0){A.current=`delete`,k(`delete`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await Se(e);!t.ok&&!t.cancelled&&await c(s(h,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),M(new Set),await R()}catch(e){await c(fe(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},[J,R,h]),kn=async()=>{I(null);let e=wn,t=Tn.map(e=>e.id);A.current=`empty`,k(`empty`),E(new Set(t)),O({done:0,total:t.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await we(T,e),n=t.remaining??[];if(!t.ok&&t.failed&&await c(s(h,t.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:t.failed})),n.length>0){if(e){let e=n.filter(e=>!e.removable);b(e),x(e.length>0)}S(`${h(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`)}else e&&t.ok&&(b([]),x(!1),S(null));M(new Set),await R()}catch(e){await c(fe(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}},An=async()=>{if(v){w(!0),S(null);try{let e=await ye();if(e.cancelled){S(`Elevation was declined — nothing was read.`);return}if(e.failed){S(`The elevated helper could not produce a report. Try again.`);return}b(e.entries),x(!0)}finally{w(!1)}}},jn=async()=>{if(!v)return;let e=B.filter(e=>e.isOrphan).map(e=>e.id);A.current=`purge`,k(`purge`),E(new Set(e)),O(null),w(!0),I(null);try{let e=await ge();e.cancelled?S(`Elevation was declined — nothing was removed.`):e.failed?S(`The elevated helper could not produce a report. Try again.`):e.ok?(b([]),x(!1),S(null)):(b(e.remaining),x(e.remaining.length>0),S(e.remaining.length>0?`${h(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:h(`some_items_could_not_be_deleted`))),await R()}catch(e){S(fe(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}},Mn=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},Nn=e=>{Oe(e.originalPath)},Pn=(e,t)=>{e.preventDefault(),t&&!j.has(t.id)&&M(new Set([t.id])),P({x:e.clientX,y:e.clientY})};(0,f.useEffect)(()=>(ke(`recycle`,j.size>0?(e,t)=>P({x:e,y:t}):null),()=>ke(`recycle`,null)),[j]),(0,f.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),Y()):e.key===`delete`?(e.preventDefault(),J.length>0&&I(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),Dn()):e.key===`Escape`&&(M(new Set),P(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,Dn,Y]);let Fn=[{label:h(`restore`),icon:(0,p.jsx)(ut,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void Dn()},{label:h(`delete_permanently`),icon:(0,p.jsx)(te,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>I(`delete`)},{label:h(`properties`),icon:(0,p.jsx)(se,{size:14}),disabled:K.length!==1||!v&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(v?be(e.id):Ee([e.contentPath]))}},{label:h(`open_original_location`),icon:(0,p.jsx)(ce,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&Mn(e)}},{label:h(`copy_original_path`),icon:(0,p.jsx)(ee,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&Nn(e)}},{label:h(`select_all`),separatorBefore:!0,onSelect:Y}],Z=K.length>0?K[0]:null,In=Z?{name:Z.name,path:Z.contentPath||Z.originalPath,isDirectory:Z.isDirectory,size:Z.size,modified:Z.deleted,fields:[{label:h(`type`),value:h(_t(Z))},{label:h(`original_location`),value:Z.originalPath||`—`},{label:h(`date_deleted`),value:ue(Z.deleted),time:Z.deleted},{label:h(`size`),value:Z.isDirectory?`—`:de(Z.size)},...Z.owner?[{label:h(`owner`),value:Z.owner}]:[],{label:h(`status`),value:Z.isOrphan?h(Z.hasContent?`record_missing`:`metadata_only`):Z.removable?h(`restorable`):h(`other_profile`)}]}:null,Ln=K.length>1?s(h,K.length,`k_1_item_selected`,`count_items_selected`):void 0,Rn=(0,f.useRef)(``);(0,f.useEffect)(()=>{let e=`${In?.path??``}|${In?.modified??0}|${Ln??``}`;Rn.current!==e&&(Rn.current=e,$e?.(In,Ln))},[In,Ln,$e]);let zn=Zt?h(`reading`):s(h,V.length,`k_1_item`,`count_items`)+(j.size>0?` · ${h(`count_selected`,{count:j.size})}`:``);(0,f.useEffect)(()=>{ft?.(zn)},[zn,ft]);let Q=Math.max(dt,me+20),Bn=!(n?.open&&n.query.trim().length>0)&&V.length>80,Vn=Math.max(1,Math.ceil(Math.max(dn,Q*8)/Q)),Hn=Bn?Math.min(Math.max(0,Math.floor(ln/Q)-4),Math.max(0,V.length-Vn)):0,Un=Bn?V.slice(Hn,Math.min(V.length,Hn+Vn+8)):V,Wn=D?.id??null,Gn=e=>{let t=nn.has(e.id),n=t&&Wn===e.id;return(0,p.jsxs)(kt,{$active:n,$busy:t,$checked:j.has(e.id),$columns:hn,$height:Q,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>En(e,t),onContextMenu:t=>Pn(t,e),onDoubleClick:()=>{M(new Set([e.id])),on(e.id),We?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,p.jsx)(Qe,{$checked:j.has(e.id),onClick:t=>{t.stopPropagation(),_n([e.id])},onDoubleClick:e=>e.stopPropagation(),title:j.has(e.id)?h(`deselect`):h(`select`),type:`button`,children:j.has(e.id)&&(0,p.jsx)(r,{size:10})}),(0,p.jsxs)(At,{children:[(0,p.jsx)(vt,{entry:e,size:me}),(0,p.jsx)(`span`,{children:e.name}),t&&(0,p.jsx)(yt,{active:n}),e.isOrphan&&(0,p.jsx)(rt,{tone:`amber`,children:h(e.hasContent?`record_missing`:`metadata_only`)}),e.owner&&(0,p.jsx)(rt,{children:h(`other_profile`)})]}),a.includes(`original`)&&(0,p.jsx)(jt,{children:e.originalPath||`—`}),a.includes(`deleted`)&&(0,p.jsx)(Mt,{children:ue(e.deleted)}),a.includes(`size`)&&(0,p.jsx)(Nt,{children:e.isDirectory?`—`:de(e.size)}),a.includes(`type`)&&(0,p.jsx)(Pt,{children:h(_t(e))}),(0,p.jsxs)(Ft,{children:[e.removable&&!e.isOrphan&&(0,p.jsx)(It,{onClick:t=>{t.stopPropagation(),he([e.id]).then(R)},title:h(`restore_to_its_original_folder`),type:`button`,children:(0,p.jsx)(ut,{})}),e.removable&&(0,p.jsx)(It,{$danger:!0,onClick:t=>{t.stopPropagation(),M(new Set([e.id])),I(`delete`)},title:e.isOrphan&&!e.hasContent?h(`remove_the_leftover_record`):h(`delete_permanently`),type:`button`,children:(0,p.jsx)(te,{size:13})})]})]},e.id)},Kn=e=>{let t=nn.has(e.id);return(0,p.jsx)(bt,{active:t&&Wn===e.id,deleting:t,entry:e,gridSize:o,onMenu:t=>Pn(t,e),onSelect:t=>En(e,t),onShow:()=>{M(new Set([e.id])),on(e.id),We?.()},selected:j.has(e.id)},e.id)},qn=!!(D&&D.filesTotal&&D.filesTotal>0),Jn=qn?Math.min(100,(D?.filesDone??0)/(D?.filesTotal??1)*100):D&&D.total>0?Math.min(100,D.done/D.total*100):0,Yn=rn===`purge`||!D||!qn&&D.total===0;return(0,p.jsxs)(xt,{ref:pn,onContextMenu:e=>Pn(e),children:[nt&&(0,lt.createPortal)((0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(ct,{}),(0,p.jsx)(St,{$on:T,onClick:()=>tn(e=>!e),title:h(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,p.jsx)(i,{size:16})}),T&&v&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(d,{disabled:C||Yt,onClick:()=>void An(),title:h(Yt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,p.jsx)(ae,{size:16})}),Yt&&Jt.length>0&&(0,p.jsx)(Ct,{disabled:C,onClick:()=>I(`purge`),title:h(`delete_every_orphan`),type:`button`,children:(0,p.jsx)(ne,{size:16})})]}),(0,p.jsx)(d,{disabled:C||q.length===0,onClick:()=>void Dn(),title:h(`restore`),type:`button`,children:(0,p.jsx)(ut,{height:16,width:16})}),(0,p.jsx)(Ct,{disabled:C||J.length===0,onClick:()=>I(`delete`),title:h(`delete`),type:`button`,children:(0,p.jsx)(te,{size:16})}),(0,p.jsx)(Ct,{disabled:C||Tn.length===0,onClick:()=>I(`empty`),title:h(`empty`),type:`button`,children:(0,p.jsx)(t,{size:16})}),_.available&&(0,p.jsx)(d,{onClick:e=>_.open(e.clientX,e.clientY),title:h(`selection_menu`),type:`button`,children:(0,p.jsx)(re,{size:16})})]}),nt),rn&&(0,p.jsxs)(zt,{children:[(0,p.jsx)(tt,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,p.jsxs)(Bt,{children:[(0,p.jsxs)(Vt,{children:[(0,p.jsx)(`span`,{children:h(rn===`purge`?`purging_orphaned_recycle_bin_records`:rn===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),D&&(0,p.jsxs)(Ht,{children:[`${D.done} / ${D.total}`,qn?` · ${D.filesDone??0} / ${D.filesTotal??0}`:``]}),D?.name&&(0,p.jsx)(Ut,{children:D.name})]}),(0,p.jsx)(Wt,{children:(0,p.jsx)(Gt,{$indeterminate:Yn,$percent:Jn})})]})]}),Xt&&(0,p.jsx)(Rt,{children:Xt}),$t&&(0,p.jsx)(Kt,{children:$t}),!$t&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Lt,{ref:Cn,children:ie===`grid`?(0,p.jsxs)(qe,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},children:[V.length>0&&(0,p.jsxs)(Ze,{children:[(0,p.jsx)(l,{$checked:X,$partial:!X&&j.size>0,"aria-label":h(X?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),X?M(new Set):Y()},title:h(X?`select_none`:`select_all`),type:`button`,children:X?(0,p.jsx)(r,{size:10}):j.size>0?(0,p.jsx)(u,{}):null}),(0,p.jsx)(`span`,{children:h(X?`select_none`:`select_all`)})]}),!Zt&&gn&&(0,p.jsx)(Kt,{children:n?.open&&n.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),bn.map(e=>{let t=e.items.map(e=>e.id),n=vn(t);return(0,p.jsxs)(Je,{children:[(0,p.jsxs)(Ge,{children:[(0,p.jsx)(l,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?h(`select_none`):h(`select_all`),onClick:()=>_n(t),title:n.checked?h(`select_none`):h(`select_all`),type:`button`,children:n.checked?(0,p.jsx)(r,{size:10}):n.partial?(0,p.jsx)(u,{}):null}),h(e.label),(0,p.jsx)(Xe,{children:e.items.length}),(0,p.jsx)(ze,{})]}),(0,p.jsx)(Fe,{$size:o,children:e.items.map(Kn)})]},e.id)})]}):(0,p.jsxs)(wt,{children:[(0,p.jsxs)(Tt,{$columns:hn,children:[(0,p.jsx)(l,{$checked:X,$partial:!X&&j.size>0,onClick:()=>X?M(new Set):Y(),title:h(X?`select_none`:`select_all`),type:`button`,children:X?(0,p.jsx)(r,{size:10}):j.size>0&&(0,p.jsx)(u,{})}),(0,p.jsxs)(g,{onClick:()=>$(`name`),type:`button`,children:[h(`name`),m(N,`name`)]}),a.includes(`original`)&&(0,p.jsxs)(g,{onClick:()=>$(`original`),type:`button`,children:[h(`original_location`),m(N,`original`)]}),a.includes(`deleted`)&&(0,p.jsxs)(g,{onClick:()=>$(`deleted`),type:`button`,children:[h(`date_deleted`),m(N,`deleted`)]}),a.includes(`size`)&&(0,p.jsxs)(g,{onClick:()=>$(`size`),type:`button`,children:[h(`size`),m(N,`size`)]}),a.includes(`type`)&&(0,p.jsxs)(g,{onClick:()=>$(`type`),type:`button`,children:[h(`type`),m(N,`type`)]}),(0,p.jsx)(`span`,{})]}),(0,p.jsxs)(Et,{onScroll:e=>un(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&M(new Set)},ref:mn,children:[!Zt&&gn&&(0,p.jsx)(Kt,{children:n?.open&&n.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),Bn?(0,p.jsx)(Dt,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},style:{height:V.length*Q},children:(0,p.jsx)(Ot,{style:{transform:`translateY(${Hn*Q}px)`},children:Un.map(Gn)})}):Un.map(Gn)]})]})}),U.mounted&&W.length>0&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Ve,{$open:U.expanded,onDoubleClick:L.reset,onPointerDown:L.onPointerDown,onPointerMove:L.onPointerMove,onPointerUp:L.onPointerUp,title:h(`drag_to_resize_double_click_to_reset`)}),(0,p.jsxs)(He,{$dragging:L.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":L.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?L.height:0},children:[(0,p.jsxs)(Ke,{children:[Sn.length>0&&(0,p.jsx)(l,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?h(`select_none`):h(`select_all`),onClick:e=>{e.stopPropagation(),_n(Sn)},title:G.checked?h(`select_none`):h(`select_all`),type:`button`,children:G.checked?(0,p.jsx)(r,{size:10}):G.partial?(0,p.jsx)(u,{}):null}),h(`preview`),(0,p.jsx)(Ye,{children:W.length})]}),(0,p.jsx)(qe,{children:xn.map(e=>{let t=e.items.map(e=>e.id),n=vn(t);return(0,p.jsxs)(Je,{children:[(0,p.jsxs)(Ge,{children:[(0,p.jsx)(l,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?h(`select_none`):h(`select_all`),onClick:()=>_n(t),title:n.checked?h(`select_none`):h(`select_all`),type:`button`,children:n.checked?(0,p.jsx)(r,{size:10}):n.partial?(0,p.jsx)(u,{}):null}),h(e.label),(0,p.jsx)(Xe,{children:e.items.length}),(0,p.jsx)(ze,{})]}),(0,p.jsx)(Fe,{$size:o,children:e.items.map(Kn)})]},e.id)})})]})]})]}),cn&&(0,p.jsx)(Ne,{items:Fn,onClose:()=>P(null),x:cn.x,y:cn.y}),(0,p.jsx)(Ce,{confirmLabel:h(F===`empty`?`empty_the_bin`:F===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:F===`empty`?s(h,Tn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):F===`purge`?h(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):s(h,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>I(null),onConfirm:()=>{F===`empty`?kn():F===`purge`?jn():On()},open:F!==null,title:h(F===`empty`?`empty_the_recycle_bin`:F===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){sn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return it(`yafm.recycle.sort`,n),n})}}function ht(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return _t(e)}}function gt(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?pt.compare(String(e),String(t)):ft.compare(String(e),String(t))}function m(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function _t(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function vt({entry:e,size:t=18,near:n=!0}){let r=Te(n?e.originalPath:null,e.isDirectory,t>32);return(0,p.jsx)(y,{$size:t,children:r?(0,p.jsx)(`img`,{alt:``,height:t,src:r,width:t}):e.isDirectory?(0,p.jsx)(ce,{size:t}):(0,p.jsx)(ie,{size:t})})}function h(e){let[t,n]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function yt({active:e}){let t=oe();return(0,p.jsxs)(nt,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,p.jsx)(tt,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function bt({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:a,onShow:ee,onMenu:te}){let ne=(0,f.useRef)(null),re=h(ne),[ie,o]=(0,f.useState)(!1),ae=!e.isDirectory&&e.hasContent&&re?e.contentPath||e.originalPath:null,oe=_e(ae,192,e.deleted),se=oe!==null&&!ie;return(0,p.jsxs)(We,{$busy:r&&!i,$current:i,$dim:!1,$image:se,$selected:n,"data-search-block":`true`,onClick:a,onContextMenu:te,onDoubleClick:ee,ref:ne,title:e.originalPath||e.name,children:[(0,p.jsx)($e,{children:se?(0,p.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>o(!0),src:oe}):(0,p.jsx)(Re,{children:(0,p.jsx)(vt,{entry:e,near:re,size:et(t)})})}),(0,p.jsxs)(v,{children:[(0,p.jsx)(Be,{children:e.name}),r&&(0,p.jsx)(yt,{active:i})]})]})}var xt=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,St=e(d)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,Ct=e(d)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,wt=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Tt=e.div`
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
`,Et=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,Dt=e.div`
    position: relative;
`,Ot=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,kt=e.div`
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
`,At=e(_)`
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
`,jt=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Mt=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Nt=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Pt=e(_)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Ft=e.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,It=e.button`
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
`,Lt=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Rt=e.p`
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
`,zt=e.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,Bt=e.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,Vt=e.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,Ht=e.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Ut=e.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wt=e.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,Gt=e.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,Kt=e.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{mt as RecycleView};