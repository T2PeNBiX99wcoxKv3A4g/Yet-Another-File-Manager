import{Er as e,Fi as t,Mi as n,Ni as r,Si as i,Ti as a,Vr as o,an as s,ki as c,ln as l,un as u,xi as d}from"./scrollbars-wwZAxyX7.js";import{Ct as f,Gn as p,Nt as m,X as h,Zt as g,n as _,qn as v,r as y}from"./main-Skh47A74.js";var b=t(r(),1),x=n();async function S(){let e=await v();if(e)try{let t=await fetch(`${e}/visits`,{cache:`no-cache`});if(t.ok)return w(await p(t))}catch{}return a.available?(await a.request(`fs.visits`)).entries:[]}async function C(){a.available&&await a.request(`fs.visits.clear`)}function w(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){if(!Array.isArray(n)||n.length<4)continue;let[e,r,i,a]=n;typeof e==`string`&&typeof r==`string`&&typeof i==`boolean`&&typeof a==`number`&&t.push({path:e,name:r,isDirectory:i,at:a})}return t}var T=i();function E({onOpen:t,toolbarSlot:n,onStatusChange:r}){let i=d(),[c,p]=b.useState([]),[v,w]=b.useState(!0),[E,z]=b.useState(!1),[B,V]=b.useState(null),H=b.useCallback((e=!1)=>{e||w(!0),S().then(e=>{p(e),w(!1)},()=>w(!1))},[]);b.useEffect(()=>{if(H(),a.available)return a.on(e=>{e.type===`history.changed`&&H(!0)})},[H]);let U=[];for(let e of c){let t=new Date(e.at),n=`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`,r=U[U.length-1];r?.key===n?r.items.push(e):U.push({key:n,at:e.at,items:[e]})}let W=U.find(e=>e.key===B)??U[0],G=W?.items.length??0,K=e=>{let t=new Date(e),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()-1),a=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();return a(t,n)?i(`today`):a(t,r)?i(`yesterday`):t.toLocaleDateString()};b.useEffect(()=>{r?.(v?i(`scanning`):o(i,G,`k_1_item`,`count_items`))},[v,G,r,i]);let q=async()=>{z(!1),V(null),await C(),p([])},J=async(e,n)=>{if(!h(e.path))try{let[t]=await g([e.path]);if(!t?.exists){m(i(`the_path_no_longer_exists`));return}}catch{}t(e.path,n)};return T.jsxs(D,{children:[n&&x.createPortal(T.jsxs(T.Fragment,{children:[T.jsx(y,{}),T.jsx(_,{disabled:c.length===0,onClick:()=>z(!0),title:i(`clear_history`),type:`button`,children:T.jsx(s,{size:16})})]}),n),!v&&c.length===0?T.jsx(R,{children:i(`no_history_yet`)}):T.jsxs(O,{children:[T.jsx(k,{children:U.map(e=>T.jsxs(A,{$active:W?.key===e.key,onClick:()=>V(e.key),title:K(e.at),type:`button`,children:[T.jsx(`span`,{children:K(e.at)}),T.jsx(j,{children:e.items.length})]},e.key))}),T.jsx(M,{children:W?.items.map((t,n)=>T.jsxs(N,{onClick:e=>void J(t,e.ctrlKey||e.metaKey),title:t.path,type:`button`,children:[T.jsx(P,{children:t.isDirectory?T.jsx(u,{size:16}):T.jsx(l,{size:16})}),T.jsx(F,{children:t.name}),T.jsx(I,{children:t.path}),T.jsx(L,{children:e(t.at)})]},`${t.path}-${t.at}-${n}`))})]}),T.jsx(f,{confirmLabel:i(`clear`),danger:!0,message:i(`history_clear_note`),onCancel:()=>z(!1),onConfirm:()=>void q(),open:E,title:i(`clear_history`)})]})}var D=c.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
`,O=c.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,k=c.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 168px;
    flex-shrink: 0;
    overflow-y: auto;
    padding: 8px 6px 18px;
    border-right: 1px solid var(--border-color);
`,A=c.button`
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
`,j=c.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,M=c.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,N=c.button`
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
`,P=c.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
`,F=c.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-primary);
`,I=c.span`
    min-width: 0;
    overflow: hidden;
    font-family: var(--font-path), var(--font-cjk);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-muted);
`,L=c.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,R=c.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{E as HistoryView};