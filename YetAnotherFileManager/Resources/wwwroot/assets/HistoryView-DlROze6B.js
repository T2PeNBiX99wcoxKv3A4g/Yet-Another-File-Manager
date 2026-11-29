import{A as e,C as t,N as n,S as r,k as i}from"./dist-Ct-XC0S-.js";import{h as a,k as o,w as s}from"./theme-C8KR5QIf.js";import{A as c,d as l,t as u}from"./ConfirmDialog-CqlwiGwC.js";import{Ct as d,Et as f,Gt as p,Tt as m,n as h,r as g}from"./main-DP_Dls22.js";var _=n(e(),1),v=o(),y=t();function b({onOpen:e,toolbarSlot:t,onStatusChange:n}){let i=r(),[o,b]=(0,_.useState)([]),[k,A]=(0,_.useState)(!0),[j,M]=(0,_.useState)(!1),N=(0,_.useCallback)(()=>{A(!0),c().then(e=>{b(e),A(!1)},()=>A(!1))},[]);(0,_.useEffect)(()=>{N()},[N]),(0,_.useEffect)(()=>{n?.(k?i(`scanning`):s(i,o.length,`k_1_item`,`count_items`))},[k,o.length,n,i]);let P=async()=>{M(!1),await l(),b([])};return(0,y.jsxs)(x,{children:[t&&(0,v.createPortal)((0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(g,{}),(0,y.jsx)(h,{onClick:N,title:i(`refresh`),type:`button`,children:(0,y.jsx)(p,{size:16})}),(0,y.jsx)(h,{disabled:o.length===0,onClick:()=>M(!0),title:i(`clear_history`),type:`button`,children:(0,y.jsx)(d,{size:16})})]}),t),!k&&o.length===0?(0,y.jsx)(O,{children:i(`no_history_yet`)}):(0,y.jsx)(S,{children:o.map((t,n)=>(0,y.jsxs)(C,{onClick:n=>e(t.path,n.ctrlKey||n.metaKey),title:t.path,type:`button`,children:[(0,y.jsx)(w,{children:t.isDirectory?(0,y.jsx)(f,{size:16}):(0,y.jsx)(m,{size:16})}),(0,y.jsx)(T,{children:t.name}),(0,y.jsx)(E,{children:t.path}),(0,y.jsx)(D,{children:a(t.at)})]},`${t.path}-${t.at}-${n}`))}),(0,y.jsx)(u,{confirmLabel:i(`clear`),danger:!0,message:i(`history_clear_note`),onCancel:()=>M(!1),onConfirm:()=>void P(),open:j,title:i(`clear_history`)})]})}var x=i.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
`,S=i.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 6px 10px 22px;
`,C=i.button`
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
`,w=i.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
`,T=i.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-primary);
`,E=i.span`
    min-width: 0;
    overflow: hidden;
    font-family: var(--font-path), var(--font-cjk);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-muted);
`,D=i.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,O=i.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{b as HistoryView};