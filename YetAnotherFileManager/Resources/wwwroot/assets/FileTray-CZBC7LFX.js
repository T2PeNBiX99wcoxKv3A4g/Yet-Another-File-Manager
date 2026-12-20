import{I as e,Jt as t,O as n,Sn as r,_n as i,ht as a,ln as o,r as s,u as c,un as l,yn as u}from"./panel-Co6G2Po3.js";import{t as d}from"./PathIcon-WCd3OQyP.js";import{t as f}from"./atoms-1N6FtGkf.js";import{H as p,V as m}from"./scrollbars-DXht8j6m.js";var h=r(u(),1),g=l(),_=`application/x-yafm-paths`,v=[_,`text/uri-list`];function y(e){return e?.types.some(e=>v.includes(e.toLowerCase()))??!1}function b(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(_);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(S).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var x=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function S(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return x?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function C(e){let t=p(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function w(e,t,n=!0){e.dataTransfer.setData(_,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(C).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function T({items:r,clipboardItems:i,clipboardMove:s,currentDirectory:c,onAdd:l,onRemove:u,onClear:p,onClose:_,onCopyToClipboard:v,onTransfer:x,onDragActive:S}){let C=o(),T=t(),[V,H]=(0,h.useState)(()=>new Set),U=(0,h.useRef)(!1),W=(0,h.useMemo)(()=>r.filter(e=>V.has(e.path)),[r,V]),G=(0,h.useMemo)(()=>i.filter(e=>V.has(e.path)),[i,V]),K=(0,h.useRef)(null);(0,h.useEffect)(()=>{let e=(e,t)=>{let n=K.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&y(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`,U.current||(U.current=!0,S?.()))},n=()=>{U.current=!1},r=t=>{if(n(),t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:r}=b(t);r.length!==0&&(t.preventDefault(),l(r))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,r,!0),window.addEventListener(`dragend`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,r,!0),window.removeEventListener(`dragend`,n,!0)}},[l,S]),(0,h.useEffect)(()=>{H(e=>{let t=new Set([...r,...i].map(e=>e.path)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[r,i]);let q=new Set([...r,...i].map(e=>e.path)),J=q.size>0&&[...q].every(e=>V.has(e)),Y=q.size,X=e=>{H(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},Z=()=>{H(J?new Set:q)},ne=()=>{let e=W.map(e=>e.path);e.length!==0&&(u(e),H(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},re=()=>{let e=W.map(e=>e.path);e.length!==0&&v(e)},ie=()=>{let e=new Map;for(let t of W)e.set(t.path,!0);for(let t of G)e.has(t.path)||e.set(t.path,s);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&x(t,c,!0),n.length>0&&x(n,c,!1),H(new Set)},Q=(e,t)=>{let r=V.has(e.path);return(0,g.jsxs)(ee,{$checked:r,draggable:!0,onClick:()=>X(e.path),onDragStart:n=>{w(n,r&&V.size>0?[...new Set([...W,...G].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,g.jsx)(te,{$checked:r,onClick:t=>{t.stopPropagation(),X(e.path)},type:`button`,children:r&&(0,g.jsx)(n,{size:8})}),(0,g.jsx)(d,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,g.jsxs)(I,{children:[(0,g.jsx)(L,{children:e.name}),(0,g.jsx)(R,{children:m(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},$=e=>{y(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,g.jsxs)(E,{"data-tray":`true`,ref:K,onDragEnter:$,onDragOver:$,onDrop:e=>{let{paths:t}=b(e);t.length>0&&(e.preventDefault(),l(t))},children:[(0,g.jsxs)(D,{onMouseDown:T.onMouseDown,children:[(0,g.jsxs)(O,{children:[(0,g.jsx)(a,{size:12}),C(`tray`),(0,g.jsx)(f,{filled:!0,padding:`0 5px`,tone:`count`,children:Y})]}),(0,g.jsxs)(k,{onMouseDown:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,g.jsx)(A,{onClick:Z,title:C(J?`select_none`:`select_all`),type:`button`,children:C(J?`none`:`all`)}),(0,g.jsx)(A,{onClick:p,title:C(`remove_everything_from_the_tray`),type:`button`,children:C(`clear`)}),(0,g.jsx)(j,{onClick:_,title:C(`hide_the_tray`),type:`button`,children:(0,g.jsx)(e,{size:10})})]})]}),(0,g.jsxs)(M,{children:[(0,g.jsxs)(P,{children:[C(`in_this_app`),(0,g.jsx)(f,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length})]}),r.length===0&&(0,g.jsx)(N,{children:C(`drag_files_or_folders_here`)}),r.map(e=>Q(e,!0)),i.length>0&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(P,{$clipboard:!0,children:[C(`clipboard`),(0,g.jsx)(f,{filled:!0,padding:`0 5px`,tone:`count`,children:i.length}),s&&(0,g.jsx)(F,{children:C(`cut`)})]}),i.map(e=>Q(e,s))]})]}),(0,g.jsxs)(z,{children:[(0,g.jsx)(B,{$plain:!0,disabled:W.length===0,onClick:re,title:C(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:C(`to_clipboard`)}),(0,g.jsx)(B,{disabled:V.size===0||!c,onClick:ie,type:`button`,children:C(`move_here`)}),(0,g.jsx)(B,{$danger:!0,disabled:W.length===0,onClick:ne,type:`button`,children:C(`remove`)})]})]})}var E=i.div`
    position: relative;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${s}
    ${c}
    overflow: hidden;
    user-select: none;
`,D=i.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 9px 10px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
    cursor: grab;

    &:active {
        cursor: grabbing;
    }
`,O=i.span`
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,k=i.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,A=i.button`
    padding: 3px 7px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 9px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,j=i.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,M=i.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,N=i.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,P=i.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: ${({$clipboard:e})=>e?`8px 6px 3px`:`3px 6px`};
    margin-top: ${({$clipboard:e})=>e?`4px`:`0`};
    border-top: ${({$clipboard:e})=>e?`1px solid var(--border-color)`:`0`};
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,F=i.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,ee=i.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 5px 6px;
    border: 1px solid ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.4)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.1)`:`transparent`};
    cursor: grab;
    transition: background 120ms ease, border-color 120ms ease, transform 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.07);
        transform: translateX(1px);
    }

    &:active {
        cursor: grabbing;
    }
`,te=i.button`
    display: grid;
    place-items: center;
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$checked:e})=>e?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e})=>e?`var(--accent-primary)`:`transparent`};
    color: #fff;
    cursor: pointer;
    transition: border-color 120ms ease, background 120ms ease;
`,I=i.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,L=i.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,R=i.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,z=i.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,B=i.button`
    flex: 1 1 30%;
    min-width: 78px;
    padding: 5px 6px;
    border: 1px solid ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.35)`:t?`var(--border-color)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$danger:e,$plain:t})=>e||t?`transparent`:`var(--accent-gradient)`};
    color: ${({$danger:e,$plain:t})=>e?`#fca5a5`:t?`var(--text-secondary)`:`#fff`};
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease, filter 130ms ease;

    &:hover:not(:disabled) {
        border-color: ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.6)`:t?`var(--border-color-hover)`:`transparent`};
        background: ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.14)`:t?`rgba(var(--accent-rgb), 0.10)`:`var(--accent-gradient)`};
        color: ${({$danger:e,$plain:t})=>e?`#fecaca`:t?`var(--text-primary)`:`#fff`};
        filter: ${({$danger:e,$plain:t})=>e||t?`none`:`brightness(1.08)`};
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`;export{w as i,y as n,b as r,T as t};