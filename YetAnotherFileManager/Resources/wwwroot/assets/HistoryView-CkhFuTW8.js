import{J as e,U as t,_n as n,bn as r,cn as i,fn as a,gn as o,ln as s,q as c}from"./panel-BdA7hLwv.js";import{Vt as l,Xt as u,kt as d}from"./scrollbars-D4kNL76V.js";import{rt as f,tt as p}from"./files-D0g_vQf7.js";import{u as m}from"./operations-BrPXYxzj.js";import{C as h,T as g,g as _,n as v,r as y}from"./main-Xgxjtb5k.js";var b=r(n(),1),x=u();async function S(){let e=await f();if(e)try{let t=await fetch(`${e}/visits`,{cache:`no-cache`});if(t.ok)return w(await p(t))}catch{}return a.available?(await a.request(`fs.visits`)).entries:[]}async function C(){a.available&&await a.request(`fs.visits.clear`)}function w(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){if(!Array.isArray(n)||n.length<4)continue;let[e,r,i,a]=n;typeof e==`string`&&typeof r==`string`&&typeof i==`boolean`&&typeof a==`number`&&t.push({path:e,name:r,isDirectory:i,at:a})}return t}var T=s();function E({onOpen:n,toolbarSlot:r,onStatusChange:o}){let s=i(),[u,f]=(0,b.useState)([]),[p,w]=(0,b.useState)(!0),[E,z]=(0,b.useState)(!1),[B,V]=(0,b.useState)(null),H=(0,b.useCallback)((e=!1)=>{e||w(!0),S().then(e=>{f(e),w(!1)},()=>w(!1))},[]);(0,b.useEffect)(()=>{if(H(),a.available)return a.on(e=>{e.type===`history.changed`&&H(!0)})},[H]);let U=[];for(let e of u){let t=new Date(e.at),n=`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`,r=U[U.length-1];r?.key===n?r.items.push(e):U.push({key:n,at:e.at,items:[e]})}let W=U.find(e=>e.key===B)??U[0],G=W?.items.length??0,K=e=>{let t=new Date(e),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()-1),i=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();return i(t,n)?s(`today`):i(t,r)?s(`yesterday`):t.toLocaleDateString()};(0,b.useEffect)(()=>{o?.(p?s(`scanning`):l(s,G,`k_1_item`,`count_items`))},[p,G,o,s]);let q=async()=>{z(!1),V(null),await C(),f([])},J=async(e,t)=>{if(!_(e.path))try{let[t]=await m([e.path]);if(!t?.exists){g(s(`the_path_no_longer_exists`));return}}catch{}n(e.path,t)};return(0,T.jsxs)(D,{children:[r&&(0,x.createPortal)((0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(y,{}),(0,T.jsx)(v,{disabled:u.length===0,onClick:()=>z(!0),title:s(`clear_history`),type:`button`,children:(0,T.jsx)(t,{size:16})})]}),r),!p&&u.length===0?(0,T.jsx)(R,{children:s(`no_history_yet`)}):(0,T.jsxs)(O,{children:[(0,T.jsx)(k,{children:U.map(e=>(0,T.jsxs)(A,{$active:W?.key===e.key,onClick:()=>V(e.key),title:K(e.at),type:`button`,children:[(0,T.jsx)(`span`,{children:K(e.at)}),(0,T.jsx)(j,{children:e.items.length})]},e.key))}),(0,T.jsx)(M,{children:W?.items.map((t,n)=>(0,T.jsxs)(N,{onClick:e=>void J(t,e.ctrlKey||e.metaKey),title:t.path,type:`button`,children:[(0,T.jsx)(P,{children:t.isDirectory?(0,T.jsx)(e,{size:16}):(0,T.jsx)(c,{size:16})}),(0,T.jsx)(F,{children:t.name}),(0,T.jsx)(I,{children:t.path}),(0,T.jsx)(L,{children:d(t.at)})]},`${t.path}-${t.at}-${n}`))})]}),(0,T.jsx)(h,{confirmLabel:s(`clear`),danger:!0,message:s(`history_clear_note`),onCancel:()=>z(!1),onConfirm:()=>void q(),open:E,title:s(`clear_history`)})]})}var D=o.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
`,O=o.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,k=o.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 168px;
    flex-shrink: 0;
    overflow-y: auto;
    padding: 8px 6px 18px;
    border-right: 1px solid var(--border-color);
`,A=o.button`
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
`,j=o.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,M=o.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,N=o.button`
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
`,P=o.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
`,F=o.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-primary);
`,I=o.span`
    min-width: 0;
    overflow: hidden;
    font-family: var(--font-path), var(--font-cjk);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-muted);
`,L=o.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,R=o.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{E as HistoryView};