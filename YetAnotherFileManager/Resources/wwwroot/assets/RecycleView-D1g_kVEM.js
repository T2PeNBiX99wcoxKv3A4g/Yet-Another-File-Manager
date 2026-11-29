import{A as e,C as t,N as n,S as r,k as i}from"./dist-Ct-XC0S-.js";import{h as ee,k as a,p as te,w as o}from"./theme-C8KR5QIf.js";import{L as ne,N as re,T as ie,V as ae,ct as s,h as oe,k as se,m as ce,t as le}from"./ConfirmDialog-Dai1wQMM.js";import{Ct as ue,D as de,Et as fe,Ft as pe,Gt as me,It as he,O as ge,Ot as _e,Tt as ve,Xt as c,Zt as ye,at as be,et as xe,ht as Se,n as l,nt as u,ot as Ce,r as we,rn as Te,st as Ee,vt as De,wt as Oe}from"./main-BwhKNSwf.js";import{t as ke}from"./textSearch-h2ytHK2t.js";var Ae=a(),d=n(e()),f=t(),p=e=>(0,f.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,f.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,f.jsx)(`path`,{d:`M4 4v6h6`})]});function m({onOpenLocation:e,find:t,onSearchMatches:n,selectMatchesToken:i,onShowDetails:a,onPreviewChange:s,platform:ve,toolbarSlot:m,onStatusChange:v}){let b=r(),x=ge(`recycle`),Qe=ve===`windows`,[C,$e]=(0,d.useState)([]),[w,T]=(0,d.useState)([]),[E,D]=(0,d.useState)(!1),[et,O]=(0,d.useState)(null),[tt,k]=(0,d.useState)(!0),[A,j]=(0,d.useState)(!1),[M,nt]=(0,d.useState)(null),[N,rt]=(0,d.useState)(!1),[P,F]=(0,d.useState)(()=>new Set),[it,at]=(0,d.useState)(null),[I,ot]=(0,d.useState)(()=>{let e=be(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[L,R]=(0,d.useState)(null),[z,B]=(0,d.useState)(null),st=(0,d.useRef)(null),V=(0,d.useCallback)(async()=>{k(!0),nt(null);try{$e(await se(N))}catch(e){nt(e instanceof Error?e.message:String(e))}finally{k(!1)}},[N]),ct=(0,d.useCallback)(async()=>{try{$e(await se(N))}catch{}},[N]);(0,d.useEffect)(()=>{V()},[V]),(0,d.useEffect)(()=>{let e=window.setInterval(()=>void ct(),1e4);return()=>window.clearInterval(e)},[ct]),(0,d.useEffect)(()=>{N||(T([]),D(!1),O(null))},[N]),(0,d.useEffect)(()=>{F(e=>{let t=new Set(C.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[C]);let H=(0,d.useMemo)(()=>{let e=new Set(C.map(e=>e.id));return[...C,...w.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))].sort((e,t)=>{let n=je(e,t,I.column);return I.descending?-n:n})},[C,w,I]),U=(0,d.useMemo)(()=>!t?.open||t.query.trim().length===0?H:H.filter(e=>Te(e.name,t)||Te(e.originalPath,t)),[H,t?.open,t?.query,t?.matchCase,t?.regex]),lt=t?.open&&t.query.trim().length>0?U.length===0:H.length===0,ut=(0,d.useRef)(null);ke(ut,t??null,`[data-search-block]`,n??(()=>void 0),[H]),(0,d.useEffect)(()=>{F(new Set)},[t?.open,t?.query,t?.matchCase,t?.regex]),(0,d.useEffect)(()=>{i&&F(new Set(U.map(e=>e.id)))},[i]);let W=(0,d.useMemo)(()=>H.filter(e=>P.has(e.id)),[H,P]),G=W.filter(e=>e.removable&&!e.isOrphan),K=W.filter(e=>e.removable),dt=(e,t)=>{let n=t.ctrlKey||t.metaKey;F(r=>{if(t.shiftKey&&it){let t=H.findIndex(e=>e.id===it),i=H.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(H[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),at(e.id)},q=(0,d.useCallback)(()=>F(new Set(U.map(e=>e.id))),[U]),J=U.length>0&&U.every(e=>P.has(e.id)),Y=(0,d.useCallback)(async()=>{let e=G.map(e=>e.id);if(e.length!==0){j(!0);try{let t=await ne(e);t.ok||await u(o(b,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),F(new Set),await V()}finally{j(!1)}}},[V,G,b]),ft=(0,d.useCallback)(async()=>{let e=K.map(e=>e.id);if(B(null),e.length!==0){j(!0);try{let t=await ce(e);!t.ok&&!t.cancelled&&await u(o(b,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),F(new Set),await V()}finally{j(!1)}}},[K,V,b]),pt=async()=>{B(null),j(!0);try{let e=await oe(N);!e.ok&&e.failed&&await u(o(b,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),F(new Set),await V()}finally{j(!1)}},mt=async()=>{j(!0),O(null);try{let e=await ie();if(e.cancelled){O(`Elevation was declined — nothing was read.`);return}if(e.failed){O(`The elevated helper could not produce a report. Try again.`);return}T(e.entries),D(!0)}finally{j(!1)}},ht=async()=>{j(!0),B(null);try{await re(),T([]),D(!1),O(null),await V()}finally{j(!1)}},gt=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},_t=e=>{navigator.clipboard.writeText(e.originalPath)},vt=(e,t)=>{e.preventDefault(),t&&!P.has(t.id)&&F(new Set([t.id])),R({x:e.clientX,y:e.clientY})};(0,d.useEffect)(()=>(de(`recycle`,P.size>0?(e,t)=>R({x:e,y:t}):null),()=>de(`recycle`,null)),[P]),(0,d.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),q()):e.key===`delete`?(e.preventDefault(),K.length>0&&B(`delete`)):e.key===`Enter`&&G.length>0?(e.preventDefault(),Y()):e.key===`Escape`&&(F(new Set),R(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[K.length,G.length,Y,q]);let yt=[{label:b(`restore`),icon:(0,f.jsx)(p,{width:14,height:14}),disabled:G.length===0,onSelect:()=>void Y()},{label:b(`delete_permanently`),icon:(0,f.jsx)(c,{size:14}),danger:!0,disabled:K.length===0,onSelect:()=>B(`delete`)},{label:b(`properties`),icon:(0,f.jsx)(_e,{size:14}),disabled:W.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=W;e&&ae(e.id)}},{label:b(`open_original_location`),icon:(0,f.jsx)(fe,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&gt(e)}},{label:b(`copy_original_path`),icon:(0,f.jsx)(De,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&_t(e)}},{label:b(`select_all`),separatorBefore:!0,onSelect:q},{label:b(`refresh`),icon:(0,f.jsx)(me,{size:14}),onSelect:()=>void V()}],X=W.length>0?W[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:b(`type`),value:b(g(X))},{label:b(`original_location`),value:X.originalPath},{label:b(`date_deleted`),value:ee(X.deleted),time:X.deleted},{label:b(`size`),value:X.isDirectory?`—`:te(X.size)},...X.owner?[{label:b(`owner`),value:X.owner}]:[],{label:b(`status`),value:X.isOrphan?b(`metadata_only`):X.removable?b(`restorable`):b(`other_profile`)}]}:null,Q=W.length>1?o(b,W.length,`k_1_item_selected`,`count_items_selected`):void 0,bt=(0,d.useRef)(``);(0,d.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${Q??``}`;bt.current!==e&&(bt.current=e,s?.(Z,Q))},[Z,Q,s]);let xt=tt?b(`reading`):o(b,H.length,`k_1_item`,`count_items`)+(P.size>0?` · ${b(`count_selected`,{count:P.size})}`:``);return(0,d.useEffect)(()=>{v?.(xt)},[xt,v]),(0,f.jsxs)(Ne,{ref:st,onContextMenu:e=>vt(e),children:[m&&(0,Ae.createPortal)((0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(we,{}),(0,f.jsx)(Pe,{$on:N,onClick:()=>rt(e=>!e),title:b(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,f.jsx)(Oe,{size:16})}),N&&Qe&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(l,{disabled:A||E,onClick:()=>void mt(),title:b(E?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,f.jsx)(pe,{size:16})}),E&&w.length>0&&(0,f.jsx)(_,{disabled:A,onClick:()=>B(`purge`),title:b(`delete_every_orphan`),type:`button`,children:(0,f.jsx)(ue,{size:16})})]}),(0,f.jsx)(l,{disabled:A||G.length===0,onClick:()=>void Y(),title:b(`restore`),type:`button`,children:(0,f.jsx)(p,{height:16,width:16})}),(0,f.jsx)(_,{disabled:A||K.length===0,onClick:()=>B(`delete`),title:b(`delete`),type:`button`,children:(0,f.jsx)(c,{size:16})}),(0,f.jsx)(_,{disabled:A||H.length===0,onClick:()=>B(`empty`),title:b(`empty`),type:`button`,children:(0,f.jsx)(ye,{size:16})}),(0,f.jsx)(l,{onClick:()=>void V(),title:b(`refresh`),type:`button`,children:(0,f.jsx)(me,{size:16})}),x.available&&(0,f.jsx)(l,{onClick:e=>x.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,f.jsx)(he,{size:16})})]}),m),et&&(0,f.jsx)(Xe,{children:et}),M&&(0,f.jsx)(Ze,{children:M}),!M&&(0,f.jsx)(Ye,{children:(0,f.jsxs)(Fe,{ref:ut,children:[(0,f.jsxs)(Ie,{children:[(0,f.jsx)(Be,{$checked:J,$partial:!J&&P.size>0,onClick:()=>J?F(new Set):q(),title:b(J?`select_none`:`select_all`),type:`button`,children:J?(0,f.jsx)(Se,{size:9}):P.size>0&&(0,f.jsx)(Ve,{})}),(0,f.jsxs)(y,{onClick:()=>$(`name`),type:`button`,children:[b(`name`),h(I,`name`)]}),(0,f.jsxs)(y,{onClick:()=>$(`original`),type:`button`,children:[b(`original_location`),h(I,`original`)]}),(0,f.jsxs)(y,{onClick:()=>$(`deleted`),type:`button`,children:[b(`date_deleted`),h(I,`deleted`)]}),(0,f.jsxs)(y,{onClick:()=>$(`size`),type:`button`,children:[b(`size`),h(I,`size`)]}),(0,f.jsxs)(y,{onClick:()=>$(`type`),type:`button`,children:[b(`type`),h(I,`type`)]}),(0,f.jsx)(`span`,{})]}),(0,f.jsxs)(Le,{onClick:e=>{e.target===e.currentTarget&&F(new Set)},children:[!tt&&lt&&(0,f.jsx)(Ze,{children:t?.open&&t.query.trim().length>0?b(`no_matching_items`):b(`the_recycle_bin_is_empty`)}),H.map(e=>(0,f.jsxs)(Re,{$checked:P.has(e.id),$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>dt(e,t),onContextMenu:t=>vt(t,e),onDoubleClick:()=>{F(new Set([e.id])),at(e.id),a?.()},title:e.owner?`${e.originalPath} · ${e.owner}`:e.originalPath,children:[(0,f.jsx)(ze,{$checked:P.has(e.id),children:P.has(e.id)&&(0,f.jsx)(Se,{size:9})}),(0,f.jsxs)(He,{children:[(0,f.jsx)(Me,{entry:e}),(0,f.jsx)(`span`,{children:e.name}),e.isOrphan&&(0,f.jsx)(S,{children:b(`metadata_only`)}),e.owner&&(0,f.jsx)(S,{$other:!0,children:b(`other_profile`)})]}),(0,f.jsx)(Ue,{children:e.originalPath}),(0,f.jsx)(We,{children:(0,f.jsx)(Ee,{value:e.deleted})}),(0,f.jsx)(Ge,{children:e.isDirectory?`—`:te(e.size)}),(0,f.jsx)(Ke,{children:b(g(e))}),(0,f.jsxs)(qe,{children:[e.removable&&!e.isOrphan&&(0,f.jsx)(Je,{onClick:t=>{t.stopPropagation(),ne([e.id]).then(V)},title:b(`restore_to_its_original_folder`),type:`button`,children:(0,f.jsx)(p,{})}),e.removable&&(0,f.jsx)(Je,{$danger:!0,onClick:t=>{t.stopPropagation(),F(new Set([e.id])),B(`delete`)},title:e.isOrphan?b(`remove_the_leftover_record`):b(`delete_permanently`),type:`button`,children:(0,f.jsx)(c,{size:13})})]})]},e.id))]})]})}),L&&(0,f.jsx)(xe,{items:yt,onClose:()=>R(null),x:L.x,y:L.y}),(0,f.jsx)(le,{confirmLabel:b(z===`empty`?`empty_the_bin`:z===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:z===`empty`?o(b,H.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):z===`purge`?b(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):o(b,K.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>B(null),onConfirm:()=>{z===`empty`?pt():z===`purge`?ht():ft()},open:z!==null,title:b(z===`empty`?`empty_the_recycle_bin`:z===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){ot(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return Ce(`yafm.recycle.sort`,n),n})}}function je(e,t,n){switch(n){case`name`:return e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`});case`original`:return e.originalPath.localeCompare(t.originalPath,void 0,{numeric:!0,sensitivity:`base`});case`deleted`:return e.deleted-t.deleted;case`size`:return e.size-t.size;case`type`:return g(e).localeCompare(g(t),void 0,{sensitivity:`base`})}}function h(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function g(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function Me({entry:e}){let t=s(e.originalPath,e.isDirectory);return(0,f.jsx)(x,{children:t?(0,f.jsx)(`img`,{alt:``,height:18,src:t,width:18}):e.isDirectory?(0,f.jsx)(fe,{}):(0,f.jsx)(ve,{})})}var Ne=i.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Pe=i(l)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,_=i(l)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,Fe=i.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,v=`24px minmax(0, 1.2fr) minmax(0, 1.6fr) 150px 90px 80px 58px`,Ie=i.div`
    display: grid;
    grid-template-columns: ${v};
    gap: 14px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-muted);
`,y=i.button`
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
`,Le=i.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,Re=i.div`
    display: grid;
    grid-template-columns: ${v};
    gap: 14px;
    align-items: center;
    padding: 8px 12px;
    border: 1px solid ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.38)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.1)`:`transparent`};
    font-size: 13px;
    color: var(--text-secondary);
    opacity: ${({$orphan:e})=>e?.72:1};
    cursor: default;
    user-select: none;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
        opacity: 1;
    }

    &:hover button {
        opacity: 1;
    }
`,b=i.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ze=i.span`
    display: grid;
    place-items: center;
    width: 15px;
    height: 15px;
    border: 1px solid ${({$checked:e})=>e?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e})=>e?`var(--accent-primary)`:`transparent`};
    color: #fff;
`,Be=i.button`
    display: grid;
    place-items: center;
    width: 15px;
    height: 15px;
    padding: 0;
    border: 1px solid ${({$checked:e,$partial:t})=>e||t?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e,$partial:t})=>e||t?`var(--accent-primary)`:`transparent`};
    color: #fff;
    cursor: pointer;
    transition: border-color 120ms ease, background 120ms ease;

    &:hover {
        border-color: var(--border-color-focus);
    }
`,Ve=i.span`
    width: 7px;
    height: 1.5px;
    border-radius: 1px;
    background: #fff;
`,He=i(b)`
    display: flex;
    align-items: center;
    gap: 9px;
`,x=i.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;

    svg {
        color: var(--text-muted);
    }

    img {
        display: block;
    }
`,Ue=i(b)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,We=i(b)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Ge=i(b)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Ke=i(b)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,qe=i.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Je=i.button`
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
`,S=i.span`
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid ${({$other:e})=>e?`rgba(148, 163, 184, 0.35)`:`rgba(251, 191, 36, 0.35)`};
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    color: ${({$other:e})=>e?`var(--text-muted)`:`#fcd34d`};
    white-space: nowrap;
`,Ye=i.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Xe=i.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,Ze=i.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{m as RecycleView};