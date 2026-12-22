import{Br as e,Mi as t,Oi as n,Pi as r,Tr as i,an as a,bi as o,ji as s,ln as c,un as l,wi as u,xi as d}from"./scrollbars-C0UqbDr_.js";import{Ct as f,Gn as p,Nt as m,X as h,Zt as g,n as _,qn as v,r as y}from"./main-DuzNZTM5.js";var b=r(t(),1),x=s();async function S(){let e=await v();if(e)try{let t=await fetch(`${e}/visits`,{cache:`no-cache`});if(t.ok)return w(await p(t))}catch{}return u.available?(await u.request(`fs.visits`)).entries:[]}async function C(){u.available&&await u.request(`fs.visits.clear`)}function w(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){if(!Array.isArray(n)||n.length<4)continue;let[e,r,i,a]=n;typeof e==`string`&&typeof r==`string`&&typeof i==`boolean`&&typeof a==`number`&&t.push({path:e,name:r,isDirectory:i,at:a})}return t}var T=d();function E({onOpen:t,toolbarSlot:n,onStatusChange:r}){let s=o(),[d,p]=b.useState([]),[v,w]=b.useState(!0),[E,z]=b.useState(!1),[B,V]=b.useState(null),H=b.useCallback((e=!1)=>{e||w(!0),S().then(e=>{p(e),w(!1)},()=>w(!1))},[]);b.useEffect(()=>{if(H(),u.available)return u.on(e=>{e.type===`history.changed`&&H(!0)})},[H]);let U=[];for(let e of d){let t=new Date(e.at),n=`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`,r=U[U.length-1];r?.key===n?r.items.push(e):U.push({key:n,at:e.at,items:[e]})}let W=U.find(e=>e.key===B)??U[0],G=W?.items.length??0,K=e=>{let t=new Date(e),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()-1),i=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();return i(t,n)?s(`today`):i(t,r)?s(`yesterday`):t.toLocaleDateString()};b.useEffect(()=>{r?.(v?s(`scanning`):e(s,G,`k_1_item`,`count_items`))},[v,G,r,s]);let q=async()=>{z(!1),V(null),await C(),p([])},J=async(e,n)=>{if(!h(e.path))try{let[t]=await g([e.path]);if(!t?.exists){m(s(`the_path_no_longer_exists`));return}}catch{}t(e.path,n)};return T.jsxs(D,{children:[n&&x.createPortal(T.jsxs(T.Fragment,{children:[T.jsx(y,{}),T.jsx(_,{disabled:d.length===0,onClick:()=>z(!0),title:s(`clear_history`),type:`button`,children:T.jsx(a,{size:16})})]}),n),!v&&d.length===0?T.jsx(R,{children:s(`no_history_yet`)}):T.jsxs(O,{children:[T.jsx(k,{children:U.map(e=>T.jsxs(A,{$active:W?.key===e.key,onClick:()=>V(e.key),title:K(e.at),type:`button`,children:[T.jsx(`span`,{children:K(e.at)}),T.jsx(j,{children:e.items.length})]},e.key))}),T.jsx(M,{children:W?.items.map((e,t)=>T.jsxs(N,{onClick:t=>void J(e,t.ctrlKey||t.metaKey),title:e.path,type:`button`,children:[T.jsx(P,{children:e.isDirectory?T.jsx(l,{size:16}):T.jsx(c,{size:16})}),T.jsx(F,{children:e.name}),T.jsx(I,{children:e.path}),T.jsx(L,{children:i(e.at)})]},`${e.path}-${e.at}-${t}`))})]}),T.jsx(f,{confirmLabel:s(`clear`),danger:!0,message:s(`history_clear_note`),onCancel:()=>z(!1),onConfirm:()=>void q(),open:E,title:s(`clear_history`)})]})}var D=n.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
`,O=n.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,k=n.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 168px;
    flex-shrink: 0;
    overflow-y: auto;
    padding: 8px 6px 18px;
    border-right: 1px solid var(--border-color);
`,A=n.button`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    padding: 8px 10px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12px;
    font-weight: ${({$active:e})=>e?600:400};
    text-align: left;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }
`,j=n.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,M=n.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,N=n.button`
    display: grid;
    grid-template-columns: 22px minmax(120px, 1fr) minmax(160px, 2fr) auto;
    align-items: center;
    gap: 10px;
    padding: 7px 10px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }
`,P=n.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
`,F=n.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-primary);
`,I=n.span`
    min-width: 0;
    overflow: hidden;
    font-family: var(--font-path), var(--font-cjk);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-muted);
`,L=n.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,R=n.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{E as HistoryView};