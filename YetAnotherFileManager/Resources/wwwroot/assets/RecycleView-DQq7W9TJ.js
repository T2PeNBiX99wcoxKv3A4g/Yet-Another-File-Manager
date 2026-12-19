import{$ as e,En as t,F as n,Gt as r,H as i,Kt as ee,_n as a,_t as te,at as ne,bn as re,gn as ie,kn as o,nt as ae,tt as oe,vt as se,wn as s}from"./buttons-Dfz650f-.js";import{A as ce,G as le,O as ue,T as de,U as c,g as fe,rt as pe}from"./scrollbars-C8Mm-Bs4.js";import{L as me,M as he,O as ge,Ot as _e,P as ve,V as ye,k as be,l as xe,t as Se,u as Ce,wt as we}from"./ConfirmDialog-CHZp_Qu2.js";import{A as Te,i as l}from"./dialogs-CWZJA8zF.js";import{a as Ee,c as De,i as Oe,l as ke,n as Ae,r as je,s as Me,t as Ne}from"./grouping-Bl9rekKp.js";import{C as Pe,E as Fe,T as Ie,_ as Le,a as Re,b as ze,d as Be,f as Ve,g as He,h as Ue,i as We,l as u,m as Ge,n as Ke,o as qe,p as Je,r as Ye,s as Xe,t as d,u as Ze,v as Qe,w as $e}from"./EntryTiles-CLbGie_w.js";import{i as et,n as tt,o as nt,t as rt}from"./SelectMenu-Cp3865hu.js";import{a as it,l as at,r as ot}from"./storage-Dw2S0k7E.js";import{t as st}from"./textSearch-DaiZ2QJJ.js";import{t as ct}from"./viewMode-Duz4pYZG.js";import{i as lt,n as ut,r as dt}from"./main-pBpOAjl4.js";var ft=pe();t();var f=o(t(),1),p=a(),pt=e=>(0,p.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,p.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,p.jsx)(`path`,{d:`M4 4v6h6`})]}),mt=38,ht=32,gt=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),_t=new Intl.Collator(void 0,{sensitivity:`base`});function vt({onOpenLocation:t,find:a,columns:o,mode:oe,gridSize:s,iconSize:pe,showPreview:_e,imageStripHeight:we,onImageStripHeight:Le,onSearchMatches:ze,selectMatchesToken:He,onShowDetails:Ue,onPreviewChange:Qe,platform:$e,toolbarSlot:et,onStatusChange:gt,showHidden:_t=!1,dotfilesHidden:vt=!1,showListCategories:Ct=!1,showGridCategories:g=!0}){let _=ie(),Lt=Ee(`recycle`),v=$e===`windows`,[y,en]=(0,f.useState)([]),[tn,b]=(0,f.useState)([]),[nn,x]=(0,f.useState)(!1),[rn,S]=(0,f.useState)(null),[an,on]=(0,f.useState)(!0),[C,w]=(0,f.useState)(!1),[sn,cn]=(0,f.useState)(null),[T,ln]=(0,f.useState)(`current`),[un,E]=(0,f.useState)(()=>new Set),[D,O]=(0,f.useState)(null),[dn,k]=(0,f.useState)(null),A=(0,f.useRef)(null),[j,M]=(0,f.useState)(()=>new Set),[fn,pn]=(0,f.useState)(null),[N,mn]=(0,f.useState)(()=>{let e=ot(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[hn,gn]=(0,f.useState)(null),[P,F]=(0,f.useState)(null),[_n,vn]=(0,f.useState)(0),[yn,bn]=(0,f.useState)(600),I=(0,f.useRef)(T);I.current=T;let xn=(0,f.useRef)(0),L=Ie(we,Le),Sn=(0,f.useRef)(null),Cn=(0,f.useRef)(null),wn=(0,f.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...o.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...o.includes(`deleted`)?[`150px`]:[],...o.includes(`size`)?[`90px`]:[],...o.includes(`type`)?[`80px`]:[],`58px`].join(` `),[o]),R=(0,f.useCallback)(async()=>{let e=T,t=++xn.current;on(!0),cn(null);try{let n=await ge(e);t===xn.current&&I.current===e&&en(n)}catch(n){t===xn.current&&I.current===e&&cn(de(n))}finally{t===xn.current&&I.current===e&&on(!1)}},[T]),z=(0,f.useCallback)(async()=>{let e=T;try{let t=await ge(e);I.current===e&&en(t)}catch{}},[T]);(0,f.useEffect)(()=>{R()},[R]),(0,f.useEffect)(()=>{if(!re.available)return;let e=re.on(e=>{e.type===`recycle.changed`&&z()}),t=()=>void z();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[z]),(0,f.useEffect)(()=>fe(`fs.recycle.progress`,e=>{(A.current===`empty`||A.current===`delete`)&&O({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,f.useEffect)(()=>{if(!re.available)return;let e=!0,t;return ve().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||z()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[z]),(0,f.useEffect)(()=>{let e=Cn.current;if(!e)return;let t=()=>bn(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,f.useEffect)(()=>{M(new Set),b([]),x(!1),S(null)},[T]),(0,f.useEffect)(()=>{M(e=>{let t=new Set(y.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[y]);let B=(0,f.useMemo)(()=>{let e=new Set(y.map(e=>e.id)),t=[...y,...tn.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,yt(e,N.column));return t.sort((e,t)=>{let r=bt(n.get(e),n.get(t),N.column);return N.descending?-r:r})},[y,tn,N]),V=(0,f.useMemo)(()=>_t?B:B.filter(e=>!e.isHidden&&!(vt&&e.name.startsWith(`.`))),[B,vt,_t]),Tn=ct(oe,V);(0,f.useEffect)(()=>{M(e=>{let t=new Set(V.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[V]);let H=(0,f.useMemo)(()=>!a?.open||a.query.trim().length===0?V:V.filter(e=>at(e.name,a)||at(e.originalPath,a)),[V,a?.open,a?.query,a?.matchCase,a?.regex]),En=a?.open&&a.query.trim().length>0?H.length===0:V.length===0,Dn=(0,f.useCallback)(e=>{M(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),On=e=>{let t=e.reduce((e,t)=>e+ +!!j.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},kn=(0,f.useMemo)(()=>V.some(e=>!e.isDirectory&&e.hasContent&&ke(e.name)),[V]),U=Fe(_e&&Tn===`list`&&kn),W=(0,f.useMemo)(()=>_e||U.mounted?V.filter(e=>!e.isDirectory&&e.hasContent&&ke(e.name)):[],[V,_e,U.mounted]),An=(0,f.useMemo)(()=>je(V,Ne,e=>e),[V]),jn=(0,f.useMemo)(()=>je(W,Ae,e=>e),[W]),Mn=(0,f.useMemo)(()=>W.map(e=>e.id),[W]),G=On(Mn),Nn=(0,f.useRef)(null);st(Nn,a??null,`[data-search-block]`,ze??(()=>void 0),[V,Tn,Ct]),(0,f.useEffect)(()=>{M(new Set)},[a?.open,a?.query,a?.matchCase,a?.regex]),(0,f.useEffect)(()=>{He&&M(new Set(H.map(e=>e.id)))},[He]);let K=(0,f.useMemo)(()=>V.filter(e=>j.has(e.id)),[V,j]),Pn=(0,f.useMemo)(()=>lt(T,V,B),[B,V,T]),q=K.filter(e=>T!==`orphans`&&!e.isOrphan&&e.hasContent&&(T===`all`||e.removable)),J=K.filter(e=>T===`orphans`?e.isOrphan:!e.isOrphan&&(T===`all`||e.removable)),Fn=(e,t)=>{let n=t.ctrlKey||t.metaKey;M(r=>{if(t.shiftKey&&fn){let t=V.findIndex(e=>e.id===fn),i=V.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(V[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),pn(e.id)},In=(0,f.useCallback)(()=>M(new Set(H.map(e=>e.id))),[H]),Y=H.length>0&&H.every(e=>j.has(e.id)),Ln=(0,f.useCallback)(async e=>{if(e.length!==0){w(!0),S(null);try{let t=B.filter(t=>e.includes(t.id)).map(e=>e.originalPath),n=await me(e),r=(n.restoredTo??[]).filter(e=>!t.some(t=>le(t,e)));r.length>0&&S(_(`restored_to_a_different_location`,{paths:r.join(`
`)})),!n.ok&&!n.cancelled&&await l(c(_,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:n.done,total:e.length})),M(new Set),n.ok?b(t=>t.filter(t=>!e.includes(t.id))):!n.cancelled&&T!==`current`&&(b([]),x(!1)),await R()}finally{w(!1)}}},[B,R,_,T]),Rn=(0,f.useCallback)(async()=>{await Ln(q.map(e=>e.id))},[q,Ln]),zn=(0,f.useCallback)(async()=>{let e=J.map(e=>e.id);if(F(null),e.length!==0){A.current=`delete`,k(`delete`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await xe(e);!t.ok&&!t.cancelled&&await l(c(_,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),M(new Set),t.ok?b(t=>t.filter(t=>!e.includes(t.id))):!t.cancelled&&T!==`current`&&(b([]),x(!1)),await R()}catch(e){await l(de(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},[J,R,_,T]),Bn=async()=>{F(null);let e=Pn.map(e=>e.id);if(e.length!==0){A.current=`empty`,k(`empty`),E(new Set(e)),O({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{if(T===`all`){let t=await Ce(!1,!1,e),n=t.remaining??[];if(t.cancelled)S(_(`cancelled`));else if(t.ok)b([]),x(!1),S(null);else{let e=new Set(n.map(e=>e.id));b(t=>t.filter(t=>e.has(t.id))),x(t=>t&&tn.some(t=>e.has(t.id))),S(n.length>0?`${_(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:_(`some_items_could_not_be_deleted`))}}else{let e=await Ce(!1,!1),t=e.remaining??[];!e.ok&&e.failed&&await l(c(_,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),t.length>0?S(`${_(`some_items_could_not_be_deleted`)}
${t.map(e=>e.originalPath||e.id).join(`
`)}`):e.ok&&S(null)}M(new Set),await R()}catch(e){await l(de(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}}},Vn=async()=>{if(!v||T===`current`)return;let e=T;w(!0),S(null);try{let t=await be(e===`all`?`all`:`orphans`);if(I.current!==e)return;if(t.cancelled){S(_(`elevation_was_declined_protected_items_were_not_read`));return}if(t.failed){S(_(`the_elevated_helper_could_not_produce_a_report_try_again`));return}b(t.entries),x(!0)}finally{w(!1)}},Hn=async()=>{if(F(null),!v)return;let e=B.filter(e=>e.isOrphan).map(e=>e.id);A.current=`purge`,k(`purge`),E(new Set(e)),O(null),w(!0);try{let e=await he();e.cancelled?S(_(`elevation_was_declined_nothing_was_removed`)):e.failed?S(_(`the_elevated_helper_could_not_produce_a_report_try_again`)):e.ok?(b([]),x(!1),S(null)):(b(e.remaining),x(e.remaining.length>0),S(e.remaining.length>0?`${_(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:_(`some_items_could_not_be_deleted`))),M(new Set),await R()}catch(e){S(de(e))}finally{A.current=null,E(new Set),O(null),k(null),w(!1)}},Un=e=>{let n=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));t(n>0?e.originalPath.slice(0,n):e.originalPath)},Wn=e=>{De(e.originalPath)},Gn=(e,t)=>{e.preventDefault(),t&&!j.has(t.id)&&M(new Set([t.id])),gn({x:e.clientX,y:e.clientY})};(0,f.useEffect)(()=>(Oe(`recycle`,j.size>0?(e,t)=>gn({x:e,y:t}):null),()=>Oe(`recycle`,null)),[j]),(0,f.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),In()):e.key===`delete`?(e.preventDefault(),J.length>0&&F(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),Rn()):e.key===`Escape`&&(M(new Set),gn(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,Rn,In]);let Kn=[...T===`orphans`?[]:[{label:_(`restore`),icon:(0,p.jsx)(pt,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void Rn()}],{label:_(`delete_permanently`),icon:(0,p.jsx)(r,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>F(`delete`)},{label:_(`properties`),icon:(0,p.jsx)(ne,{size:14}),disabled:K.length!==1||!v&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(v?ye(e.id):Te([e.contentPath]))}},{label:_(`open_original_location`),icon:(0,p.jsx)(ae,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&Un(e)}},{label:_(`copy_original_path`),icon:(0,p.jsx)(i,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&Wn(e)}},{label:_(`select_all`),separatorBefore:!0,onSelect:In}],X=K.length>0?K[0]:null,qn=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:_(`type`),value:_(xt(X))},{label:_(`original_location`),value:X.originalPath||`—`},{label:_(`date_deleted`),value:ce(X.deleted),time:X.deleted},{label:_(`size`),value:X.isDirectory?`—`:ue(X.size)},...X.ownerName||X.owner?[{label:_(`owner`),value:X.ownerName??X.owner??``}]:[],{label:_(`status`),value:X.isOrphan?_(X.hasContent?`record_missing`:`metadata_only`):X.hasContent?_(`restorable`):_(`other_profile`)}]}:null,Jn=K.length>1?c(_,K.length,`k_1_item_selected`,`count_items_selected`):void 0,Yn=(0,f.useRef)(``);(0,f.useEffect)(()=>{let e=`${qn?.path??``}|${qn?.modified??0}|${Jn??``}`;Yn.current!==e&&(Yn.current=e,Qe?.(qn,Jn))},[qn,Jn,Qe]);let Xn=an?_(`reading`):c(_,V.length,`k_1_item`,`count_items`)+(j.size>0?` · ${_(`count_selected`,{count:j.size})}`:``);(0,f.useEffect)(()=>{gt?.(Xn)},[Xn,gt]);let Z=Math.max(mt,pe+20),Zn=!(a?.open&&a.query.trim().length>0)&&V.length>80,Qn=Tn===`list`&&Ct,Q=(0,f.useMemo)(()=>{if(!Qn)return V.map(e=>({kind:`row`,entry:e}));let e=[];for(let t of An){e.push({kind:`header`,group:t});for(let n of t.items)e.push({kind:`row`,entry:n})}return e},[Qn,An,V]),$n=(0,f.useMemo)(()=>{if(!Qn)return null;let e=Array(Q.length+1);e[0]=0;for(let t=0;t<Q.length;t++)e[t+1]=e[t]+(Q[t].kind===`header`?ht:Z);return e},[Qn,Q,Z]),er=Math.max(1,Math.ceil(Math.max(yn,Z*8)/Z)),tr,nr,rr;if(Qn&&$n){rr=$n[Q.length];let e=0,t=Q.length;if(Zn){let n=0,r=Q.length;for(;n<r;){let e=Math.floor((n+r)/2);$n[e+1]<=_n?n=e+1:r=e}for(e=Math.max(0,n-4),t=e;t<Q.length&&$n[t]<_n+yn+Z*4;)t++}tr=Q.slice(e,t),nr=$n[e]}else{let e=Zn?Math.min(Math.max(0,Math.floor(_n/Z)-4),Math.max(0,V.length-er)):0,t=Zn?V.slice(e,Math.min(V.length,e+er+8)):V;rr=V.length*Z,tr=t.map(e=>({kind:`row`,entry:e})),nr=e*Z}let ir=D?.id??null,ar=e=>{let t=un.has(e.id),i=t&&ir===e.id;return(0,p.jsxs)(Pt,{$active:i,$busy:t,$checked:j.has(e.id),$columns:wn,$height:Z,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>Fn(e,t),onContextMenu:t=>Gn(t,e),onDoubleClick:()=>{M(new Set([e.id])),pn(e.id),Ue?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,p.jsx)(Ze,{$checked:j.has(e.id),onClick:t=>{t.stopPropagation(),Dn([e.id])},onDoubleClick:e=>e.stopPropagation(),title:j.has(e.id)?_(`deselect`):_(`select`),type:`button`,children:j.has(e.id)&&(0,p.jsx)(n,{size:10})}),(0,p.jsxs)(It,{children:[(0,p.jsx)(St,{entry:e,size:pe}),(0,p.jsx)(`span`,{children:e.name}),t&&(0,p.jsx)(wt,{active:i}),e.isOrphan&&(0,p.jsx)(tt,{tone:`amber`,children:_(e.hasContent?`record_missing`:`metadata_only`)}),T===`all`&&(e.ownerName||e.owner)&&(0,p.jsx)(tt,{title:e.owner??void 0,children:e.ownerName??e.owner}),T!==`all`&&e.owner&&(0,p.jsx)(tt,{title:e.owner,children:e.ownerName??_(`other_profile`)})]}),o.includes(`original`)&&(0,p.jsx)(Rt,{children:e.originalPath||`—`}),o.includes(`deleted`)&&(0,p.jsx)(zt,{children:ce(e.deleted)}),o.includes(`size`)&&(0,p.jsx)(Bt,{children:e.isDirectory?`—`:ue(e.size)}),o.includes(`type`)&&(0,p.jsx)(Vt,{children:_(xt(e))}),(0,p.jsxs)(Ht,{children:[T!==`orphans`&&!e.isOrphan&&e.hasContent&&(T===`all`||e.removable)&&(0,p.jsx)(Ut,{onClick:t=>{t.stopPropagation(),Ln([e.id])},title:_(`restore_to_its_original_folder`),type:`button`,children:(0,p.jsx)(pt,{})}),(T===`orphans`?e.isOrphan:!e.isOrphan&&(T===`all`||e.removable))&&(0,p.jsx)(Ut,{$danger:!0,onClick:t=>{t.stopPropagation(),M(new Set([e.id])),F(`delete`)},title:e.isOrphan&&!e.hasContent?_(`remove_the_leftover_record`):_(`delete_permanently`),type:`button`,children:(0,p.jsx)(r,{size:13})})]})]},e.id)},or=e=>{let t=e.items.map(e=>e.id),r=On(t);return(0,p.jsxs)(Ft,{children:[(0,p.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?_(`select_none`):_(`select_all`),onClick:()=>Dn(t),title:r.checked?_(`select_none`):_(`select_all`),type:`button`,children:r.checked?(0,p.jsx)(n,{size:10}):r.partial?(0,p.jsx)(d,{}):null}),_(e.label),(0,p.jsx)(Ye,{children:e.items.length}),(0,p.jsx)(Re,{})]},`group:${e.id}`)},sr=e=>{let t=un.has(e.id);return(0,p.jsx)(Tt,{active:t&&ir===e.id,deleting:t,entry:e,gridSize:s,onMenu:t=>Gn(t,e),onSelect:t=>Fn(e,t),onShow:()=>{M(new Set([e.id])),pn(e.id),Ue?.()},selected:j.has(e.id)},e.id)},cr=!!(D&&D.filesTotal&&D.filesTotal>0),lr=cr?Math.min(100,(D?.filesDone??0)/(D?.filesTotal??1)*100):D&&D.total>0?Math.min(100,D.done/D.total*100):0,ur=dn===`purge`||!D||!cr&&D.total===0;return(0,p.jsxs)(Et,{ref:Sn,onContextMenu:e=>Gn(e),children:[et&&(0,ft.createPortal)((0,p.jsxs)(p.Fragment,{children:[Lt.available&&(0,p.jsx)(ut,{onClick:e=>Lt.open(e.clientX,e.clientY),title:_(`selection_menu`),type:`button`,children:(0,p.jsx)(se,{size:16})}),(0,p.jsx)(dt,{}),(0,p.jsx)(Dt,{children:(0,p.jsx)(rt,{icon:(0,p.jsx)(e,{size:16}),onChange:e=>ln(e===`all`?`all`:e===`orphans`?`orphans`:`current`),options:[{value:`current`,label:_(`recycle_view_current`)},{value:`all`,label:_(`recycle_view_all`)},{value:`orphans`,label:_(`recycle_view_orphans`)}],tooltip:_(T===`current`?`recycle_view_current`:T===`all`?`recycle_view_all`:`recycle_view_orphans`),value:T})}),v&&T!==`current`&&(0,p.jsx)(ut,{disabled:C||nn,onClick:()=>void Vn(),title:_(nn?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,p.jsx)(te,{size:16})}),T!==`orphans`&&(0,p.jsx)(ut,{disabled:C||q.length===0,onClick:()=>void Rn(),title:_(`restore`),type:`button`,children:(0,p.jsx)(pt,{height:16,width:16})}),(0,p.jsx)(Ot,{disabled:C||J.length===0,onClick:()=>F(`delete`),title:_(`delete`),type:`button`,children:(0,p.jsx)(r,{size:16})}),T===`orphans`?v&&(0,p.jsx)(Ot,{disabled:C,onClick:()=>F(`purge`),title:_(`delete_every_orphan`),type:`button`,children:(0,p.jsx)(ee,{size:16})}):(0,p.jsx)(Ot,{disabled:C||Pn.length===0,onClick:()=>F(`empty`),title:_(`empty`),type:`button`,children:(0,p.jsx)(ee,{size:16})})]}),et),dn&&(0,p.jsxs)(Kt,{children:[(0,p.jsx)(nt,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,p.jsxs)(qt,{children:[(0,p.jsxs)(Jt,{children:[(0,p.jsx)(`span`,{children:_(dn===`purge`?`purging_orphaned_recycle_bin_records`:dn===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),D&&(0,p.jsxs)(Yt,{children:[`${D.done} / ${D.total}`,cr?` · ${D.filesDone??0} / ${D.filesTotal??0}`:``]}),D?.name&&(0,p.jsx)(Xt,{children:D.name})]}),(0,p.jsx)(Zt,{children:(0,p.jsx)(Qt,{$indeterminate:ur,$percent:lr})})]})]}),rn&&(0,p.jsx)(Gt,{children:rn}),sn&&(0,p.jsx)($t,{children:sn}),!sn&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Wt,{ref:Nn,children:Tn===`grid`?(0,p.jsxs)(Ke,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},children:[V.length>0&&(0,p.jsxs)(Xe,{children:[(0,p.jsx)(u,{$checked:Y,$partial:!Y&&j.size>0,"aria-label":_(Y?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),Y?M(new Set):In()},title:_(Y?`select_none`:`select_all`),type:`button`,children:Y?(0,p.jsx)(n,{size:10}):j.size>0?(0,p.jsx)(d,{}):null}),(0,p.jsx)(`span`,{children:_(Y?`select_none`:`select_all`)})]}),!an&&En&&(0,p.jsx)($t,{children:a?.open&&a.query.trim().length>0?_(`no_matching_items`):_(`the_recycle_bin_is_empty`)}),g?An.map(e=>{let t=e.items.map(e=>e.id),r=On(t);return(0,p.jsxs)(qe,{children:[(0,p.jsxs)(We,{children:[(0,p.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?_(`select_none`):_(`select_all`),onClick:()=>Dn(t),title:r.checked?_(`select_none`):_(`select_all`),type:`button`,children:r.checked?(0,p.jsx)(n,{size:10}):r.partial?(0,p.jsx)(d,{}):null}),_(e.label),(0,p.jsx)(Ye,{children:e.items.length}),(0,p.jsx)(Re,{})]}),(0,p.jsx)(Pe,{$size:s,children:e.items.map(sr)})]},e.id)}):V.length>0&&(0,p.jsx)(Pe,{$size:s,children:V.map(sr)})]}):(0,p.jsxs)(kt,{children:[(0,p.jsxs)(At,{$columns:wn,children:[(0,p.jsx)(u,{$checked:Y,$partial:!Y&&j.size>0,onClick:()=>Y?M(new Set):In(),title:_(Y?`select_none`:`select_all`),type:`button`,children:Y?(0,p.jsx)(n,{size:10}):j.size>0&&(0,p.jsx)(d,{})}),(0,p.jsxs)(h,{onClick:()=>$(`name`),type:`button`,children:[_(`name`),m(N,`name`)]}),o.includes(`original`)&&(0,p.jsxs)(h,{onClick:()=>$(`original`),type:`button`,children:[_(`original_location`),m(N,`original`)]}),o.includes(`deleted`)&&(0,p.jsxs)(h,{onClick:()=>$(`deleted`),type:`button`,children:[_(`date_deleted`),m(N,`deleted`)]}),o.includes(`size`)&&(0,p.jsxs)(h,{onClick:()=>$(`size`),type:`button`,children:[_(`size`),m(N,`size`)]}),o.includes(`type`)&&(0,p.jsxs)(h,{onClick:()=>$(`type`),type:`button`,children:[_(`type`),m(N,`type`)]}),(0,p.jsx)(`span`,{})]}),(0,p.jsxs)(jt,{onScroll:e=>vn(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&M(new Set)},ref:Cn,children:[!an&&En&&(0,p.jsx)($t,{children:a?.open&&a.query.trim().length>0?_(`no_matching_items`):_(`the_recycle_bin_is_empty`)}),Zn?(0,p.jsx)(Mt,{onClick:e=>{e.target===e.currentTarget&&M(new Set)},style:{height:rr},children:(0,p.jsx)(Nt,{style:{transform:`translateY(${nr}px)`},children:tr.map(e=>e.kind===`header`?or(e.group):ar(e.entry))})}):tr.map(e=>e.kind===`header`?or(e.group):ar(e.entry))]})]})}),U.mounted&&W.length>0&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Be,{$open:U.expanded,onDoubleClick:L.reset,onPointerDown:L.onPointerDown,onPointerMove:L.onPointerMove,onPointerUp:L.onPointerUp,title:_(`drag_to_resize_double_click_to_reset`)}),(0,p.jsxs)(Ve,{$dragging:L.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":L.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?L.height:0},children:[(0,p.jsxs)(Ge,{children:[Mn.length>0&&(0,p.jsx)(u,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?_(`select_none`):_(`select_all`),onClick:e=>{e.stopPropagation(),Dn(Mn)},title:G.checked?_(`select_none`):_(`select_all`),type:`button`,children:G.checked?(0,p.jsx)(n,{size:10}):G.partial?(0,p.jsx)(d,{}):null}),_(`preview`),(0,p.jsx)(Je,{children:W.length})]}),(0,p.jsx)(Ke,{children:jn.map(e=>{let t=e.items.map(e=>e.id),r=On(t);return(0,p.jsxs)(qe,{children:[(0,p.jsxs)(We,{children:[(0,p.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?_(`select_none`):_(`select_all`),onClick:()=>Dn(t),title:r.checked?_(`select_none`):_(`select_all`),type:`button`,children:r.checked?(0,p.jsx)(n,{size:10}):r.partial?(0,p.jsx)(d,{}):null}),_(e.label),(0,p.jsx)(Ye,{children:e.items.length}),(0,p.jsx)(Re,{})]}),(0,p.jsx)(Pe,{$size:s,children:e.items.map(sr)})]},e.id)})})]})]})]}),hn&&(0,p.jsx)(Me,{items:Kn,onClose:()=>gn(null),x:hn.x,y:hn.y}),(0,p.jsx)(Se,{confirmLabel:_(P===`empty`?`empty_the_bin`:P===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:P===`empty`?c(_,Pn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):P===`purge`?_(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):c(_,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>F(null),onConfirm:()=>{P===`empty`?Bn():P===`purge`?Hn():zn()},open:P!==null,title:_(P===`empty`?`empty_the_recycle_bin`:P===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){mn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return it(`yafm.recycle.sort`,n),n})}}function yt(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return xt(e)}}function bt(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?_t.compare(String(e),String(t)):gt.compare(String(e),String(t))}function m(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function xt(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function St({entry:e,size:t=18,near:n=!0}){let r=we(n?e.originalPath:null,e.isDirectory,t>32);return(0,p.jsx)(Lt,{$size:t,children:r?(0,p.jsx)(`img`,{alt:``,height:t,src:r,width:t}):e.isDirectory?(0,p.jsx)(ae,{size:t}):(0,p.jsx)(oe,{size:t})})}function Ct(e){let[t,n]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function wt({active:e}){let t=ie();return(0,p.jsxs)(et,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,p.jsx)(nt,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function Tt({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:ee,onShow:a,onMenu:te}){let ne=(0,f.useRef)(null),re=Ct(ne),[ie,o]=(0,f.useState)(!1),ae=!e.isDirectory&&e.hasContent&&re?e.contentPath||e.originalPath:null,oe=_e(ae,192,e.deleted),se=oe!==null&&!ie;return(0,p.jsxs)(Ue,{$busy:r&&!i,$current:i,$dim:!1,$image:se,$selected:n,"data-search-block":`true`,onClick:ee,onContextMenu:te,onDoubleClick:a,ref:ne,title:e.originalPath||e.name,children:[(0,p.jsx)(Qe,{children:se?(0,p.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>o(!0),src:oe}):(0,p.jsx)(Le,{children:(0,p.jsx)(St,{entry:e,near:re,size:$e(t)})})}),(0,p.jsxs)(_,{children:[(0,p.jsx)(ze,{children:e.name}),r&&(0,p.jsx)(wt,{active:i})]})]})}var Et=s.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Dt=s.div`
    display: flex;
    align-items: center;
    height: 100%;
`,Ot=s(ut)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,kt=s.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,At=s.div`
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
`,h=s.button`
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
`,jt=s.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,Mt=s.div`
    position: relative;
`,Nt=s.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,Pt=s.div`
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
`,Ft=s(We)`
    flex: 0 0 ${ht}px;
    height: ${ht}px;
    box-sizing: border-box;
    margin: 0;
    padding: 0 12px;
`,g=s.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,It=s(g)`
    display: flex;
    align-items: center;
    gap: 9px;
`,_=s(He)`
    user-select: none;
`,Lt=s.span`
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
`,Rt=s(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,zt=s(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Bt=s(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Vt=s(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Ht=s.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Ut=s.button`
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
`,Wt=s.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Gt=s.p`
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
`,Kt=s.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,qt=s.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,Jt=s.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,Yt=s.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Xt=s.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zt=s.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,Qt=s.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,$t=s.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{vt as RecycleView};