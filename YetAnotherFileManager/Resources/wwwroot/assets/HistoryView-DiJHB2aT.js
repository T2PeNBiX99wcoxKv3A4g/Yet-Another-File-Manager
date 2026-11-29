import{A as e,C as t,N as n,S as r,k as i}from"./dist-Ct-XC0S-.js";import{k as a,m as o,w as s}from"./theme-C8KR5QIf.js";import{A as c,d as l,t as u}from"./ConfirmDialog-Dai1wQMM.js";import{Ct as d,Et as f,Gt as p,Tt as m,n as h,r as g}from"./main-TVDvaD8-.js";var _=n(e(),1),v=a(),y=t();function b({onOpen:e,toolbarSlot:t,onStatusChange:n}){let i=r(),[a,b]=(0,_.useState)([]),[A,j]=(0,_.useState)(!0),[M,N]=(0,_.useState)(!1),P=(0,_.useCallback)(()=>{j(!0),c().then(e=>{b(e),j(!1)},()=>j(!1))},[]);(0,_.useEffect)(()=>{P()},[P]),(0,_.useEffect)(()=>{n?.(A?i(`scanning`):s(i,a.length,`k_1_item`,`count_items`))},[A,a.length,n,i]);let F=async()=>{N(!1),await l(),b([])},I=[];for(let e of a){let t=new Date(e.at),n=`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`,r=I[I.length-1];r?.key===n?r.items.push(e):I.push({key:n,at:e.at,items:[e]})}let L=e=>{let t=new Date(e),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()-1),a=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();return a(t,n)?i(`today`):a(t,r)?i(`yesterday`):t.toLocaleDateString()};return(0,y.jsxs)(x,{children:[t&&(0,v.createPortal)((0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(g,{}),(0,y.jsx)(h,{onClick:P,title:i(`refresh`),type:`button`,children:(0,y.jsx)(p,{size:16})}),(0,y.jsx)(h,{disabled:a.length===0,onClick:()=>N(!0),title:i(`clear_history`),type:`button`,children:(0,y.jsx)(d,{size:16})})]}),t),!A&&a.length===0?(0,y.jsx)(k,{children:i(`no_history_yet`)}):(0,y.jsx)(S,{children:I.map(t=>(0,y.jsxs)(_.Fragment,{children:[(0,y.jsx)(C,{children:L(t.at)}),t.items.map((t,n)=>(0,y.jsxs)(w,{onClick:n=>e(t.path,n.ctrlKey||n.metaKey),title:t.path,type:`button`,children:[(0,y.jsx)(T,{children:t.isDirectory?(0,y.jsx)(f,{size:16}):(0,y.jsx)(m,{size:16})}),(0,y.jsx)(E,{children:t.name}),(0,y.jsx)(D,{children:t.path}),(0,y.jsx)(O,{children:o(t.at)})]},`${t.path}-${t.at}-${n}`))]},t.key))}),(0,y.jsx)(u,{confirmLabel:i(`clear`),danger:!0,message:i(`history_clear_note`),onCancel:()=>N(!1),onConfirm:()=>void F(),open:M,title:i(`clear_history`)})]})}var x=i.div`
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
`,C=i.h2`
    position: sticky;
    top: 0;
    z-index: 1;
    margin: 6px 0 2px;
    padding: 6px 10px 5px;
    background: rgba(var(--bg-rgb), 0.94);
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,w=i.button`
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
`,T=i.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
`,E=i.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-primary);
`,D=i.span`
    min-width: 0;
    overflow: hidden;
    font-family: var(--font-path), var(--font-cjk);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-muted);
`,O=i.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,k=i.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{b as HistoryView};