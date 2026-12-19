import{Cn as e,Gt as t,On as n,P as r,Q as i,Tn as a,V as ee,Wt as te,X as ne,_t as re,et as ie,gn as o,gt as ae,hn as oe,it as se,tt as ce,yn as le}from"./buttons-BdGfPVuI.js";import{A as ue,O as de,T as fe,U as s,g as pe,rt as me}from"./scrollbars-BDwrgU_d.js";import{L as he,M as ge,Ot as _e,P as ve,T as ye,V as be,k as xe,l as Se,t as Ce,u as we,wt as Te}from"./ConfirmDialog-CegsPeVp.js";import{A as Ee,i as c}from"./dialogs-DLaw15eb.js";import{a as De,c as Oe,i as ke,l as Ae,n as je,r as Me,s as Ne,t as Pe}from"./grouping-CrBdUmtZ.js";import{C as Fe,E as Ie,T as Le,_ as Re,a as ze,b as Be,d as Ve,f as He,g as Ue,h as We,i as Ge,l,m as Ke,n as qe,o as Je,p as Ye,r as Xe,s as Ze,t as u,u as Qe,v as $e,w as et}from"./EntryTiles-DoQXx6ku.js";import{a as tt,r as nt,t as rt}from"./atoms-CCyGdX2b.js";import{a as it,l as at,r as ot}from"./storage-DLiW4MCN.js";import{t as st}from"./textSearch-DvkZeKnF.js";import{n as d,r as ct}from"./main-y3WQLRZD.js";var lt=me();a();var f=n(a(),1),p=o(),ut=e=>(0,p.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,p.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,p.jsx)(`path`,{d:`M4 4v6h6`})]}),dt=38,ft=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),m=new Intl.Collator(void 0,{sensitivity:`base`});function pt({onOpenLocation:e,find:n,columns:a,mode:ie,gridSize:o,iconSize:me,showPreview:_e,imageStripHeight:Te,onImageStripHeight:Re,onSearchMatches:Be,selectMatchesToken:Ue,onShowDetails:We,onPreviewChange:$e,platform:et,toolbarSlot:nt,onStatusChange:ft}){let m=oe(),pt=De(`recycle`),g=et===`windows`,[v,At]=(0,f.useState)([]),[y,b]=(0,f.useState)([]),[qt,x]=(0,f.useState)(!1),[Jt,S]=(0,f.useState)(null),[Yt,Xt]=(0,f.useState)(!0),[C,w]=(0,f.useState)(!1),[Zt,Qt]=(0,f.useState)(null),[T,$t]=(0,f.useState)(!1),[en,E]=(0,f.useState)(()=>new Set),[D,O]=(0,f.useState)(null),[k,A]=(0,f.useState)(null),j=(0,f.useRef)(null),[M,N]=(0,f.useState)(()=>new Set),[tn,nn]=(0,f.useState)(null),[P,rn]=(0,f.useState)(()=>{let e=ot(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[an,on]=(0,f.useState)(null),[F,I]=(0,f.useState)(null),[sn,cn]=(0,f.useState)(0),[ln,un]=(0,f.useState)(600),L=Le(Te,Re),dn=(0,f.useRef)(null),fn=(0,f.useRef)(null),pn=(0,f.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...a.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...a.includes(`deleted`)?[`150px`]:[],...a.includes(`size`)?[`90px`]:[],...a.includes(`type`)?[`80px`]:[],`58px`].join(` `),[a]),R=(0,f.useCallback)(async()=>{Xt(!0),Qt(null);try{At(await xe(T))}catch(e){Qt(fe(e))}finally{Xt(!1)}},[T]),z=(0,f.useCallback)(async()=>{try{At(await xe(T))}catch{}},[T]);(0,f.useEffect)(()=>{R()},[R]),(0,f.useEffect)(()=>{if(!le.available)return;let e=le.on(e=>{e.type===`recycle.changed`&&z()}),t=()=>void z();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[z]),(0,f.useEffect)(()=>pe(`fs.recycle.progress`,e=>{(j.current===`empty`||j.current===`delete`)&&O({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,f.useEffect)(()=>{if(!le.available)return;let e=!0,t;return ve().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||z()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[z]),(0,f.useEffect)(()=>{let e=fn.current;if(!e)return;let t=()=>un(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,f.useEffect)(()=>{T||(b([]),x(!1),S(null))},[T]),(0,f.useEffect)(()=>{N(e=>{let t=new Set(v.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[v]);let B=(0,f.useMemo)(()=>{let e=new Set(v.map(e=>e.id)),t=[...v,...y.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,mt(e,P.column));return t.sort((e,t)=>{let r=ht(n.get(e),n.get(t),P.column);return P.descending?-r:r})},[v,y,P]),V=(0,f.useMemo)(()=>!n?.open||n.query.trim().length===0?B:B.filter(e=>at(e.name,n)||at(e.originalPath,n)),[B,n?.open,n?.query,n?.matchCase,n?.regex]),mn=n?.open&&n.query.trim().length>0?V.length===0:B.length===0,hn=(0,f.useCallback)(e=>{N(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),gn=e=>{let t=e.reduce((e,t)=>e+ +!!M.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},_n=(0,f.useMemo)(()=>B.some(e=>!e.isDirectory&&e.hasContent&&Ae(e.name)),[B]),H=Ie(_e&&ie===`list`&&_n),U=(0,f.useMemo)(()=>_e||H.mounted?B.filter(e=>!e.isDirectory&&e.hasContent&&Ae(e.name)):[],[B,_e,H.mounted]),vn=(0,f.useMemo)(()=>Me(B,Pe,e=>e),[B]),yn=(0,f.useMemo)(()=>Me(U,je,e=>e),[U]),bn=(0,f.useMemo)(()=>U.map(e=>e.id),[U]),W=gn(bn),xn=(0,f.useRef)(null);st(xn,n??null,`[data-search-block]`,Be??(()=>void 0),[B]),(0,f.useEffect)(()=>{N(new Set)},[n?.open,n?.query,n?.matchCase,n?.regex]),(0,f.useEffect)(()=>{Ue&&N(new Set(V.map(e=>e.id)))},[Ue]);let G=(0,f.useMemo)(()=>B.filter(e=>M.has(e.id)),[B,M]),Sn=T&&g&&qt&&y.some(e=>e.isOrphan&&!e.removable),Cn=(0,f.useMemo)(()=>B.filter(e=>e.removable||Sn&&e.isOrphan),[Sn,B]),K=G.filter(e=>e.removable&&!e.isOrphan),q=G.filter(e=>e.removable),wn=(e,t)=>{let n=t.ctrlKey||t.metaKey;N(r=>{if(t.shiftKey&&tn){let t=B.findIndex(e=>e.id===tn),i=B.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),ee=Math.max(t,i);for(let t=a;t<=ee;t++)e.add(B[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),nn(e.id)},J=(0,f.useCallback)(()=>N(new Set(V.map(e=>e.id))),[V]),Y=V.length>0&&V.every(e=>M.has(e.id)),Tn=(0,f.useCallback)(async()=>{let e=K.map(e=>e.id);if(e.length!==0){w(!0);try{let t=await he(e);!t.ok&&!t.cancelled&&await c(s(m,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),N(new Set),await R()}finally{w(!1)}}},[R,K,m]),En=(0,f.useCallback)(async()=>{let e=q.map(e=>e.id);if(I(null),e.length!==0){j.current=`delete`,A(`delete`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await Se(e);!t.ok&&!t.cancelled&&await c(s(m,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),N(new Set),await R()}catch(e){await c(fe(e))}finally{j.current=null,E(new Set),O(null),A(null),w(!1)}}},[q,R,m]),Dn=async()=>{I(null);let e=Sn,t=Cn.map(e=>e.id);j.current=`empty`,A(`empty`),E(new Set(t)),O({done:0,total:t.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await we(T,e),n=t.remaining??[];if(!t.ok&&t.failed&&await c(s(m,t.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:t.failed})),n.length>0){if(e){let e=n.filter(e=>!e.removable);b(e),x(e.length>0)}S(`${m(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`)}else e&&t.ok&&(b([]),x(!1),S(null));N(new Set),await R()}catch(e){await c(fe(e))}finally{j.current=null,E(new Set),O(null),A(null),w(!1)}},On=async()=>{if(g){w(!0),S(null);try{let e=await ye();if(e.cancelled){S(`Elevation was declined — nothing was read.`);return}if(e.failed){S(`The elevated helper could not produce a report. Try again.`);return}b(e.entries),x(!0)}finally{w(!1)}}},kn=async()=>{if(!g)return;let e=B.filter(e=>e.isOrphan).map(e=>e.id);j.current=`purge`,A(`purge`),E(new Set(e)),O(null),w(!0),I(null);try{let e=await ge();e.cancelled?S(`Elevation was declined — nothing was removed.`):e.failed?S(`The elevated helper could not produce a report. Try again.`):e.ok?(b([]),x(!1),S(null)):(b(e.remaining),x(e.remaining.length>0),S(e.remaining.length>0?`${m(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:m(`some_items_could_not_be_deleted`))),await R()}catch(e){S(fe(e))}finally{j.current=null,E(new Set),O(null),A(null),w(!1)}},An=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},jn=e=>{Oe(e.originalPath)},Mn=(e,t)=>{e.preventDefault(),t&&!M.has(t.id)&&N(new Set([t.id])),on({x:e.clientX,y:e.clientY})};(0,f.useEffect)(()=>(ke(`recycle`,M.size>0?(e,t)=>on({x:e,y:t}):null),()=>ke(`recycle`,null)),[M]),(0,f.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),J()):e.key===`delete`?(e.preventDefault(),q.length>0&&I(`delete`)):e.key===`Enter`&&K.length>0?(e.preventDefault(),Tn()):e.key===`Escape`&&(N(new Set),on(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[q.length,K.length,Tn,J]);let Nn=[{label:m(`restore`),icon:(0,p.jsx)(ut,{width:14,height:14}),disabled:K.length===0,onSelect:()=>void Tn()},{label:m(`delete_permanently`),icon:(0,p.jsx)(te,{size:14}),danger:!0,disabled:q.length===0,onSelect:()=>I(`delete`)},{label:m(`properties`),icon:(0,p.jsx)(se,{size:14}),disabled:G.length!==1||!g&&!G[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=G;e&&(g?be(e.id):Ee([e.contentPath]))}},{label:m(`open_original_location`),icon:(0,p.jsx)(ce,{size:14}),disabled:G.length!==1,onSelect:()=>{let[e]=G;e&&An(e)}},{label:m(`copy_original_path`),icon:(0,p.jsx)(ee,{size:14}),disabled:G.length!==1,onSelect:()=>{let[e]=G;e&&jn(e)}},{label:m(`select_all`),separatorBefore:!0,onSelect:J}],X=G.length>0?G[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:m(`type`),value:m(gt(X))},{label:m(`original_location`),value:X.originalPath||`—`},{label:m(`date_deleted`),value:ue(X.deleted),time:X.deleted},{label:m(`size`),value:X.isDirectory?`—`:de(X.size)},...X.owner?[{label:m(`owner`),value:X.owner}]:[],{label:m(`status`),value:X.isOrphan?m(X.hasContent?`record_missing`:`metadata_only`):X.removable?m(`restorable`):m(`other_profile`)}]}:null,Pn=G.length>1?s(m,G.length,`k_1_item_selected`,`count_items_selected`):void 0,Fn=(0,f.useRef)(``);(0,f.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${Pn??``}`;Fn.current!==e&&(Fn.current=e,$e?.(Z,Pn))},[Z,Pn,$e]);let In=Yt?m(`reading`):s(m,B.length,`k_1_item`,`count_items`)+(M.size>0?` · ${m(`count_selected`,{count:M.size})}`:``);(0,f.useEffect)(()=>{ft?.(In)},[In,ft]);let Q=Math.max(dt,me+20),Ln=!(n?.open&&n.query.trim().length>0)&&B.length>80,Rn=Math.max(1,Math.ceil(Math.max(ln,Q*8)/Q)),zn=Ln?Math.min(Math.max(0,Math.floor(sn/Q)-4),Math.max(0,B.length-Rn)):0,Bn=Ln?B.slice(zn,Math.min(B.length,zn+Rn+8)):B,Vn=D?.id??null,Hn=e=>{let t=en.has(e.id),n=t&&Vn===e.id;return(0,p.jsxs)(Ot,{$active:n,$busy:t,$checked:M.has(e.id),$columns:pn,$height:Q,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>wn(e,t),onContextMenu:t=>Mn(t,e),onDoubleClick:()=>{N(new Set([e.id])),nn(e.id),We?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,p.jsx)(Qe,{$checked:M.has(e.id),onClick:t=>{t.stopPropagation(),hn([e.id])},onDoubleClick:e=>e.stopPropagation(),title:M.has(e.id)?m(`deselect`):m(`select`),type:`button`,children:M.has(e.id)&&(0,p.jsx)(r,{size:10})}),(0,p.jsxs)(kt,{children:[(0,p.jsx)(_t,{entry:e,size:me}),(0,p.jsx)(`span`,{children:e.name}),t&&(0,p.jsx)(vt,{active:n}),e.isOrphan&&(0,p.jsx)(rt,{tone:`amber`,children:m(e.hasContent?`record_missing`:`metadata_only`)}),e.owner&&(0,p.jsx)(rt,{children:m(`other_profile`)})]}),a.includes(`original`)&&(0,p.jsx)(jt,{children:e.originalPath||`—`}),a.includes(`deleted`)&&(0,p.jsx)(Mt,{children:ue(e.deleted)}),a.includes(`size`)&&(0,p.jsx)(Nt,{children:e.isDirectory?`—`:de(e.size)}),a.includes(`type`)&&(0,p.jsx)(Pt,{children:m(gt(e))}),(0,p.jsxs)(Ft,{children:[e.removable&&!e.isOrphan&&(0,p.jsx)(It,{onClick:t=>{t.stopPropagation(),he([e.id]).then(R)},title:m(`restore_to_its_original_folder`),type:`button`,children:(0,p.jsx)(ut,{})}),e.removable&&(0,p.jsx)(It,{$danger:!0,onClick:t=>{t.stopPropagation(),N(new Set([e.id])),I(`delete`)},title:e.isOrphan&&!e.hasContent?m(`remove_the_leftover_record`):m(`delete_permanently`),type:`button`,children:(0,p.jsx)(te,{size:13})})]})]},e.id)},Un=e=>{let t=en.has(e.id);return(0,p.jsx)(yt,{active:t&&Vn===e.id,deleting:t,entry:e,gridSize:o,onMenu:t=>Mn(t,e),onSelect:t=>wn(e,t),onShow:()=>{N(new Set([e.id])),nn(e.id),We?.()},selected:M.has(e.id)},e.id)},Wn=!!(D&&D.filesTotal&&D.filesTotal>0),Gn=Wn?Math.min(100,(D?.filesDone??0)/(D?.filesTotal??1)*100):D&&D.total>0?Math.min(100,D.done/D.total*100):0,Kn=k===`purge`||!D||!Wn&&D.total===0;return(0,p.jsxs)(bt,{ref:dn,onContextMenu:e=>Mn(e),children:[nt&&(0,lt.createPortal)((0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(ct,{}),(0,p.jsx)(xt,{$on:T,onClick:()=>$t(e=>!e),title:m(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,p.jsx)(i,{size:16})}),T&&g&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(d,{disabled:C||qt,onClick:()=>void On(),title:m(qt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,p.jsx)(ae,{size:16})}),qt&&y.length>0&&(0,p.jsx)(St,{disabled:C,onClick:()=>I(`purge`),title:m(`delete_every_orphan`),type:`button`,children:(0,p.jsx)(ne,{size:16})})]}),(0,p.jsx)(d,{disabled:C||K.length===0,onClick:()=>void Tn(),title:m(`restore`),type:`button`,children:(0,p.jsx)(ut,{height:16,width:16})}),(0,p.jsx)(St,{disabled:C||q.length===0,onClick:()=>I(`delete`),title:m(`delete`),type:`button`,children:(0,p.jsx)(te,{size:16})}),(0,p.jsx)(St,{disabled:C||Cn.length===0,onClick:()=>I(`empty`),title:m(`empty`),type:`button`,children:(0,p.jsx)(t,{size:16})}),pt.available&&(0,p.jsx)(d,{onClick:e=>pt.open(e.clientX,e.clientY),title:m(`selection_menu`),type:`button`,children:(0,p.jsx)(re,{size:16})})]}),nt),k&&(0,p.jsxs)(zt,{children:[(0,p.jsx)(tt,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,p.jsxs)(Bt,{children:[(0,p.jsxs)(Vt,{children:[(0,p.jsx)(`span`,{children:m(k===`purge`?`purging_orphaned_recycle_bin_records`:k===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),D&&(0,p.jsxs)(Ht,{children:[`${D.done} / ${D.total}`,Wn?` · ${D.filesDone??0} / ${D.filesTotal??0}`:``]}),D?.name&&(0,p.jsx)(Ut,{children:D.name})]}),(0,p.jsx)(Wt,{children:(0,p.jsx)(Gt,{$indeterminate:Kn,$percent:Gn})})]})]}),Jt&&(0,p.jsx)(Rt,{children:Jt}),Zt&&(0,p.jsx)(Kt,{children:Zt}),!Zt&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Lt,{ref:xn,children:ie===`grid`?(0,p.jsxs)(qe,{onClick:e=>{e.target===e.currentTarget&&N(new Set)},children:[B.length>0&&(0,p.jsxs)(Ze,{children:[(0,p.jsx)(l,{$checked:Y,$partial:!Y&&M.size>0,"aria-label":m(Y?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),Y?N(new Set):J()},title:m(Y?`select_none`:`select_all`),type:`button`,children:Y?(0,p.jsx)(r,{size:10}):M.size>0?(0,p.jsx)(u,{}):null}),(0,p.jsx)(`span`,{children:m(Y?`select_none`:`select_all`)})]}),!Yt&&mn&&(0,p.jsx)(Kt,{children:n?.open&&n.query.trim().length>0?m(`no_matching_items`):m(`the_recycle_bin_is_empty`)}),vn.map(e=>{let t=e.items.map(e=>e.id),n=gn(t);return(0,p.jsxs)(Je,{children:[(0,p.jsxs)(Ge,{children:[(0,p.jsx)(l,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?m(`select_none`):m(`select_all`),onClick:()=>hn(t),title:n.checked?m(`select_none`):m(`select_all`),type:`button`,children:n.checked?(0,p.jsx)(r,{size:10}):n.partial?(0,p.jsx)(u,{}):null}),m(e.label),(0,p.jsx)(Xe,{children:e.items.length}),(0,p.jsx)(ze,{})]}),(0,p.jsx)(Fe,{$size:o,children:e.items.map(Un)})]},e.id)})]}):(0,p.jsxs)(Ct,{children:[(0,p.jsxs)(wt,{$columns:pn,children:[(0,p.jsx)(l,{$checked:Y,$partial:!Y&&M.size>0,onClick:()=>Y?N(new Set):J(),title:m(Y?`select_none`:`select_all`),type:`button`,children:Y?(0,p.jsx)(r,{size:10}):M.size>0&&(0,p.jsx)(u,{})}),(0,p.jsxs)(_,{onClick:()=>$(`name`),type:`button`,children:[m(`name`),h(P,`name`)]}),a.includes(`original`)&&(0,p.jsxs)(_,{onClick:()=>$(`original`),type:`button`,children:[m(`original_location`),h(P,`original`)]}),a.includes(`deleted`)&&(0,p.jsxs)(_,{onClick:()=>$(`deleted`),type:`button`,children:[m(`date_deleted`),h(P,`deleted`)]}),a.includes(`size`)&&(0,p.jsxs)(_,{onClick:()=>$(`size`),type:`button`,children:[m(`size`),h(P,`size`)]}),a.includes(`type`)&&(0,p.jsxs)(_,{onClick:()=>$(`type`),type:`button`,children:[m(`type`),h(P,`type`)]}),(0,p.jsx)(`span`,{})]}),(0,p.jsxs)(Tt,{onScroll:e=>cn(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&N(new Set)},ref:fn,children:[!Yt&&mn&&(0,p.jsx)(Kt,{children:n?.open&&n.query.trim().length>0?m(`no_matching_items`):m(`the_recycle_bin_is_empty`)}),Ln?(0,p.jsx)(Et,{onClick:e=>{e.target===e.currentTarget&&N(new Set)},style:{height:B.length*Q},children:(0,p.jsx)(Dt,{style:{transform:`translateY(${zn*Q}px)`},children:Bn.map(Hn)})}):Bn.map(Hn)]})]})}),H.mounted&&U.length>0&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Ve,{$open:H.expanded,onDoubleClick:L.reset,onPointerDown:L.onPointerDown,onPointerMove:L.onPointerMove,onPointerUp:L.onPointerUp,title:m(`drag_to_resize_double_click_to_reset`)}),(0,p.jsxs)(He,{$dragging:L.dragging,$open:H.expanded,"data-preview-strip":``,"data-strip-dragging":L.dragging?``:void 0,"data-strip-motion":H.animating?``:void 0,onTransitionEnd:H.onTransitionEnd,style:{height:H.expanded?L.height:0},children:[(0,p.jsxs)(Ke,{children:[bn.length>0&&(0,p.jsx)(l,{$checked:W.checked,$partial:W.partial,"aria-label":W.checked?m(`select_none`):m(`select_all`),onClick:e=>{e.stopPropagation(),hn(bn)},title:W.checked?m(`select_none`):m(`select_all`),type:`button`,children:W.checked?(0,p.jsx)(r,{size:10}):W.partial?(0,p.jsx)(u,{}):null}),m(`preview`),(0,p.jsx)(Ye,{children:U.length})]}),(0,p.jsx)(qe,{children:yn.map(e=>{let t=e.items.map(e=>e.id),n=gn(t);return(0,p.jsxs)(Je,{children:[(0,p.jsxs)(Ge,{children:[(0,p.jsx)(l,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?m(`select_none`):m(`select_all`),onClick:()=>hn(t),title:n.checked?m(`select_none`):m(`select_all`),type:`button`,children:n.checked?(0,p.jsx)(r,{size:10}):n.partial?(0,p.jsx)(u,{}):null}),m(e.label),(0,p.jsx)(Xe,{children:e.items.length}),(0,p.jsx)(ze,{})]}),(0,p.jsx)(Fe,{$size:o,children:e.items.map(Un)})]},e.id)})})]})]})]}),an&&(0,p.jsx)(Ne,{items:Nn,onClose:()=>on(null),x:an.x,y:an.y}),(0,p.jsx)(Ce,{confirmLabel:m(F===`empty`?`empty_the_bin`:F===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:F===`empty`?s(m,Cn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):F===`purge`?m(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):s(m,q.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>I(null),onConfirm:()=>{F===`empty`?Dn():F===`purge`?kn():En()},open:F!==null,title:m(F===`empty`?`empty_the_recycle_bin`:F===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){rn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return it(`yafm.recycle.sort`,n),n})}}function mt(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return gt(e)}}function ht(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?m.compare(String(e),String(t)):ft.compare(String(e),String(t))}function h(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function gt(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function _t({entry:e,size:t=18,near:n=!0}){let r=Te(n?e.originalPath:null,e.isDirectory,t>32);return(0,p.jsx)(y,{$size:t,children:r?(0,p.jsx)(`img`,{alt:``,height:t,src:r,width:t}):e.isDirectory?(0,p.jsx)(ce,{size:t}):(0,p.jsx)(ie,{size:t})})}function g(e){let[t,n]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function vt({active:e}){let t=oe();return(0,p.jsxs)(nt,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,p.jsx)(tt,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function yt({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:a,onShow:ee,onMenu:te}){let ne=(0,f.useRef)(null),re=g(ne),[ie,o]=(0,f.useState)(!1),ae=!e.isDirectory&&e.hasContent&&re?e.contentPath||e.originalPath:null,oe=_e(ae,192,e.deleted),se=oe!==null&&!ie;return(0,p.jsxs)(We,{$busy:r&&!i,$current:i,$dim:!1,$image:se,$selected:n,"data-search-block":`true`,onClick:a,onContextMenu:te,onDoubleClick:ee,ref:ne,title:e.originalPath||e.name,children:[(0,p.jsx)($e,{children:se?(0,p.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>o(!0),src:oe}):(0,p.jsx)(Re,{children:(0,p.jsx)(_t,{entry:e,near:re,size:et(t)})})}),(0,p.jsxs)(At,{children:[(0,p.jsx)(Be,{children:e.name}),r&&(0,p.jsx)(vt,{active:i})]})]})}var bt=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,xt=e(d)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,St=e(d)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,Ct=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,wt=e.div`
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
`,_=e.button`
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
`,Tt=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,Et=e.div`
    position: relative;
`,Dt=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,Ot=e.div`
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
`,v=e.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kt=e(v)`
    display: flex;
    align-items: center;
    gap: 9px;
`,At=e(Ue)`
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
`,jt=e(v)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Mt=e(v)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Nt=e(v)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Pt=e(v)`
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
`;export{pt as RecycleView};