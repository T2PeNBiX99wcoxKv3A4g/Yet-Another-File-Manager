import{En as e,Z as t,_n as n,bn as r,gn as i,kn as a,nt as o,tt as s,wn as c}from"./buttons-Dfz650f-.js";import{U as l,k as u,rt as d}from"./scrollbars-C8Mm-Bs4.js";import{t as f,xt as p,yt as m}from"./ConfirmDialog-DwLZAU7x.js";import{i as h,m as g}from"./dialogs-C8cvds0C.js";import{n as _,r as v,v as y}from"./main-DVWtc7CB.js";var b=a(e(),1),x=d();async function S(){let e=await p();if(e)try{let t=await fetch(`${e}/visits`,{cache:`no-cache`});if(t.ok)return w(await m(t))}catch{}return r.available?(await r.request(`fs.visits`)).entries:[]}async function C(){r.available&&await r.request(`fs.visits.clear`)}function w(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){if(!Array.isArray(n)||n.length<4)continue;let[e,r,i,a]=n;typeof e==`string`&&typeof r==`string`&&typeof i==`boolean`&&typeof a==`number`&&t.push({path:e,name:r,isDirectory:i,at:a})}return t}var T=n();function E({onOpen:e,toolbarSlot:n,onStatusChange:a}){let c=i(),[d,p]=(0,b.useState)([]),[m,w]=(0,b.useState)(!0),[E,z]=(0,b.useState)(!1),[B,V]=(0,b.useState)(null),H=(0,b.useCallback)((e=!1)=>{e||w(!0),S().then(e=>{p(e),w(!1)},()=>w(!1))},[]);(0,b.useEffect)(()=>{if(H(),r.available)return r.on(e=>{e.type===`history.changed`&&H(!0)})},[H]);let U=[];for(let e of d){let t=new Date(e.at),n=`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`,r=U[U.length-1];r?.key===n?r.items.push(e):U.push({key:n,at:e.at,items:[e]})}let W=U.find(e=>e.key===B)??U[0],G=W?.items.length??0,K=e=>{let t=new Date(e),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()-1),i=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();return i(t,n)?c(`today`):i(t,r)?c(`yesterday`):t.toLocaleDateString()};(0,b.useEffect)(()=>{a?.(m?c(`scanning`):l(c,G,`k_1_item`,`count_items`))},[m,G,a,c]);let q=async()=>{z(!1),V(null),await C(),p([])},J=async(t,n)=>{if(!y(t.path))try{let[e]=await g([t.path]);if(!e?.exists){h(c(`the_path_no_longer_exists`));return}}catch{}e(t.path,n)};return(0,T.jsxs)(D,{children:[n&&(0,x.createPortal)((0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(v,{}),(0,T.jsx)(_,{disabled:d.length===0,onClick:()=>z(!0),title:c(`clear_history`),type:`button`,children:(0,T.jsx)(t,{size:16})})]}),n),!m&&d.length===0?(0,T.jsx)(R,{children:c(`no_history_yet`)}):(0,T.jsxs)(O,{children:[(0,T.jsx)(k,{children:U.map(e=>(0,T.jsxs)(A,{$active:W?.key===e.key,onClick:()=>V(e.key),title:K(e.at),type:`button`,children:[(0,T.jsx)(`span`,{children:K(e.at)}),(0,T.jsx)(j,{children:e.items.length})]},e.key))}),(0,T.jsx)(M,{children:W?.items.map((e,t)=>(0,T.jsxs)(N,{onClick:t=>void J(e,t.ctrlKey||t.metaKey),title:e.path,type:`button`,children:[(0,T.jsx)(P,{children:e.isDirectory?(0,T.jsx)(o,{size:16}):(0,T.jsx)(s,{size:16})}),(0,T.jsx)(F,{children:e.name}),(0,T.jsx)(I,{children:e.path}),(0,T.jsx)(L,{children:u(e.at)})]},`${e.path}-${e.at}-${t}`))})]}),(0,T.jsx)(f,{confirmLabel:c(`clear`),danger:!0,message:c(`history_clear_note`),onCancel:()=>z(!1),onConfirm:()=>void q(),open:E,title:c(`clear_history`)})]})}var D=c.div`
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