import{A as e,C as t,N as n,S as r,T as i,k as a}from"./dist-Ct-XC0S-.js";import{k as o,m as s,w as c}from"./theme-C8KR5QIf.js";import{f as l,lt as u,st as d,t as f}from"./ConfirmDialog-1F54sfI3.js";import{c as p}from"./operations-CFAUBnRt.js";import{Ct as m,Et as h,T as g,Tt as _,n as v,r as y}from"./main-Kj_9ujqh.js";var b=n(e(),1),x=o();async function S(){let e=await u();if(e)try{let t=await fetch(`${e}/visits`,{cache:`no-cache`});if(t.ok)return w(await d(t))}catch{}return i.available?(await i.request(`fs.visits`)).entries:[]}async function C(){i.available&&await i.request(`fs.visits.clear`)}function w(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){if(!Array.isArray(n)||n.length<4)continue;let[e,r,i,a]=n;typeof e==`string`&&typeof r==`string`&&typeof i==`boolean`&&typeof a==`number`&&t.push({path:e,name:r,isDirectory:i,at:a})}return t}var T=t();function E({onOpen:e,toolbarSlot:t,onStatusChange:n}){let i=r(),[a,o]=(0,b.useState)([]),[u,d]=(0,b.useState)(!0),[w,E]=(0,b.useState)(!1),[z,B]=(0,b.useState)(null),V=(0,b.useCallback)((e=!1)=>{e||d(!0),S().then(e=>{o(e),d(!1)},()=>d(!1))},[]);(0,b.useEffect)(()=>{V();let e=window.setInterval(()=>{document.hidden||V(!0)},5e3);return()=>window.clearInterval(e)},[V]);let H=[];for(let e of a){let t=new Date(e.at),n=`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`,r=H[H.length-1];r?.key===n?r.items.push(e):H.push({key:n,at:e.at,items:[e]})}let U=H.find(e=>e.key===z)??H[0],W=U?.items.length??0,G=e=>{let t=new Date(e),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()-1),a=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();return a(t,n)?i(`today`):a(t,r)?i(`yesterday`):t.toLocaleDateString()};(0,b.useEffect)(()=>{n?.(u?i(`scanning`):c(i,W,`k_1_item`,`count_items`))},[u,W,n,i]);let K=async()=>{E(!1),B(null),await C(),o([])},q=async(t,n)=>{if(!g(t.path))try{let[e]=await p([t.path]);if(!e?.exists){l(i(`the_path_no_longer_exists`));return}}catch{}e(t.path,n)};return(0,T.jsxs)(D,{children:[t&&(0,x.createPortal)((0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(y,{}),(0,T.jsx)(v,{disabled:a.length===0,onClick:()=>E(!0),title:i(`clear_history`),type:`button`,children:(0,T.jsx)(m,{size:16})})]}),t),!u&&a.length===0?(0,T.jsx)(R,{children:i(`no_history_yet`)}):(0,T.jsxs)(O,{children:[(0,T.jsx)(k,{children:H.map(e=>(0,T.jsxs)(A,{$active:U?.key===e.key,onClick:()=>B(e.key),title:G(e.at),type:`button`,children:[(0,T.jsx)(`span`,{children:G(e.at)}),(0,T.jsx)(j,{children:e.items.length})]},e.key))}),(0,T.jsx)(M,{children:U?.items.map((e,t)=>(0,T.jsxs)(N,{onClick:t=>void q(e,t.ctrlKey||t.metaKey),title:e.path,type:`button`,children:[(0,T.jsx)(P,{children:e.isDirectory?(0,T.jsx)(h,{size:16}):(0,T.jsx)(_,{size:16})}),(0,T.jsx)(F,{children:e.name}),(0,T.jsx)(I,{children:e.path}),(0,T.jsx)(L,{children:s(e.at)})]},`${e.path}-${e.at}-${t}`))})]}),(0,T.jsx)(f,{confirmLabel:i(`clear`),danger:!0,message:i(`history_clear_note`),onCancel:()=>E(!1),onConfirm:()=>void K(),open:w,title:i(`clear_history`)})]})}var D=a.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
`,O=a.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,k=a.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 168px;
    flex-shrink: 0;
    overflow-y: auto;
    padding: 8px 6px 18px;
    border-right: 1px solid var(--border-color);
`,A=a.button`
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
`,j=a.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,M=a.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,N=a.button`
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
`,P=a.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
`,F=a.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-primary);
`,I=a.span`
    min-width: 0;
    overflow: hidden;
    font-family: var(--font-path), var(--font-cjk);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-muted);
`,L=a.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,R=a.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{E as HistoryView};