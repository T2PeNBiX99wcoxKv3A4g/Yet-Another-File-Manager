import{A as e,C as t,E as n,P as r,S as i,j as a}from"./dist-CYaT4qoF.js";import{L as o,O as s,_ as c}from"./theme-C11daZyH.js";import{it as l,nt as u,o as d,t as f}from"./ConfirmDialog-Bp1zr4I2.js";import{l as p}from"./operations-AvbcYj-a.js";import{T as m,n as h,r as g}from"./main-WfeT77AZ.js";import{$ as _,Y as v,et as y}from"./dialog-DB2lpIyg.js";var b=r(a(),1),x=o();async function S(){let e=await l();if(e)try{let t=await fetch(`${e}/visits`,{cache:`no-cache`});if(t.ok)return w(await u(t))}catch{}return n.available?(await n.request(`fs.visits`)).entries:[]}async function C(){n.available&&await n.request(`fs.visits.clear`)}function w(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){if(!Array.isArray(n)||n.length<4)continue;let[e,r,i,a]=n;typeof e==`string`&&typeof r==`string`&&typeof i==`boolean`&&typeof a==`number`&&t.push({path:e,name:r,isDirectory:i,at:a})}return t}var T=t();function E({onOpen:e,toolbarSlot:t,onStatusChange:r}){let a=i(),[o,l]=(0,b.useState)([]),[u,w]=(0,b.useState)(!0),[E,z]=(0,b.useState)(!1),[B,V]=(0,b.useState)(null),H=(0,b.useCallback)((e=!1)=>{e||w(!0),S().then(e=>{l(e),w(!1)},()=>w(!1))},[]);(0,b.useEffect)(()=>{if(H(),n.available)return n.on(e=>{e.type===`history.changed`&&H(!0)})},[H]);let U=[];for(let e of o){let t=new Date(e.at),n=`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`,r=U[U.length-1];r?.key===n?r.items.push(e):U.push({key:n,at:e.at,items:[e]})}let W=U.find(e=>e.key===B)??U[0],G=W?.items.length??0,K=e=>{let t=new Date(e),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()-1),i=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();return i(t,n)?a(`today`):i(t,r)?a(`yesterday`):t.toLocaleDateString()};(0,b.useEffect)(()=>{r?.(u?a(`scanning`):s(a,G,`k_1_item`,`count_items`))},[u,G,r,a]);let q=async()=>{z(!1),V(null),await C(),l([])},J=async(t,n)=>{if(!m(t.path))try{let[e]=await p([t.path]);if(!e?.exists){d(a(`the_path_no_longer_exists`));return}}catch{}e(t.path,n)};return(0,T.jsxs)(D,{children:[t&&(0,x.createPortal)((0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(g,{}),(0,T.jsx)(h,{disabled:o.length===0,onClick:()=>z(!0),title:a(`clear_history`),type:`button`,children:(0,T.jsx)(v,{size:16})})]}),t),!u&&o.length===0?(0,T.jsx)(R,{children:a(`no_history_yet`)}):(0,T.jsxs)(O,{children:[(0,T.jsx)(k,{children:U.map(e=>(0,T.jsxs)(A,{$active:W?.key===e.key,onClick:()=>V(e.key),title:K(e.at),type:`button`,children:[(0,T.jsx)(`span`,{children:K(e.at)}),(0,T.jsx)(j,{children:e.items.length})]},e.key))}),(0,T.jsx)(M,{children:W?.items.map((e,t)=>(0,T.jsxs)(N,{onClick:t=>void J(e,t.ctrlKey||t.metaKey),title:e.path,type:`button`,children:[(0,T.jsx)(P,{children:e.isDirectory?(0,T.jsx)(y,{size:16}):(0,T.jsx)(_,{size:16})}),(0,T.jsx)(F,{children:e.name}),(0,T.jsx)(I,{children:e.path}),(0,T.jsx)(L,{children:c(e.at)})]},`${e.path}-${e.at}-${t}`))})]}),(0,T.jsx)(f,{confirmLabel:a(`clear`),danger:!0,message:a(`history_clear_note`),onCancel:()=>z(!1),onConfirm:()=>void q(),open:E,title:a(`clear_history`)})]})}var D=e.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
`,O=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,k=e.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 168px;
    flex-shrink: 0;
    overflow-y: auto;
    padding: 8px 6px 18px;
    border-right: 1px solid var(--border-color);
`,A=e.button`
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
`,j=e.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,M=e.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,N=e.button`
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
`,P=e.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
`,F=e.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-primary);
`,I=e.span`
    min-width: 0;
    overflow: hidden;
    font-family: var(--font-path), var(--font-cjk);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-muted);
`,L=e.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,R=e.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{E as HistoryView};