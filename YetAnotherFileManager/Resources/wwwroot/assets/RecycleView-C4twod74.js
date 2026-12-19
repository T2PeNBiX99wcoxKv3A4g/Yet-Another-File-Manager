import{Cn as e,Gt as t,On as n,P as r,Q as i,Tn as a,V as ee,Wt as te,X as ne,_t as re,et as ie,gn as o,gt as ae,hn as oe,it as se,tt as ce,yn as le}from"./buttons-BdGfPVuI.js";import{A as ue,O as de,T as fe,U as s,g as pe,rt as me}from"./scrollbars-CzGyfq-P.js";import{L as he,M as ge,O as _e,Ot as c,P as ve,V as ye,k as be,l as xe,t as Se,u as Ce,wt as we}from"./ConfirmDialog-BTawX9FD.js";import{A as Te,i as l}from"./dialogs-Dwnor2QN.js";import{a as Ee,c as De,i as Oe,l as ke,n as Ae,r as je,s as Me,t as Ne}from"./grouping-Cvm7BS6h.js";import{C as Pe,E as Fe,T as Ie,_ as Le,a as Re,b as ze,d as Be,f as Ve,g as He,h as Ue,i as We,l as u,m as Ge,n as Ke,o as qe,p as Je,r as Ye,s as Xe,t as d,u as Ze,v as Qe,w as $e}from"./EntryTiles-BhIyuaD0.js";import{i as et,n as tt,o as nt,t as rt}from"./SelectMenu-CF9l4Igi.js";import{a as it,l as at,r as ot}from"./storage-DLiW4MCN.js";import{t as st}from"./textSearch-DvkZeKnF.js";import{n as ct,r as lt}from"./main-BWmsh5ar.js";var ut=me();a();var f=n(a(),1),p=o(),dt=e=>(0,p.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,p.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,p.jsx)(`path`,{d:`M4 4v6h6`})]}),ft=38,pt=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),mt=new Intl.Collator(void 0,{sensitivity:`base`});function ht({onOpenLocation:e,find:n,columns:a,mode:ie,gridSize:o,iconSize:me,showPreview:c,imageStripHeight:we,onImageStripHeight:Le,onSearchMatches:ze,selectMatchesToken:He,onShowDetails:Ue,onPreviewChange:Qe,platform:$e,toolbarSlot:et,onStatusChange:pt,showHidden:mt=!1,dotfilesHidden:ht=!1}){let h=oe(),_=Ee(`recycle`),v=$e===`windows`,[y,Jt]=(0,f.useState)([]),[Yt,b]=(0,f.useState)([]),[Xt,x]=(0,f.useState)(!1),[Zt,S]=(0,f.useState)(null),[Qt,$t]=(0,f.useState)(!0),[C,w]=(0,f.useState)(!1),[en,tn]=(0,f.useState)(null),[T,nn]=(0,f.useState)(`current`),[rn,E]=(0,f.useState)(()=>new Set),[D,O]=(0,f.useState)(null),[k,A]=(0,f.useState)(null),j=(0,f.useRef)(null),[M,N]=(0,f.useState)(()=>new Set),[an,on]=(0,f.useState)(null),[P,sn]=(0,f.useState)(()=>{let e=ot(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[cn,ln]=(0,f.useState)(null),[F,I]=(0,f.useState)(null),[un,dn]=(0,f.useState)(0),[fn,pn]=(0,f.useState)(600),L=Ie(we,Le),mn=(0,f.useRef)(null),hn=(0,f.useRef)(null),gn=(0,f.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...a.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...a.includes(`deleted`)?[`150px`]:[],...a.includes(`size`)?[`90px`]:[],...a.includes(`type`)?[`80px`]:[],`58px`].join(` `),[a]),R=(0,f.useCallback)(async()=>{$t(!0),tn(null);try{Jt(await _e(T))}catch(e){tn(fe(e))}finally{$t(!1)}},[T]),z=(0,f.useCallback)(async()=>{try{Jt(await _e(T))}catch{}},[T]);(0,f.useEffect)(()=>{R()},[R]),(0,f.useEffect)(()=>{if(!le.available)return;let e=le.on(e=>{e.type===`recycle.changed`&&z()}),t=()=>void z();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[z]),(0,f.useEffect)(()=>pe(`fs.recycle.progress`,e=>{(j.current===`empty`||j.current===`delete`)&&O({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,f.useEffect)(()=>{if(!le.available)return;let e=!0,t;return ve().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||z()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[z]),(0,f.useEffect)(()=>{let e=hn.current;if(!e)return;let t=()=>pn(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,f.useEffect)(()=>{N(new Set),b([]),x(!1),S(null)},[T]),(0,f.useEffect)(()=>{N(e=>{let t=new Set(y.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[y]);let B=(0,f.useMemo)(()=>{let e=new Set(y.map(e=>e.id)),t=[...y,...Yt.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,gt(e,P.column));return t.sort((e,t)=>{let r=_t(n.get(e),n.get(t),P.column);return P.descending?-r:r})},[y,Yt,P]),V=(0,f.useMemo)(()=>mt?B:B.filter(e=>!e.isHidden&&!(ht&&e.name.startsWith(`.`))),[B,ht,mt]);(0,f.useEffect)(()=>{N(e=>{let t=new Set(V.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[V]);let H=(0,f.useMemo)(()=>!n?.open||n.query.trim().length===0?V:V.filter(e=>at(e.name,n)||at(e.originalPath,n)),[V,n?.open,n?.query,n?.matchCase,n?.regex]),_n=n?.open&&n.query.trim().length>0?H.length===0:V.length===0,vn=(0,f.useCallback)(e=>{N(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),yn=e=>{let t=e.reduce((e,t)=>e+ +!!M.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},bn=(0,f.useMemo)(()=>V.some(e=>!e.isDirectory&&e.hasContent&&ke(e.name)),[V]),U=Fe(c&&ie===`list`&&bn),W=(0,f.useMemo)(()=>c||U.mounted?V.filter(e=>!e.isDirectory&&e.hasContent&&ke(e.name)):[],[V,c,U.mounted]),xn=(0,f.useMemo)(()=>je(V,Ne,e=>e),[V]),Sn=(0,f.useMemo)(()=>je(W,Ae,e=>e),[W]),Cn=(0,f.useMemo)(()=>W.map(e=>e.id),[W]),G=yn(Cn),wn=(0,f.useRef)(null);st(wn,n??null,`[data-search-block]`,ze??(()=>void 0),[V]),(0,f.useEffect)(()=>{N(new Set)},[n?.open,n?.query,n?.matchCase,n?.regex]),(0,f.useEffect)(()=>{He&&N(new Set(H.map(e=>e.id)))},[He]);let K=(0,f.useMemo)(()=>V.filter(e=>M.has(e.id)),[V,M]),Tn=(0,f.useMemo)(()=>T===`orphans`?[]:B.filter(e=>!e.isOrphan&&(T===`all`||e.removable)),[B,T]),q=K.filter(e=>T!==`orphans`&&!e.isOrphan&&e.hasContent&&(T===`all`||e.removable)),J=K.filter(e=>T===`orphans`?e.isOrphan:!e.isOrphan&&(T===`all`||e.removable)),En=(e,t)=>{let n=t.ctrlKey||t.metaKey;N(r=>{if(t.shiftKey&&an){let t=V.findIndex(e=>e.id===an),i=V.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),ee=Math.max(t,i);for(let t=a;t<=ee;t++)e.add(V[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),on(e.id)},Y=(0,f.useCallback)(()=>N(new Set(H.map(e=>e.id))),[H]),X=H.length>0&&H.every(e=>M.has(e.id)),Dn=(0,f.useCallback)(async e=>{if(e.length!==0){w(!0);try{let t=await he(e);!t.ok&&!t.cancelled&&await l(s(h,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),N(new Set),t.ok&&b(t=>t.filter(t=>!e.includes(t.id))),await R()}finally{w(!1)}}},[R,h]),On=(0,f.useCallback)(async()=>{await Dn(q.map(e=>e.id))},[q,Dn]),kn=(0,f.useCallback)(async()=>{let e=J.map(e=>e.id);if(I(null),e.length!==0){j.current=`delete`,A(`delete`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await xe(e);!t.ok&&!t.cancelled&&await l(s(h,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),N(new Set),t.ok&&b(t=>t.filter(t=>!e.includes(t.id))),await R()}catch(e){await l(fe(e))}finally{j.current=null,E(new Set),O(null),A(null),w(!1)}}},[J,R,h]),An=async()=>{I(null);let e=Tn.map(e=>e.id);if(e.length!==0){j.current=`empty`,A(`empty`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{if(T===`all`){let t=await xe(e);!t.ok&&!t.cancelled&&await l(s(h,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),t.ok?(b([]),x(!1),S(null)):t.cancelled||S(h(`some_items_could_not_be_deleted`))}else{let e=await Ce(!1,!1),t=e.remaining??[];!e.ok&&e.failed&&await l(s(h,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),t.length>0?S(`${h(`some_items_could_not_be_deleted`)}
${t.map(e=>e.originalPath||e.id).join(`
`)}`):e.ok&&S(null)}N(new Set),await R()}catch(e){await l(fe(e))}finally{j.current=null,E(new Set),O(null),A(null),w(!1)}}},jn=async()=>{if(v&&T!==`current`){w(!0),S(null);try{let e=await be(T===`all`?`all`:`orphans`);if(e.cancelled){S(`Elevation was declined - nothing was read.`);return}if(e.failed){S(`The elevated helper could not produce a report. Try again.`);return}b(e.entries),x(!0)}finally{w(!1)}}},Mn=async()=>{if(!v)return;let e=B.filter(e=>e.isOrphan).map(e=>e.id);j.current=`purge`,A(`purge`),E(new Set(e)),O(null),w(!0),I(null);try{let e=await ge();e.cancelled?S(`Elevation was declined - nothing was removed.`):e.failed?S(`The elevated helper could not produce a report. Try again.`):e.ok?(b([]),x(!1),S(null)):(b(e.remaining),x(e.remaining.length>0),S(e.remaining.length>0?`${h(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:h(`some_items_could_not_be_deleted`))),N(new Set),await R()}catch(e){S(fe(e))}finally{j.current=null,E(new Set),O(null),A(null),w(!1)}},Nn=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},Pn=e=>{De(e.originalPath)},Fn=(e,t)=>{e.preventDefault(),t&&!M.has(t.id)&&N(new Set([t.id])),ln({x:e.clientX,y:e.clientY})};(0,f.useEffect)(()=>(Oe(`recycle`,M.size>0?(e,t)=>ln({x:e,y:t}):null),()=>Oe(`recycle`,null)),[M]),(0,f.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),Y()):e.key===`delete`?(e.preventDefault(),J.length>0&&I(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),On()):e.key===`Escape`&&(N(new Set),ln(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,On,Y]);let In=[...T===`orphans`?[]:[{label:h(`restore`),icon:(0,p.jsx)(dt,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void On()}],{label:h(`delete_permanently`),icon:(0,p.jsx)(te,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>I(`delete`)},{label:h(`properties`),icon:(0,p.jsx)(se,{size:14}),disabled:K.length!==1||!v&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(v?ye(e.id):Te([e.contentPath]))}},{label:h(`open_original_location`),icon:(0,p.jsx)(ce,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&Nn(e)}},{label:h(`copy_original_path`),icon:(0,p.jsx)(ee,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&Pn(e)}},{label:h(`select_all`),separatorBefore:!0,onSelect:Y}],Z=K.length>0?K[0]:null,Ln=Z?{name:Z.name,path:Z.contentPath||Z.originalPath,isDirectory:Z.isDirectory,size:Z.size,modified:Z.deleted,fields:[{label:h(`type`),value:h(vt(Z))},{label:h(`original_location`),value:Z.originalPath||`—`},{label:h(`date_deleted`),value:ue(Z.deleted),time:Z.deleted},{label:h(`size`),value:Z.isDirectory?`—`:de(Z.size)},...Z.ownerName||Z.owner?[{label:h(`owner`),value:Z.ownerName??Z.owner??``}]:[],{label:h(`status`),value:Z.isOrphan?h(Z.hasContent?`record_missing`:`metadata_only`):Z.hasContent?h(`restorable`):h(`other_profile`)}]}:null,Rn=K.length>1?s(h,K.length,`k_1_item_selected`,`count_items_selected`):void 0,zn=(0,f.useRef)(``);(0,f.useEffect)(()=>{let e=`${Ln?.path??``}|${Ln?.modified??0}|${Rn??``}`;zn.current!==e&&(zn.current=e,Qe?.(Ln,Rn))},[Ln,Rn,Qe]);let Bn=Qt?h(`reading`):s(h,V.length,`k_1_item`,`count_items`)+(M.size>0?` · ${h(`count_selected`,{count:M.size})}`:``);(0,f.useEffect)(()=>{pt?.(Bn)},[Bn,pt]);let Q=Math.max(ft,me+20),Vn=!(n?.open&&n.query.trim().length>0)&&V.length>80,Hn=Math.max(1,Math.ceil(Math.max(fn,Q*8)/Q)),Un=Vn?Math.min(Math.max(0,Math.floor(un/Q)-4),Math.max(0,V.length-Hn)):0,Wn=Vn?V.slice(Un,Math.min(V.length,Un+Hn+8)):V,Gn=D?.id??null,Kn=e=>{let t=rn.has(e.id),n=t&&Gn===e.id;return(0,p.jsxs)(At,{$active:n,$busy:t,$checked:M.has(e.id),$columns:gn,$height:Q,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>En(e,t),onContextMenu:t=>Fn(t,e),onDoubleClick:()=>{N(new Set([e.id])),on(e.id),Ue?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,p.jsx)(Ze,{$checked:M.has(e.id),onClick:t=>{t.stopPropagation(),vn([e.id])},onDoubleClick:e=>e.stopPropagation(),title:M.has(e.id)?h(`deselect`):h(`select`),type:`button`,children:M.has(e.id)&&(0,p.jsx)(r,{size:10})}),(0,p.jsxs)(jt,{children:[(0,p.jsx)(yt,{entry:e,size:me}),(0,p.jsx)(`span`,{children:e.name}),t&&(0,p.jsx)(bt,{active:n}),e.isOrphan&&(0,p.jsx)(tt,{tone:`amber`,children:h(e.hasContent?`record_missing`:`metadata_only`)}),T===`all`&&(e.ownerName||e.owner)&&(0,p.jsx)(tt,{title:e.owner??void 0,children:e.ownerName??e.owner}),T!==`all`&&e.owner&&(0,p.jsx)(tt,{title:e.owner,children:e.ownerName??h(`other_profile`)})]}),a.includes(`original`)&&(0,p.jsx)(Mt,{children:e.originalPath||`—`}),a.includes(`deleted`)&&(0,p.jsx)(Nt,{children:ue(e.deleted)}),a.includes(`size`)&&(0,p.jsx)(Pt,{children:e.isDirectory?`—`:de(e.size)}),a.includes(`type`)&&(0,p.jsx)(Ft,{children:h(vt(e))}),(0,p.jsxs)(It,{children:[T!==`orphans`&&!e.isOrphan&&e.hasContent&&(T===`all`||e.removable)&&(0,p.jsx)(Lt,{onClick:t=>{t.stopPropagation(),Dn([e.id])},title:h(`restore_to_its_original_folder`),type:`button`,children:(0,p.jsx)(dt,{})}),(T===`orphans`?e.isOrphan:!e.isOrphan&&(T===`all`||e.removable))&&(0,p.jsx)(Lt,{$danger:!0,onClick:t=>{t.stopPropagation(),N(new Set([e.id])),I(`delete`)},title:e.isOrphan&&!e.hasContent?h(`remove_the_leftover_record`):h(`delete_permanently`),type:`button`,children:(0,p.jsx)(te,{size:13})})]})]},e.id)},qn=e=>{let t=rn.has(e.id);return(0,p.jsx)(xt,{active:t&&Gn===e.id,deleting:t,entry:e,gridSize:o,onMenu:t=>Fn(t,e),onSelect:t=>En(e,t),onShow:()=>{N(new Set([e.id])),on(e.id),Ue?.()},selected:M.has(e.id)},e.id)},Jn=!!(D&&D.filesTotal&&D.filesTotal>0),Yn=Jn?Math.min(100,(D?.filesDone??0)/(D?.filesTotal??1)*100):D&&D.total>0?Math.min(100,D.done/D.total*100):0,Xn=k===`purge`||!D||!Jn&&D.total===0;return(0,p.jsxs)(St,{ref:mn,onContextMenu:e=>Fn(e),children:[et&&(0,ut.createPortal)((0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(lt,{}),(0,p.jsx)(Ct,{children:(0,p.jsx)(rt,{icon:(0,p.jsx)(i,{size:16}),onChange:e=>nn(e===`all`?`all`:e===`orphans`?`orphans`:`current`),options:[{value:`current`,label:h(`recycle_view_current`)},{value:`all`,label:h(`recycle_view_all`)},{value:`orphans`,label:h(`recycle_view_orphans`)}],tooltip:h(T===`current`?`recycle_view_current`:T===`all`?`recycle_view_all`:`recycle_view_orphans`),value:T})}),v&&T!==`current`&&(0,p.jsx)(ct,{disabled:C||Xt,onClick:()=>void jn(),title:h(Xt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,p.jsx)(ae,{size:16})}),T===`orphans`&&(0,p.jsx)(wt,{disabled:C,onClick:()=>I(`purge`),title:h(`delete_every_orphan`),type:`button`,children:(0,p.jsx)(ne,{size:16})}),T!==`orphans`&&(0,p.jsx)(ct,{disabled:C||q.length===0,onClick:()=>void On(),title:h(`restore`),type:`button`,children:(0,p.jsx)(dt,{height:16,width:16})}),(0,p.jsx)(wt,{disabled:C||J.length===0,onClick:()=>I(`delete`),title:h(`delete`),type:`button`,children:(0,p.jsx)(te,{size:16})}),T!==`orphans`&&(0,p.jsx)(wt,{disabled:C||Tn.length===0,onClick:()=>I(`empty`),title:h(T===`all`?`empty_all_recycle_bins`:`empty`),type:`button`,children:(0,p.jsx)(t,{size:16})}),_.available&&(0,p.jsx)(ct,{onClick:e=>_.open(e.clientX,e.clientY),title:h(`selection_menu`),type:`button`,children:(0,p.jsx)(re,{size:16})})]}),et),k&&(0,p.jsxs)(Bt,{children:[(0,p.jsx)(nt,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,p.jsxs)(Vt,{children:[(0,p.jsxs)(Ht,{children:[(0,p.jsx)(`span`,{children:h(k===`purge`?`purging_orphaned_recycle_bin_records`:k===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),D&&(0,p.jsxs)(Ut,{children:[`${D.done} / ${D.total}`,Jn?` · ${D.filesDone??0} / ${D.filesTotal??0}`:``]}),D?.name&&(0,p.jsx)(Wt,{children:D.name})]}),(0,p.jsx)(Gt,{children:(0,p.jsx)(Kt,{$indeterminate:Xn,$percent:Yn})})]})]}),Zt&&(0,p.jsx)(zt,{children:Zt}),en&&(0,p.jsx)(qt,{children:en}),!en&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Rt,{ref:wn,children:ie===`grid`?(0,p.jsxs)(Ke,{onClick:e=>{e.target===e.currentTarget&&N(new Set)},children:[V.length>0&&(0,p.jsxs)(Xe,{children:[(0,p.jsx)(u,{$checked:X,$partial:!X&&M.size>0,"aria-label":h(X?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),X?N(new Set):Y()},title:h(X?`select_none`:`select_all`),type:`button`,children:X?(0,p.jsx)(r,{size:10}):M.size>0?(0,p.jsx)(d,{}):null}),(0,p.jsx)(`span`,{children:h(X?`select_none`:`select_all`)})]}),!Qt&&_n&&(0,p.jsx)(qt,{children:n?.open&&n.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),xn.map(e=>{let t=e.items.map(e=>e.id),n=yn(t);return(0,p.jsxs)(qe,{children:[(0,p.jsxs)(We,{children:[(0,p.jsx)(u,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?h(`select_none`):h(`select_all`),onClick:()=>vn(t),title:n.checked?h(`select_none`):h(`select_all`),type:`button`,children:n.checked?(0,p.jsx)(r,{size:10}):n.partial?(0,p.jsx)(d,{}):null}),h(e.label),(0,p.jsx)(Ye,{children:e.items.length}),(0,p.jsx)(Re,{})]}),(0,p.jsx)(Pe,{$size:o,children:e.items.map(qn)})]},e.id)})]}):(0,p.jsxs)(Tt,{children:[(0,p.jsxs)(Et,{$columns:gn,children:[(0,p.jsx)(u,{$checked:X,$partial:!X&&M.size>0,onClick:()=>X?N(new Set):Y(),title:h(X?`select_none`:`select_all`),type:`button`,children:X?(0,p.jsx)(r,{size:10}):M.size>0&&(0,p.jsx)(d,{})}),(0,p.jsxs)(g,{onClick:()=>$(`name`),type:`button`,children:[h(`name`),m(P,`name`)]}),a.includes(`original`)&&(0,p.jsxs)(g,{onClick:()=>$(`original`),type:`button`,children:[h(`original_location`),m(P,`original`)]}),a.includes(`deleted`)&&(0,p.jsxs)(g,{onClick:()=>$(`deleted`),type:`button`,children:[h(`date_deleted`),m(P,`deleted`)]}),a.includes(`size`)&&(0,p.jsxs)(g,{onClick:()=>$(`size`),type:`button`,children:[h(`size`),m(P,`size`)]}),a.includes(`type`)&&(0,p.jsxs)(g,{onClick:()=>$(`type`),type:`button`,children:[h(`type`),m(P,`type`)]}),(0,p.jsx)(`span`,{})]}),(0,p.jsxs)(Dt,{onScroll:e=>dn(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&N(new Set)},ref:hn,children:[!Qt&&_n&&(0,p.jsx)(qt,{children:n?.open&&n.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),Vn?(0,p.jsx)(Ot,{onClick:e=>{e.target===e.currentTarget&&N(new Set)},style:{height:V.length*Q},children:(0,p.jsx)(kt,{style:{transform:`translateY(${Un*Q}px)`},children:Wn.map(Kn)})}):Wn.map(Kn)]})]})}),U.mounted&&W.length>0&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Be,{$open:U.expanded,onDoubleClick:L.reset,onPointerDown:L.onPointerDown,onPointerMove:L.onPointerMove,onPointerUp:L.onPointerUp,title:h(`drag_to_resize_double_click_to_reset`)}),(0,p.jsxs)(Ve,{$dragging:L.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":L.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?L.height:0},children:[(0,p.jsxs)(Ge,{children:[Cn.length>0&&(0,p.jsx)(u,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?h(`select_none`):h(`select_all`),onClick:e=>{e.stopPropagation(),vn(Cn)},title:G.checked?h(`select_none`):h(`select_all`),type:`button`,children:G.checked?(0,p.jsx)(r,{size:10}):G.partial?(0,p.jsx)(d,{}):null}),h(`preview`),(0,p.jsx)(Je,{children:W.length})]}),(0,p.jsx)(Ke,{children:Sn.map(e=>{let t=e.items.map(e=>e.id),n=yn(t);return(0,p.jsxs)(qe,{children:[(0,p.jsxs)(We,{children:[(0,p.jsx)(u,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?h(`select_none`):h(`select_all`),onClick:()=>vn(t),title:n.checked?h(`select_none`):h(`select_all`),type:`button`,children:n.checked?(0,p.jsx)(r,{size:10}):n.partial?(0,p.jsx)(d,{}):null}),h(e.label),(0,p.jsx)(Ye,{children:e.items.length}),(0,p.jsx)(Re,{})]}),(0,p.jsx)(Pe,{$size:o,children:e.items.map(qn)})]},e.id)})})]})]})]}),cn&&(0,p.jsx)(Me,{items:In,onClose:()=>ln(null),x:cn.x,y:cn.y}),(0,p.jsx)(Se,{confirmLabel:h(F===`empty`?`empty_the_bin`:F===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:F===`empty`?s(h,Tn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):F===`purge`?h(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):s(h,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>I(null),onConfirm:()=>{F===`empty`?An():F===`purge`?Mn():kn()},open:F!==null,title:h(F===`empty`?`empty_the_recycle_bin`:F===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){sn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return it(`yafm.recycle.sort`,n),n})}}function gt(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return vt(e)}}function _t(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?mt.compare(String(e),String(t)):pt.compare(String(e),String(t))}function m(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function vt(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function yt({entry:e,size:t=18,near:n=!0}){let r=we(n?e.originalPath:null,e.isDirectory,t>32);return(0,p.jsx)(y,{$size:t,children:r?(0,p.jsx)(`img`,{alt:``,height:t,src:r,width:t}):e.isDirectory?(0,p.jsx)(ce,{size:t}):(0,p.jsx)(ie,{size:t})})}function h(e){let[t,n]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function bt({active:e}){let t=oe();return(0,p.jsxs)(et,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,p.jsx)(nt,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function xt({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:a,onShow:ee,onMenu:te}){let ne=(0,f.useRef)(null),re=h(ne),[ie,o]=(0,f.useState)(!1),ae=!e.isDirectory&&e.hasContent&&re?e.contentPath||e.originalPath:null,oe=c(ae,192,e.deleted),se=oe!==null&&!ie;return(0,p.jsxs)(Ue,{$busy:r&&!i,$current:i,$dim:!1,$image:se,$selected:n,"data-search-block":`true`,onClick:a,onContextMenu:te,onDoubleClick:ee,ref:ne,title:e.originalPath||e.name,children:[(0,p.jsx)(Qe,{children:se?(0,p.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>o(!0),src:oe}):(0,p.jsx)(Le,{children:(0,p.jsx)(yt,{entry:e,near:re,size:$e(t)})})}),(0,p.jsxs)(v,{children:[(0,p.jsx)(ze,{children:e.name}),r&&(0,p.jsx)(bt,{active:i})]})]})}var St=e.div`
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