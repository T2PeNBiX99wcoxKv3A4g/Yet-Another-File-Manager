import{F as e,J as t,K as n,O as r,Q as i,Rt as ee,Sn as a,Y as te,_n as o,dt as ne,ln as re,pn as ie,un as ae,ut as oe,yn as s,zt as se}from"./panel-Co6G2Po3.js";import{A as ce,K as le,O as ue,T as de,W as c,g as fe,it as pe}from"./scrollbars-CataHMk5.js";import{B as me,Ct as he,D as ge,Dt as _e,I as ve,N as ye,O as be,c as xe,j as Se,s as Ce}from"./files-BzmKqaMC.js";import{A as we,i as Te}from"./dialogs-Crg06O1j.js";import{a as Ee,c as De,i as Oe,l as ke,n as Ae,r as je,s as Me,t as Ne}from"./grouping-DM0dyMlV.js";import{C as Pe,E as Fe,T as Ie,_ as Le,a as Re,b as ze,d as Be,f as Ve,g as He,h as Ue,i as We,l,m as Ge,n as Ke,o as qe,p as Je,r as Ye,s as Xe,t as u,u as Ze,v as Qe,w as $e}from"./EntryTiles-j6d1UwTD.js";import{a as et,r as tt,t as nt}from"./atoms-1N6FtGkf.js";import{a as rt,l as it,r as at}from"./storage-CPDWz4jZ.js";import{t as ot}from"./textSearch-BNZowHbr.js";import{n as st,t as ct}from"./GridSortControls-BQRiML62.js";import{a as lt,i as ut,n as dt,r as ft}from"./main-B2I5BV6E.js";import{t as pt}from"./SelectMenu-BrLgF2pw.js";import{t as mt}from"./ConfirmDialog-DIXOvUke.js";var ht=pe();s();var d=a(s(),1),f=ae(),gt=e=>(0,f.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,f.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,f.jsx)(`path`,{d:`M4 4v6h6`})]}),_t=[{id:`name`,label:`name`},{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],vt=38,yt=32,bt=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),xt=new Intl.Collator(void 0,{sensitivity:`base`});function St({onOpenLocation:t,find:a,columns:o,mode:ae,gridSize:s,iconSize:pe,showPreview:he,imageStripHeight:_e,onImageStripHeight:Le,onSearchMatches:ze,selectMatchesToken:He,onShowDetails:Ue,onPreviewChange:Qe,platform:$e,toolbarSlot:tt,onStatusChange:bt,showHidden:xt=!1,dotfilesHidden:St=!1,showListCategories:Dt=!1,showGridCategories:h=!0}){let g=re(),Vt=Ee(`recycle`),_=$e===`windows`,[v,an]=(0,d.useState)([]),[on,y]=(0,d.useState)([]),[sn,b]=(0,d.useState)(!1),[cn,x]=(0,d.useState)(null),[ln,un]=(0,d.useState)(!0),[S,C]=(0,d.useState)(!1),[dn,fn]=(0,d.useState)(null),[w,pn]=(0,d.useState)(`current`),[mn,T]=(0,d.useState)(()=>new Set),[E,D]=(0,d.useState)(null),[hn,O]=(0,d.useState)(null),k=(0,d.useRef)(null),[A,j]=(0,d.useState)(()=>new Set),[gn,_n]=(0,d.useState)(null),[M,vn]=(0,d.useState)(()=>{let e=at(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[yn,bn]=(0,d.useState)(null),[N,P]=(0,d.useState)(null),[xn,Sn]=(0,d.useState)(0),[Cn,wn]=(0,d.useState)(600),F=(0,d.useRef)(w);F.current=w;let Tn=(0,d.useRef)(0),I=Ie(_e,Le),En=(0,d.useRef)(null),Dn=(0,d.useRef)(null),On=(0,d.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...o.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...o.includes(`deleted`)?[`150px`]:[],...o.includes(`size`)?[`90px`]:[],...o.includes(`type`)?[`80px`]:[],`58px`].join(` `),[o]),L=(0,d.useCallback)(async()=>{let e=w,t=++Tn.current;un(!0),fn(null);try{let n=await ge(e);t===Tn.current&&F.current===e&&an(n)}catch(n){t===Tn.current&&F.current===e&&fn(de(n))}finally{t===Tn.current&&F.current===e&&un(!1)}},[w]),kn=(0,d.useCallback)(async()=>{let e=w;try{let t=await ge(e);F.current===e&&an(t)}catch{}},[w]);(0,d.useEffect)(()=>{L()},[L]),(0,d.useEffect)(()=>{if(!ie.available)return;let e=ie.on(e=>{e.type===`recycle.changed`&&kn()}),t=()=>void kn();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[kn]),(0,d.useEffect)(()=>fe(`fs.recycle.progress`,e=>{k.current!==null&&D({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,d.useEffect)(()=>{if(!ie.available)return;let e=!0,t;return ye().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||kn()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[kn]),(0,d.useEffect)(()=>{let e=Dn.current;if(!e)return;let t=()=>wn(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,d.useEffect)(()=>{j(new Set),y([]),b(!1),x(null)},[w]),(0,d.useEffect)(()=>{j(e=>{let t=new Set(v.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[v]);let R=(0,d.useMemo)(()=>{let e=new Set(v.map(e=>e.id)),t=[...v,...on.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,Ct(e,M.column));return t.sort((e,t)=>{let r=wt(n.get(e),n.get(t),M.column);return M.descending?-r:r})},[v,on,M]),z=(0,d.useMemo)(()=>xt?R:R.filter(e=>!e.isHidden&&!(St&&e.name.startsWith(`.`))),[R,St,xt]),An=st(ae,z);(0,d.useEffect)(()=>{j(e=>{let t=new Set(z.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[z]);let B=(0,d.useMemo)(()=>!a?.open||a.query.trim().length===0?z:z.filter(e=>it(e.name,a)||it(e.originalPath,a)),[z,a?.open,a?.query,a?.matchCase,a?.regex]),jn=a?.open&&a.query.trim().length>0?B.length===0:z.length===0,V=(0,d.useCallback)(e=>{j(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),Mn=e=>{let t=e.reduce((e,t)=>e+ +!!A.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},Nn=(0,d.useMemo)(()=>z.some(e=>!e.isDirectory&&e.hasContent&&ke(e.name)),[z]),H=Fe(he&&An===`list`&&Nn),U=(0,d.useMemo)(()=>he||H.mounted?z.filter(e=>!e.isDirectory&&e.hasContent&&ke(e.name)):[],[z,he,H.mounted]),Pn=(0,d.useMemo)(()=>je(z,Ne,e=>e),[z]),Fn=(0,d.useMemo)(()=>je(U,Ae,e=>e),[U]),In=(0,d.useMemo)(()=>U.map(e=>e.id),[U]),W=Mn(In),Ln=(0,d.useRef)(null);ot(Ln,a??null,`[data-search-block]`,ze??(()=>void 0),[z,An,Dt]),(0,d.useEffect)(()=>{j(new Set)},[a?.open,a?.query,a?.matchCase,a?.regex]),(0,d.useEffect)(()=>{He&&j(new Set(B.map(e=>e.id)))},[He]);let G=(0,d.useMemo)(()=>z.filter(e=>A.has(e.id)),[z,A]),Rn=(0,d.useMemo)(()=>lt(w,z,R),[R,z,w]),zn=(0,d.useMemo)(()=>ut(w===`orphans`?z:[]),[z,w]),K=G.filter(e=>w!==`orphans`&&!e.isOrphan&&e.hasContent&&(w===`all`||e.removable)),q=G.filter(e=>w===`orphans`?e.isOrphan:!e.isOrphan&&(w===`all`||e.removable)),Bn=(e,t)=>{let n=t.ctrlKey||t.metaKey;j(r=>{if(t.shiftKey&&gn){let t=z.findIndex(e=>e.id===gn),i=z.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(z[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),_n(e.id)},Vn=(0,d.useCallback)(()=>j(new Set(B.map(e=>e.id))),[B]),J=B.length>0&&B.every(e=>A.has(e.id)),Hn=(0,d.useCallback)(async e=>{if(e.length!==0){C(!0),x(null);try{let t=R.filter(t=>e.includes(t.id)).map(e=>e.originalPath),n=await ve(e),r=(n.restoredTo??[]).filter(e=>!t.some(t=>le(t,e)));r.length>0&&x(g(`restored_to_a_different_location`,{paths:r.join(`
`)})),!n.ok&&!n.cancelled&&await Te(c(g,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:n.done,total:e.length})),j(new Set),n.ok?y(t=>t.filter(t=>!e.includes(t.id))):!n.cancelled&&w!==`current`&&(y([]),b(!1)),await L()}finally{C(!1)}}},[R,L,g,w]),Un=(0,d.useCallback)(async()=>{await Hn(K.map(e=>e.id))},[K,Hn]),Wn=(0,d.useCallback)(async()=>{let e=q.map(e=>e.id);if(P(null),e.length!==0){k.current=`delete`,O(`delete`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{let t=await Ce(e);!t.ok&&!t.cancelled&&await Te(c(g,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),t.ok?y(t=>t.filter(t=>!e.includes(t.id))):!t.cancelled&&w!==`current`&&(y([]),b(!1)),await L()}catch(e){await Te(de(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},[q,L,g,w]),Gn=async()=>{P(null);let e=Rn.map(e=>e.id);if(e.length!==0){k.current=`empty`,O(`empty`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{if(w===`all`){let t=await xe(!1,e),n=t.remaining??[];if(t.cancelled)x(g(`cancelled`));else if(t.ok)y([]),b(!1),x(null);else{let e=new Set(n.map(e=>e.id));y(t=>t.filter(t=>e.has(t.id))),b(t=>t&&on.some(t=>e.has(t.id))),x(n.length>0?`${g(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:g(`some_items_could_not_be_deleted`))}}else{let e=await xe(),t=e.remaining??[];!e.ok&&e.failed&&await Te(c(g,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),t.length>0?x(`${g(`some_items_could_not_be_deleted`)}
${t.map(e=>e.originalPath||e.id).join(`
`)}`):e.ok&&x(null)}j(new Set),await L()}catch(e){await Te(de(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},Kn=async()=>{if(!_||w===`current`)return;let e=w;C(!0),x(null);try{let t=await be(e===`all`?`all`:`orphans`);if(F.current!==e)return;if(t.cancelled){x(g(`elevation_was_declined_protected_items_were_not_read`));return}if(t.failed){x(g(`the_elevated_helper_could_not_produce_a_report_try_again`));return}y(t.entries),b(!0)}finally{C(!1)}},qn=async()=>{if(P(null),!_)return;let e=zn.map(e=>e.id);if(e.length!==0){k.current=`purge`,O(`purge`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{let t=await Se(e),n=t.remaining??[];if(t.cancelled)x(g(`cancelled`));else if(t.ok)y([]),b(!1),x(null);else{let e=new Set(n.map(e=>e.id));y(t=>t.filter(t=>e.has(t.id))),b(t=>t&&on.some(t=>e.has(t.id))),x(n.length>0?`${g(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:g(`some_items_could_not_be_deleted`))}j(new Set),await L()}catch(e){x(de(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},Jn=e=>{let n=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));t(n>0?e.originalPath.slice(0,n):e.originalPath)},Yn=e=>{De(e.originalPath)},Xn=(e,t)=>{e.preventDefault(),t&&!A.has(t.id)&&j(new Set([t.id])),bn({x:e.clientX,y:e.clientY})};(0,d.useEffect)(()=>(Oe(`recycle`,A.size>0?(e,t)=>bn({x:e,y:t}):null),()=>Oe(`recycle`,null)),[A]),(0,d.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),Vn()):e.key===`delete`?(e.preventDefault(),q.length>0&&P(`delete`)):e.key===`Enter`&&K.length>0?(e.preventDefault(),Un()):e.key===`Escape`&&(j(new Set),bn(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[q.length,K.length,Un,Vn]);let Zn=[...w===`orphans`?[]:[{label:g(`restore`),icon:(0,f.jsx)(gt,{width:14,height:14}),disabled:K.length===0,onSelect:()=>void Un()}],{label:g(`delete_permanently`),icon:(0,f.jsx)(ee,{size:14}),danger:!0,disabled:q.length===0,onSelect:()=>P(`delete`)},{label:g(`properties`),icon:(0,f.jsx)(i,{size:14}),disabled:G.length!==1||!_&&!G[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=G;e&&(_?me(e.id):we([e.contentPath]))}},{label:g(`open_original_location`),icon:(0,f.jsx)(te,{size:14}),disabled:G.length!==1,onSelect:()=>{let[e]=G;e&&Jn(e)}},{label:g(`copy_original_path`),icon:(0,f.jsx)(e,{size:14}),disabled:G.length!==1,onSelect:()=>{let[e]=G;e&&Yn(e)}},{label:g(`select_all`),separatorBefore:!0,onSelect:Vn}],Y=G.length>0?G[0]:null,Qn=Y?{name:Y.name,path:Y.contentPath||Y.originalPath,isDirectory:Y.isDirectory,size:Y.size,modified:Y.deleted,fields:[{label:g(`type`),value:g(Tt(Y))},{label:g(`original_location`),value:Y.originalPath||`—`},{label:g(`date_deleted`),value:ce(Y.deleted),time:Y.deleted},{label:g(`size`),value:Y.isDirectory?`—`:ue(Y.size)},...Y.ownerName||Y.owner?[{label:g(`owner`),value:Y.ownerName??Y.owner??``}]:[],{label:g(`status`),value:Y.isOrphan?g(Y.hasContent?`record_missing`:`metadata_only`):Y.hasContent?g(`restorable`):g(`other_profile`)}]}:null,$n=G.length>1?c(g,G.length,`k_1_item_selected`,`count_items_selected`):void 0,er=(0,d.useRef)(``);(0,d.useEffect)(()=>{let e=`${Qn?.path??``}|${Qn?.modified??0}|${$n??``}`;er.current!==e&&(er.current=e,Qe?.(Qn,$n))},[Qn,$n,Qe]);let tr=ln?g(`reading`):c(g,z.length,`k_1_item`,`count_items`)+(A.size>0?` · ${g(`count_selected`,{count:A.size})}`:``);(0,d.useEffect)(()=>{bt?.(tr)},[tr,bt]);let X=Math.max(vt,pe+20),nr=!(a?.open&&a.query.trim().length>0)&&z.length>80,Z=An===`list`&&Dt,Q=(0,d.useMemo)(()=>{if(!Z)return z.map(e=>({kind:`row`,entry:e}));let e=[];for(let t of Pn){e.push({kind:`header`,group:t});for(let n of t.items)e.push({kind:`row`,entry:n})}return e},[Z,Pn,z]),rr=(0,d.useMemo)(()=>{if(!Z)return null;let e=Array(Q.length+1);e[0]=0;for(let t=0;t<Q.length;t++)e[t+1]=e[t]+(Q[t].kind===`header`?yt:X);return e},[Z,Q,X]),ir=Math.max(1,Math.ceil(Math.max(Cn,X*8)/X)),ar,or,sr;if(Z&&rr){sr=rr[Q.length];let e=0,t=Q.length;if(nr){let n=0,r=Q.length;for(;n<r;){let e=Math.floor((n+r)/2);rr[e+1]<=xn?n=e+1:r=e}for(e=Math.max(0,n-4),t=e;t<Q.length&&rr[t]<xn+Cn+X*4;)t++}ar=Q.slice(e,t),or=rr[e]}else{let e=nr?Math.min(Math.max(0,Math.floor(xn/X)-4),Math.max(0,z.length-ir)):0,t=nr?z.slice(e,Math.min(z.length,e+ir+8)):z;sr=z.length*X,ar=t.map(e=>({kind:`row`,entry:e})),or=e*X}let cr=E?.id??null,lr=e=>{let t=mn.has(e.id),n=t&&cr===e.id;return(0,f.jsxs)(Rt,{$active:n,$busy:t,$checked:A.has(e.id),$columns:On,$height:X,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>Bn(e,t),onContextMenu:t=>Xn(t,e),onDoubleClick:()=>{j(new Set([e.id])),_n(e.id),Ue?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,f.jsx)(Ze,{$checked:A.has(e.id),onClick:t=>{t.stopPropagation(),V([e.id])},onDoubleClick:e=>e.stopPropagation(),title:A.has(e.id)?g(`deselect`):g(`select`),type:`button`,children:A.has(e.id)&&(0,f.jsx)(r,{size:10})}),(0,f.jsxs)(Bt,{children:[(0,f.jsx)(Et,{entry:e,size:pe}),(0,f.jsx)(`span`,{children:e.name}),t&&(0,f.jsx)(Ot,{active:n}),e.isOrphan&&(0,f.jsx)(nt,{tone:`amber`,children:g(e.hasContent?`record_missing`:`metadata_only`)}),w===`all`&&(e.ownerName||e.owner)&&(0,f.jsx)(nt,{title:e.owner??void 0,children:e.ownerName??e.owner}),w!==`all`&&e.owner&&(0,f.jsx)(nt,{title:e.owner,children:e.ownerName??g(`other_profile`)})]}),o.includes(`original`)&&(0,f.jsx)(Ht,{children:e.originalPath||`—`}),o.includes(`deleted`)&&(0,f.jsx)(Ut,{children:ce(e.deleted)}),o.includes(`size`)&&(0,f.jsx)(Wt,{children:e.isDirectory?`—`:ue(e.size)}),o.includes(`type`)&&(0,f.jsx)(Gt,{children:g(Tt(e))}),(0,f.jsxs)(Kt,{children:[w!==`orphans`&&!e.isOrphan&&e.hasContent&&(w===`all`||e.removable)&&(0,f.jsx)(qt,{onClick:t=>{t.stopPropagation(),Hn([e.id])},title:g(`restore_to_its_original_folder`),type:`button`,children:(0,f.jsx)(gt,{})}),(w===`orphans`?e.isOrphan:!e.isOrphan&&(w===`all`||e.removable))&&(0,f.jsx)(qt,{$danger:!0,onClick:t=>{t.stopPropagation(),j(new Set([e.id])),P(`delete`)},title:e.isOrphan&&!e.hasContent?g(`remove_the_leftover_record`):g(`delete_permanently`),type:`button`,children:(0,f.jsx)(ee,{size:13})})]})]},e.id)},ur=e=>{let t=e.items.map(e=>e.id),n=Mn(t);return(0,f.jsxs)(zt,{children:[(0,f.jsx)(l,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?g(`select_none`):g(`select_all`),onClick:()=>V(t),title:n.checked?g(`select_none`):g(`select_all`),type:`button`,children:n.checked?(0,f.jsx)(r,{size:10}):n.partial?(0,f.jsx)(u,{}):null}),g(e.label),(0,f.jsx)(Ye,{children:e.items.length}),(0,f.jsx)(Re,{})]},`group:${e.id}`)},dr=e=>{let t=mn.has(e.id);return(0,f.jsx)(kt,{active:t&&cr===e.id,deleting:t,entry:e,gridSize:s,onMenu:t=>Xn(t,e),onSelect:t=>Bn(e,t),onShow:()=>{j(new Set([e.id])),_n(e.id),Ue?.()},selected:A.has(e.id)},e.id)},fr=!!(E&&E.filesTotal&&E.filesTotal>0),pr=fr?Math.min(100,(E?.filesDone??0)/(E?.filesTotal??1)*100):E&&E.total>0?Math.min(100,E.done/E.total*100):0,mr=!E||!fr&&E.total===0;return(0,f.jsxs)(At,{ref:En,onContextMenu:e=>Xn(e),children:[tt&&(0,ht.createPortal)((0,f.jsxs)(f.Fragment,{children:[Vt.available&&(0,f.jsx)(dt,{onClick:e=>Vt.open(e.clientX,e.clientY),title:g(`selection_menu`),type:`button`,children:(0,f.jsx)(ne,{size:16})}),(0,f.jsx)(ft,{}),(0,f.jsx)(jt,{children:(0,f.jsx)(pt,{icon:(0,f.jsx)(n,{size:16}),onChange:e=>pn(e===`all`?`all`:e===`orphans`?`orphans`:`current`),options:[{value:`current`,label:g(`recycle_view_current`)},{value:`all`,label:g(`recycle_view_all`)},{value:`orphans`,label:g(`recycle_view_orphans`)}],tooltip:g(w===`current`?`recycle_view_current`:w===`all`?`recycle_view_all`:`recycle_view_orphans`),value:w})}),_&&w!==`current`&&(0,f.jsx)(dt,{disabled:S||sn,onClick:()=>void Kn(),title:g(sn?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,f.jsx)(oe,{size:16})}),w!==`orphans`&&(0,f.jsx)(dt,{disabled:S||K.length===0,onClick:()=>void Un(),title:g(`restore`),type:`button`,children:(0,f.jsx)(gt,{height:16,width:16})}),(0,f.jsx)(Mt,{disabled:S||q.length===0,onClick:()=>P(`delete`),title:g(`delete`),type:`button`,children:(0,f.jsx)(ee,{size:16})}),w===`orphans`?_&&(0,f.jsx)(Mt,{disabled:S||zn.length===0,onClick:()=>P(`purge`),title:g(`delete_every_orphan`),type:`button`,children:(0,f.jsx)(se,{size:16})}):(0,f.jsx)(Mt,{disabled:S||Rn.length===0,onClick:()=>P(`empty`),title:g(`empty`),type:`button`,children:(0,f.jsx)(se,{size:16})})]}),tt),hn&&(0,f.jsxs)(Xt,{children:[(0,f.jsx)(et,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,f.jsxs)(Zt,{children:[(0,f.jsxs)(Qt,{children:[(0,f.jsx)(`span`,{children:g(hn===`purge`?`purging_orphaned_recycle_bin_records`:hn===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),E&&(0,f.jsxs)($t,{children:[`${E.done} / ${E.total}`,fr?` · ${E.filesDone??0} / ${E.filesTotal??0}`:``]}),E?.name&&(0,f.jsx)(en,{children:E.name})]}),(0,f.jsx)(tn,{children:(0,f.jsx)(nn,{$indeterminate:mr,$percent:pr})})]})]}),cn&&(0,f.jsx)(Yt,{children:cn}),dn&&(0,f.jsx)(rn,{children:dn}),!dn&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(Jt,{ref:Ln,children:An===`grid`?(0,f.jsxs)(Ke,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},children:[z.length>0&&(0,f.jsxs)(Xe,{children:[(0,f.jsx)(l,{$checked:J,$partial:!J&&A.size>0,"aria-label":g(J?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),J?j(new Set):Vn()},title:g(J?`select_none`:`select_all`),type:`button`,children:J?(0,f.jsx)(r,{size:10}):A.size>0?(0,f.jsx)(u,{}):null}),(0,f.jsx)(`span`,{children:g(J?`select_none`:`select_all`)}),(0,f.jsx)(ct,{descending:M.descending,onChange:e=>$(e),onToggle:()=>$(M.column),options:_t,sort:M.column})]}),!ln&&jn&&(0,f.jsx)(rn,{children:a?.open&&a.query.trim().length>0?g(`no_matching_items`):g(`the_recycle_bin_is_empty`)}),h?Pn.map(e=>{let t=e.items.map(e=>e.id),n=Mn(t);return(0,f.jsxs)(qe,{children:[(0,f.jsxs)(We,{children:[(0,f.jsx)(l,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?g(`select_none`):g(`select_all`),onClick:()=>V(t),title:n.checked?g(`select_none`):g(`select_all`),type:`button`,children:n.checked?(0,f.jsx)(r,{size:10}):n.partial?(0,f.jsx)(u,{}):null}),g(e.label),(0,f.jsx)(Ye,{children:e.items.length}),(0,f.jsx)(Re,{})]}),(0,f.jsx)(Pe,{$size:s,children:e.items.map(dr)})]},e.id)}):z.length>0&&(0,f.jsx)(Pe,{$size:s,children:z.map(dr)})]}):(0,f.jsxs)(Nt,{children:[(0,f.jsxs)(Pt,{$columns:On,children:[(0,f.jsx)(l,{$checked:J,$partial:!J&&A.size>0,onClick:()=>J?j(new Set):Vn(),title:g(J?`select_none`:`select_all`),type:`button`,children:J?(0,f.jsx)(r,{size:10}):A.size>0&&(0,f.jsx)(u,{})}),(0,f.jsxs)(m,{onClick:()=>$(`name`),type:`button`,children:[g(`name`),p(M,`name`)]}),o.includes(`original`)&&(0,f.jsxs)(m,{onClick:()=>$(`original`),type:`button`,children:[g(`original_location`),p(M,`original`)]}),o.includes(`deleted`)&&(0,f.jsxs)(m,{onClick:()=>$(`deleted`),type:`button`,children:[g(`date_deleted`),p(M,`deleted`)]}),o.includes(`size`)&&(0,f.jsxs)(m,{onClick:()=>$(`size`),type:`button`,children:[g(`size`),p(M,`size`)]}),o.includes(`type`)&&(0,f.jsxs)(m,{onClick:()=>$(`type`),type:`button`,children:[g(`type`),p(M,`type`)]}),(0,f.jsx)(`span`,{})]}),(0,f.jsxs)(Ft,{onScroll:e=>Sn(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&j(new Set)},ref:Dn,children:[!ln&&jn&&(0,f.jsx)(rn,{children:a?.open&&a.query.trim().length>0?g(`no_matching_items`):g(`the_recycle_bin_is_empty`)}),nr?(0,f.jsx)(It,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},style:{height:sr},children:(0,f.jsx)(Lt,{style:{transform:`translateY(${or}px)`},children:ar.map(e=>e.kind===`header`?ur(e.group):lr(e.entry))})}):ar.map(e=>e.kind===`header`?ur(e.group):lr(e.entry))]})]})}),H.mounted&&U.length>0&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(Be,{$open:H.expanded,onDoubleClick:I.reset,onPointerDown:I.onPointerDown,onPointerMove:I.onPointerMove,onPointerUp:I.onPointerUp,title:g(`drag_to_resize_double_click_to_reset`)}),(0,f.jsxs)(Ve,{$dragging:I.dragging,$open:H.expanded,"data-preview-strip":``,"data-strip-dragging":I.dragging?``:void 0,"data-strip-motion":H.animating?``:void 0,onTransitionEnd:H.onTransitionEnd,style:{height:H.expanded?I.height:0},children:[(0,f.jsxs)(Ge,{children:[In.length>0&&(0,f.jsx)(l,{$checked:W.checked,$partial:W.partial,"aria-label":W.checked?g(`select_none`):g(`select_all`),onClick:e=>{e.stopPropagation(),V(In)},title:W.checked?g(`select_none`):g(`select_all`),type:`button`,children:W.checked?(0,f.jsx)(r,{size:10}):W.partial?(0,f.jsx)(u,{}):null}),g(`preview`),(0,f.jsx)(Je,{children:U.length})]}),(0,f.jsx)(Ke,{children:Fn.map(e=>{let t=e.items.map(e=>e.id),n=Mn(t);return(0,f.jsxs)(qe,{children:[(0,f.jsxs)(We,{children:[(0,f.jsx)(l,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?g(`select_none`):g(`select_all`),onClick:()=>V(t),title:n.checked?g(`select_none`):g(`select_all`),type:`button`,children:n.checked?(0,f.jsx)(r,{size:10}):n.partial?(0,f.jsx)(u,{}):null}),g(e.label),(0,f.jsx)(Ye,{children:e.items.length}),(0,f.jsx)(Re,{})]}),(0,f.jsx)(Pe,{$size:s,children:e.items.map(dr)})]},e.id)})})]})]})]}),yn&&(0,f.jsx)(Me,{items:Zn,onClose:()=>bn(null),x:yn.x,y:yn.y}),(0,f.jsx)(mt,{confirmLabel:g(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?c(g,Rn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?c(g,zn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):c(g,q.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?Gn():N===`purge`?qn():Wn()},open:N!==null,title:g(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){vn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return rt(`yafm.recycle.sort`,n),n})}}function Ct(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return Tt(e)}}function wt(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?xt.compare(String(e),String(t)):bt.compare(String(e),String(t))}function p(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function Tt(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function Et({entry:e,size:n=18,near:r=!0}){let i=he(r?e.originalPath:null,e.isDirectory,n>32);return(0,f.jsx)(Vt,{$size:n,children:i?(0,f.jsx)(`img`,{alt:``,height:n,src:i,width:n}):e.isDirectory?(0,f.jsx)(te,{size:n}):(0,f.jsx)(t,{size:n})})}function Dt(e){let[t,n]=(0,d.useState)(!1);return(0,d.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function Ot({active:e}){let t=re();return(0,f.jsxs)(tt,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,f.jsx)(et,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function kt({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:ee,onShow:a,onMenu:te}){let o=(0,d.useRef)(null),ne=Dt(o),[re,ie]=(0,d.useState)(!1),ae=!e.isDirectory&&e.hasContent&&ne?e.contentPath||e.originalPath:null,oe=_e(ae,192,e.deleted),s=oe!==null&&!re;return(0,f.jsxs)(Ue,{$busy:r&&!i,$current:i,$dim:!1,$image:s,$selected:n,"data-search-block":`true`,onClick:ee,onContextMenu:te,onDoubleClick:a,ref:o,title:e.originalPath||e.name,children:[(0,f.jsx)(Qe,{children:s?(0,f.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ie(!0),src:oe}):(0,f.jsx)(Le,{children:(0,f.jsx)(Et,{entry:e,near:ne,size:$e(t)})})}),(0,f.jsxs)(g,{children:[(0,f.jsx)(ze,{children:e.name}),r&&(0,f.jsx)(Ot,{active:i})]})]})}var At=o.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,jt=o.div`
    display: flex;
    align-items: center;
    height: 100%;
`,Mt=o(dt)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,Nt=o.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Pt=o.div`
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
`,m=o.button`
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
`,Ft=o.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,It=o.div`
    position: relative;
`,Lt=o.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,Rt=o.div`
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
`,zt=o(We)`
    flex: 0 0 ${yt}px;
    height: ${yt}px;
    box-sizing: border-box;
    margin: 0;
    padding: 0 12px;
`,h=o.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bt=o(h)`
    display: flex;
    align-items: center;
    gap: 9px;
`,g=o(He)`
    user-select: none;
`,Vt=o.span`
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
`,Ht=o(h)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Ut=o(h)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Wt=o(h)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Gt=o(h)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Kt=o.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,qt=o.button`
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
`,Jt=o.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Yt=o.p`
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
`,Xt=o.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,Zt=o.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,Qt=o.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,$t=o.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,en=o.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tn=o.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,nn=o.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,rn=o.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{St as RecycleView};