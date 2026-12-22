import{I as e,Jt as t,O as n,Sn as r,_n as i,ht as a,ln as o,r as s,u as c,un as l,yn as u}from"./panel-Co6G2Po3.js";import{t as d}from"./PathIcon-CG-x6GyA.js";import{t as f}from"./atoms-1N6FtGkf.js";import{H as p,U as m}from"./scrollbars-CataHMk5.js";var h=r(u(),1),g=l(),_=`application/x-yafm-paths`,v=[_,`text/uri-list`,`text/plain`,`files`];function y(e){return e?(e.files?.length??0)>0?!0:e.types?.some(e=>v.includes(e.toLowerCase()))??!1:!1}function b(e){if(!e)return[];let t=[];for(let n of e.matchAll(/href\s*=\s*(["'])(.*?)\1/gi)){let e=w(x(n[2]));e!==null&&!t.includes(e)&&t.push(e)}return t}function x(e){return e.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi,(e,t)=>{let n=t.toLowerCase();return n===`amp`?`&`:n===`lt`?`<`:n===`gt`?`>`:n===`quot`?`"`:n===`apos`?`'`:n.startsWith(`#x`)?String.fromCodePoint(Number.parseInt(n.slice(2),16)):n.startsWith(`#`)?String.fromCodePoint(Number.parseInt(n.slice(1),10)):e})}function S(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(_);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(w).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}let i=b(t.getData(`text/html`));if(i.length>0)return{paths:i,move:!0};let a=[...t.files??[]].map(e=>e.path).filter(e=>typeof e==`string`&&e.length>0);return a.length>0?{paths:a,move:!0}:{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var C=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function w(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return C?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function T(e){let t=m(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function E(e,t,n=!0){e.dataTransfer.setData(_,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`text/uri-list`,t.map(T).join(`\r
`))}function D({items:r,clipboardItems:i,clipboardMove:s,currentDirectory:c,onAdd:l,onRemove:u,onClear:m,onClose:_,onCopyToClipboard:v,onTransfer:b,onDragActive:x}){let C=o(),w=t(),[T,D]=(0,h.useState)(()=>new Set),W=(0,h.useRef)(!1),G=(0,h.useMemo)(()=>r.filter(e=>T.has(e.path)),[r,T]),K=(0,h.useMemo)(()=>i.filter(e=>T.has(e.path)),[i,T]),q=(0,h.useRef)(null);(0,h.useEffect)(()=>{let e=e=>{let t=e.dataTransfer;t&&(e.preventDefault(),t.dropEffect=y(t)?`copy`:`none`,W.current||(W.current=!0,x?.()))},t=()=>{W.current=!1},n=e=>{if(t(),!e.dataTransfer)return;e.preventDefault();let{paths:n}=S(e);n.length>0&&l(n)};return window.addEventListener(`dragenter`,e,!0),window.addEventListener(`dragover`,e,!0),window.addEventListener(`drop`,n,!0),window.addEventListener(`dragend`,t,!0),()=>{window.removeEventListener(`dragenter`,e,!0),window.removeEventListener(`dragover`,e,!0),window.removeEventListener(`drop`,n,!0),window.removeEventListener(`dragend`,t,!0)}},[l,x]),(0,h.useEffect)(()=>{D(e=>{let t=new Set([...r,...i].map(e=>e.path)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[r,i]);let J=new Set([...r,...i].map(e=>e.path)),Y=J.size>0&&[...J].every(e=>T.has(e)),X=J.size,Z=e=>{D(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},Q=()=>{D(Y?new Set:J)},te=()=>{let e=G.map(e=>e.path);e.length!==0&&(u(e),D(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=G.map(e=>e.path);e.length!==0&&v(e)},re=()=>{let e=new Map;for(let t of G)e.set(t.path,!0);for(let t of K)e.has(t.path)||e.set(t.path,s);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&b(t,c,!0),n.length>0&&b(n,c,!1),D(new Set)},$=(e,t)=>{let r=T.has(e.path);return(0,g.jsxs)(L,{$checked:r,draggable:!0,onClick:()=>Z(e.path),onDragStart:n=>{E(n,r&&T.size>0?[...new Set([...G,...K].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,g.jsx)(R,{$checked:r,onClick:t=>{t.stopPropagation(),Z(e.path)},type:`button`,children:r&&(0,g.jsx)(n,{size:8})}),(0,g.jsx)(d,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,g.jsxs)(z,{children:[(0,g.jsx)(B,{children:e.name}),(0,g.jsx)(V,{children:p(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)};return(0,g.jsxs)(O,{"data-tray":`true`,ref:q,children:[(0,g.jsxs)(k,{onMouseDown:w.onMouseDown,children:[(0,g.jsxs)(A,{children:[(0,g.jsx)(a,{size:12}),C(`tray`),(0,g.jsx)(f,{filled:!0,padding:`0 5px`,tone:`count`,children:X})]}),(0,g.jsxs)(j,{onMouseDown:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,g.jsx)(M,{onClick:Q,title:C(Y?`select_none`:`select_all`),type:`button`,children:C(Y?`none`:`all`)}),(0,g.jsx)(M,{onClick:m,title:C(`remove_everything_from_the_tray`),type:`button`,children:C(`clear`)}),(0,g.jsx)(N,{onClick:_,title:C(`hide_the_tray`),type:`button`,children:(0,g.jsx)(e,{size:10})})]})]}),(0,g.jsxs)(P,{children:[(0,g.jsxs)(F,{children:[C(`in_this_app`),(0,g.jsx)(f,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length})]}),r.length===0&&(0,g.jsx)(ee,{children:C(`drag_files_or_folders_here`)}),r.map(e=>$(e,!0)),i.length>0&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(F,{$clipboard:!0,children:[C(`clipboard`),(0,g.jsx)(f,{filled:!0,padding:`0 5px`,tone:`count`,children:i.length}),s&&(0,g.jsx)(I,{children:C(`cut`)})]}),i.map(e=>$(e,s))]})]}),(0,g.jsxs)(H,{children:[(0,g.jsx)(U,{$plain:!0,disabled:G.length===0,onClick:ne,title:C(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:C(`to_clipboard`)}),(0,g.jsx)(U,{disabled:T.size===0||!c,onClick:re,type:`button`,children:C(`move_here`)}),(0,g.jsx)(U,{$danger:!0,disabled:G.length===0,onClick:te,type:`button`,children:C(`remove`)})]})]})}var O=i.div`
    position: relative;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${s}
    ${c}
    overflow: hidden;
    user-select: none;
    -webkit-user-select: none;
`,k=i.div`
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
`,A=i.span`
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
`,j=i.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,M=i.button`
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
`,N=i.button`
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
`,P=i.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,ee=i.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,F=i.div`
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
`,I=i.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,L=i.div`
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
`,R=i.button`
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
`,z=i.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,B=i.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,V=i.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,H=i.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,U=i.button`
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
`;export{E as i,y as n,S as r,D as t};