import{A as e,C as t,N as n,S as r,T as i,k as a}from"./dist-Ct-XC0S-.js";import{k as o,m as s,w as c}from"./theme-C8KR5QIf.js";import{at as l,rt as u,t as d}from"./ConfirmDialog-iBbsLSgz.js";import{Ct as f,Et as p,Gt as m,Tt as h,n as g,r as _}from"./main-CCJBdrBz.js";var v=n(e(),1),y=o();async function b(){let e=await l();if(e)try{let t=await fetch(`${e}/visits`,{cache:`no-cache`});if(t.ok)return S(await u(t))}catch{}return i.available?(await i.request(`fs.visits`)).entries:[]}async function x(){i.available&&await i.request(`fs.visits.clear`)}function S(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){if(!Array.isArray(n)||n.length<4)continue;let[e,r,i,a]=n;typeof e==`string`&&typeof r==`string`&&typeof i==`boolean`&&typeof a==`number`&&t.push({path:e,name:r,isDirectory:i,at:a})}return t}var C=t();function w({onOpen:e,toolbarSlot:t,onStatusChange:n}){let i=r(),[a,o]=(0,v.useState)([]),[l,u]=(0,v.useState)(!0),[S,w]=(0,v.useState)(!1),[L,R]=(0,v.useState)(null),z=(0,v.useCallback)(()=>{u(!0),b().then(e=>{o(e),u(!1)},()=>u(!1))},[]);(0,v.useEffect)(()=>{z()},[z]);let B=[];for(let e of a){let t=new Date(e.at),n=`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`,r=B[B.length-1];r?.key===n?r.items.push(e):B.push({key:n,at:e.at,items:[e]})}let V=B.find(e=>e.key===L)??B[0],H=V?.items.length??0,U=e=>{let t=new Date(e),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()-1),a=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();return a(t,n)?i(`today`):a(t,r)?i(`yesterday`):t.toLocaleDateString()};(0,v.useEffect)(()=>{n?.(l?i(`scanning`):c(i,H,`k_1_item`,`count_items`))},[l,H,n,i]);let W=async()=>{w(!1),R(null),await x(),o([])};return(0,C.jsxs)(T,{children:[t&&(0,y.createPortal)((0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(_,{}),(0,C.jsx)(g,{onClick:z,title:i(`refresh`),type:`button`,children:(0,C.jsx)(m,{size:16})}),(0,C.jsx)(g,{disabled:a.length===0,onClick:()=>w(!0),title:i(`clear_history`),type:`button`,children:(0,C.jsx)(f,{size:16})})]}),t),!l&&a.length===0?(0,C.jsx)(I,{children:i(`no_history_yet`)}):(0,C.jsxs)(E,{children:[(0,C.jsx)(D,{children:B.map(e=>(0,C.jsxs)(O,{$active:V?.key===e.key,onClick:()=>R(e.key),title:U(e.at),type:`button`,children:[(0,C.jsx)(`span`,{children:U(e.at)}),(0,C.jsx)(k,{children:e.items.length})]},e.key))}),(0,C.jsx)(A,{children:V?.items.map((t,n)=>(0,C.jsxs)(j,{onClick:n=>e(t.path,n.ctrlKey||n.metaKey),title:t.path,type:`button`,children:[(0,C.jsx)(M,{children:t.isDirectory?(0,C.jsx)(p,{size:16}):(0,C.jsx)(h,{size:16})}),(0,C.jsx)(N,{children:t.name}),(0,C.jsx)(P,{children:t.path}),(0,C.jsx)(F,{children:s(t.at)})]},`${t.path}-${t.at}-${n}`))})]}),(0,C.jsx)(d,{confirmLabel:i(`clear`),danger:!0,message:i(`history_clear_note`),onCancel:()=>w(!1),onConfirm:()=>void W(),open:S,title:i(`clear_history`)})]})}var T=a.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
`,E=a.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,D=a.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 168px;
    flex-shrink: 0;
    overflow-y: auto;
    padding: 8px 6px 18px;
    border-right: 1px solid var(--border-color);
`,O=a.button`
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
`,k=a.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,A=a.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,j=a.button`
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
`,M=a.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
`,N=a.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-primary);
`,P=a.span`
    min-width: 0;
    overflow: hidden;
    font-family: var(--font-path), var(--font-cjk);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-muted);
`,F=a.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,I=a.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{w as HistoryView};